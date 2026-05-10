import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import StatusBadge from '../components/StatusBadge';

export default function ComplaintDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`/api/complaints/${id}`)
      .then(r => setComplaint(r.data.complaint))
      .catch(() => navigate('/my-complaints'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  if (loading) return <div className="loading-screen"><div className="spinner"></div></div>;
  if (!complaint) return null;

  return (
    <div className="page-sm">
      <div className="page-header">
        <button onClick={() => navigate(-1)} className="btn btn-secondary btn-sm" style={{ marginBottom: 12 }}>← Back</button>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1 className="page-title">{complaint.title}</h1>
            <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
              <code style={{ fontSize: 12, background: '#f3f4f6', padding: '4px 8px', borderRadius: 6 }}>{complaint.complaintId}</code>
              <StatusBadge status={complaint.status} />
              <StatusBadge status={complaint.priority} type="priority" />
            </div>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div className="card-header"><h3 style={{ fontSize: 15, fontWeight: 700 }}>Complaint Details</h3></div>
        <div className="card-body">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
            <div>
              <div style={{ fontSize: 12, color: 'var(--gray-500)', fontWeight: 600, marginBottom: 4 }}>CATEGORY</div>
              <div>{complaint.category?.icon} {complaint.category?.name}</div>
            </div>
            <div>
              <div style={{ fontSize: 12, color: 'var(--gray-500)', fontWeight: 600, marginBottom: 4 }}>SUBMITTED ON</div>
              <div>{new Date(complaint.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</div>
            </div>
            {complaint.location && (
              <div>
                <div style={{ fontSize: 12, color: 'var(--gray-500)', fontWeight: 600, marginBottom: 4 }}>LOCATION</div>
                <div>📍 {complaint.location}</div>
              </div>
            )}
          </div>
          <div>
            <div style={{ fontSize: 12, color: 'var(--gray-500)', fontWeight: 600, marginBottom: 8 }}>DESCRIPTION</div>
            <p style={{ color: 'var(--gray-700)', lineHeight: 1.7 }}>{complaint.description}</p>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header"><h3 style={{ fontSize: 15, fontWeight: 700 }}>💬 Admin Responses ({complaint.responses?.length || 0})</h3></div>
        <div className="card-body">
          {complaint.responses?.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 24, color: 'var(--gray-400)' }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>💭</div>
              <p>No responses yet. We'll update you soon.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {complaint.responses.map((r, i) => (
                <div key={i} style={{ background: 'var(--gray-50)', border: '1px solid var(--gray-200)', borderRadius: 10, padding: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700 }}>
                        {r.respondedBy?.name?.charAt(0)}
                      </div>
                      <span style={{ fontWeight: 600, fontSize: 14 }}>{r.respondedBy?.name}</span>
                      <span style={{ fontSize: 11, background: '#eff6ff', color: 'var(--primary)', padding: '2px 6px', borderRadius: 4, fontWeight: 600 }}>Admin</span>
                    </div>
                    <span style={{ fontSize: 12, color: 'var(--gray-400)' }}>
                      {new Date(r.respondedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                  <p style={{ color: 'var(--gray-700)', lineHeight: 1.6, fontSize: 14 }}>{r.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
