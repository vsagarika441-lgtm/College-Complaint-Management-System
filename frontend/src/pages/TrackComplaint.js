import React, { useState } from 'react';
import axios from 'axios';
import StatusBadge from '../components/StatusBadge';

export default function TrackComplaint() {
  const [id, setId] = useState('');
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!id.trim()) return;
    setLoading(true); setError(''); setComplaint(null);
    try {
      const { data } = await axios.get(`/api/complaints/track/${id.trim().toUpperCase()}`);
      setComplaint(data.complaint);
    } catch (err) {
      setError(err.response?.data?.message || 'Complaint not found');
    } finally { setLoading(false); }
  };

  const statusSteps = ['pending', 'in-progress', 'resolved'];
  const currentStep = complaint ? statusSteps.indexOf(complaint.status) : -1;

  return (
    <div className="page-sm">
      <div className="page-header">
        <h1 className="page-title">🔍 Track Complaint</h1>
        <p className="page-subtitle">Enter your complaint ID to check its status</p>
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-body">
          <form onSubmit={handleSearch} style={{ display: 'flex', gap: 12 }}>
            <input
              type="text" className="form-control"
              placeholder="e.g. CMP-0001"
              value={id}
              onChange={e => setId(e.target.value)}
              style={{ fontFamily: 'JetBrains Mono, monospace', flex: 1 }}
            />
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? '...' : '🔍 Track'}
            </button>
          </form>
          {error && <div className="alert alert-error" style={{ marginTop: 12, marginBottom: 0 }}>{error}</div>}
        </div>
      </div>

      {complaint && (
        <div className="card">
          <div className="card-header">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <code style={{ fontSize: 13, background: '#f3f4f6', padding: '3px 8px', borderRadius: 6 }}>{complaint.complaintId}</code>
                <h3 style={{ marginTop: 8, fontSize: 16, fontWeight: 700 }}>{complaint.title}</h3>
              </div>
              <StatusBadge status={complaint.status} />
            </div>
          </div>

          <div className="card-body">
            {complaint.status !== 'rejected' && (
              <div style={{ marginBottom: 24 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', marginBottom: 8 }}>
                  <div style={{ position: 'absolute', top: 12, left: '16%', right: '16%', height: 3, background: 'var(--gray-200)', borderRadius: 2 }}>
                    <div style={{ width: currentStep === 0 ? '0%' : currentStep === 1 ? '50%' : '100%', height: '100%', background: 'var(--primary)', borderRadius: 2, transition: 'width 0.5s' }}></div>
                  </div>
                  {['Submitted', 'In Progress', 'Resolved'].map((step, i) => (
                    <div key={step} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, flex: 1 }}>
                      <div style={{ width: 28, height: 28, borderRadius: '50%', background: i <= currentStep ? 'var(--primary)' : 'var(--gray-200)', color: i <= currentStep ? 'white' : 'var(--gray-400)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13, position: 'relative', zIndex: 1 }}>
                        {i < currentStep ? '✓' : i + 1}
                      </div>
                      <span style={{ fontSize: 12, fontWeight: 500, color: i <= currentStep ? 'var(--primary)' : 'var(--gray-400)' }}>{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, fontSize: 14 }}>
              <div><span style={{ color: 'var(--gray-500)' }}>Category: </span><strong>{complaint.category?.icon} {complaint.category?.name}</strong></div>
              <div><span style={{ color: 'var(--gray-500)' }}>Priority: </span><StatusBadge status={complaint.priority} type="priority" /></div>
              <div><span style={{ color: 'var(--gray-500)' }}>Submitted: </span><strong>{new Date(complaint.createdAt).toLocaleDateString()}</strong></div>
              {complaint.location && <div><span style={{ color: 'var(--gray-500)' }}>Location: </span><strong>{complaint.location}</strong></div>}
            </div>

            {complaint.responses?.length > 0 && (
              <>
                <div className="divider"></div>
                <h4 style={{ fontWeight: 700, marginBottom: 12 }}>Latest Response</h4>
                <div style={{ background: 'var(--gray-50)', border: '1px solid var(--gray-200)', borderRadius: 10, padding: 16 }}>
                  <p style={{ color: 'var(--gray-700)', lineHeight: 1.6 }}>{complaint.responses[complaint.responses.length - 1].message}</p>
                  <p style={{ fontSize: 12, color: 'var(--gray-400)', marginTop: 8 }}>
                    — {complaint.responses[complaint.responses.length - 1].respondedBy?.name} · {new Date(complaint.responses[complaint.responses.length - 1].respondedAt).toLocaleDateString()}
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
