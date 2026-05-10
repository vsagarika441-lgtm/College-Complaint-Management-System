import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import StatusBadge from '../components/StatusBadge';

export default function AdminComplaintDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [response, setResponse] = useState('');
  const [newStatus, setNewStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    axios.get(`/api/complaints/${id}`)
      .then(r => { setComplaint(r.data.complaint); setNewStatus(r.data.complaint.status); })
      .catch(() => navigate('/admin/complaints'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleStatusChange = async (status) => {
    try {
      const { data } = await axios.put(`/api/admin/complaints/${id}/status`, { status });
      setComplaint(data.complaint);
      setNewStatus(status);
      toast.success('Status updated!');
    } catch { toast.error('Failed to update status'); }
  };

  const handleRespond = async (e) => {
    e.preventDefault();
    if (!response.trim()) return;
    setSubmitting(true);
    try {
      const { data } = await axios.post(`/api/admin/complaints/${id}/respond`, { message: response, status: newStatus });
      setComplaint(data.complaint);
      setResponse('');
      toast.success('Response sent!');
    } catch { toast.error('Failed to send response'); }
    finally { setSubmitting(false); }
  };

  if (loading) return <div className="loading-screen"><div className="spinner"></div></div>;
  if (!complaint) return null;

  return (
    <div className="page">
      <button onClick={() => navigate(-1)} className="btn btn-secondary btn-sm" style={{ marginBottom: 16 }}>← Back to Complaints</button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 20 }}>
        <div>
          <div className="card" style={{ marginBottom: 16 }}>
            <div className="card-header">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <code style={{ fontSize: 12, background: '#f3f4f6', padding: '3px 8px', borderRadius: 6 }}>{complaint.complaintId}</code>
                  <h2 style={{ fontSize: 20, fontWeight: 700, marginTop: 8 }}>{complaint.title}</h2>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <StatusBadge status={complaint.priority} type="priority" />
                  <StatusBadge status={complaint.status} />
                </div>
              </div>
            </div>
            <div className="card-body">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                <div>
                  <div style={{ fontSize: 12, color: 'var(--gray-500)', fontWeight: 600, marginBottom: 4 }}>STUDENT</div>
                  <div style={{ fontWeight: 600 }}>{complaint.submittedBy?.name}</div>
                  <div style={{ fontSize: 13, color: 'var(--gray-500)' }}>{complaint.submittedBy?.email}</div>
                  {complaint.submittedBy?.rollNumber && <div style={{ fontSize: 13, color: 'var(--gray-500)' }}>Roll: {complaint.submittedBy.rollNumber}</div>}
                  {complaint.submittedBy?.department && <div style={{ fontSize: 13, color: 'var(--gray-500)' }}>{complaint.submittedBy.department}</div>}
                </div>
                <div>
                  <div style={{ fontSize: 12, color: 'var(--gray-500)', fontWeight: 600, marginBottom: 4 }}>DETAILS</div>
                  <div style={{ fontSize: 14 }}><strong>Category:</strong> {complaint.category?.icon} {complaint.category?.name}</div>
                  <div style={{ fontSize: 14 }}><strong>Submitted:</strong> {new Date(complaint.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</div>
                  {complaint.location && <div style={{ fontSize: 14 }}><strong>Location:</strong> 📍 {complaint.location}</div>}
                </div>
              </div>
              <div>
                <div style={{ fontSize: 12, color: 'var(--gray-500)', fontWeight: 600, marginBottom: 8 }}>DESCRIPTION</div>
                <p style={{ color: 'var(--gray-700)', lineHeight: 1.7 }}>{complaint.description}</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header"><h3 style={{ fontSize: 15, fontWeight: 700 }}>💬 Responses ({complaint.responses?.length || 0})</h3></div>
            <div className="card-body">
              {complaint.responses?.length === 0 ? (
                <div style={{ textAlign: 'center', padding: 24, color: 'var(--gray-400)' }}>
                  <div style={{ fontSize: 32, marginBottom: 8 }}>💭</div>
                  <p>No responses yet. Add the first response below.</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {complaint.responses.map((r, i) => (
                    <div key={i} style={{ background: 'var(--gray-50)', border: '1px solid var(--gray-200)', borderRadius: 10, padding: 16 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700 }}>{r.respondedBy?.name?.charAt(0)}</div>
                          <span style={{ fontWeight: 600, fontSize: 14 }}>{r.respondedBy?.name}</span>
                          <span style={{ fontSize: 11, background: '#eff6ff', color: 'var(--primary)', padding: '2px 6px', borderRadius: 4, fontWeight: 600 }}>Admin</span>
                        </div>
                        <span style={{ fontSize: 12, color: 'var(--gray-400)' }}>{new Date(r.respondedAt).toLocaleDateString()}</span>
                      </div>
                      <p style={{ color: 'var(--gray-700)', lineHeight: 1.6, fontSize: 14 }}>{r.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div>
          <div className="card" style={{ marginBottom: 16 }}>
            <div className="card-header"><h3 style={{ fontSize: 15, fontWeight: 700 }}>⚡ Quick Status Update</h3></div>
            <div className="card-body">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  { value: 'pending', label: '⏳ Pending' },
                  { value: 'in-progress', label: '🔄 In Progress' },
                  { value: 'resolved', label: '✅ Resolved' },
                  { value: 'rejected', label: '❌ Rejected' },
                ].map(s => (
                  <button key={s.value}
                    onClick={() => handleStatusChange(s.value)}
                    style={{ padding: '10px 16px', border: `2px solid ${complaint.status === s.value ? 'var(--primary)' : 'var(--gray-200)'}`, borderRadius: 8, background: complaint.status === s.value ? 'var(--primary-light)' : 'white', color: complaint.status === s.value ? 'var(--primary)' : 'var(--gray-700)', cursor: 'pointer', font: 'inherit', fontWeight: 600, fontSize: 13, textAlign: 'left', transition: 'all 0.15s' }}>
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header"><h3 style={{ fontSize: 15, fontWeight: 700 }}>📤 Send Response</h3></div>
            <div className="card-body">
              <form onSubmit={handleRespond}>
                <div className="form-group">
                  <label className="form-label">Update Status on Send</label>
                  <select className="form-control" value={newStatus} onChange={e => setNewStatus(e.target.value)}>
                    <option value="pending">⏳ Keep Pending</option>
                    <option value="in-progress">🔄 Mark In Progress</option>
                    <option value="resolved">✅ Mark Resolved</option>
                    <option value="rejected">❌ Mark Rejected</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Response Message</label>
                  <textarea className="form-control" placeholder="Type your response to the student..." rows={5} value={response} onChange={e => setResponse(e.target.value)} required />
                </div>
                <button type="submit" className="btn btn-primary btn-full" disabled={submitting}>
                  {submitting ? 'Sending...' : '📤 Send Response'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
