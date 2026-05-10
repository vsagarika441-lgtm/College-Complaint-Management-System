import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import StatusBadge from '../components/StatusBadge';

export default function Dashboard() {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/complaints/my?limit=5').then(r => {
      setComplaints(r.data.complaints);
    }).finally(() => setLoading(false));
  }, []);

  const stats = {
    total: complaints.length,
    pending: complaints.filter(c => c.status === 'pending').length,
    inProgress: complaints.filter(c => c.status === 'in-progress').length,
    resolved: complaints.filter(c => c.status === 'resolved').length,
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">👋 Hello, {user?.name?.split(' ')[0]}!</h1>
        <p className="page-subtitle">Here's an overview of your complaints</p>
      </div>

      <div className="stats-grid">
        {[
          { label: 'Total Submitted', value: stats.total, icon: '📋', bg: '#eff6ff', color: '#2563eb' },
          { label: 'Pending', value: stats.pending, icon: '⏳', bg: '#fffbeb', color: '#d97706' },
          { label: 'In Progress', value: stats.inProgress, icon: '🔄', bg: '#ecfeff', color: '#0891b2' },
          { label: 'Resolved', value: stats.resolved, icon: '✅', bg: '#ecfdf5', color: '#059669' },
        ].map(s => (
          <div className="stat-card" key={s.label}>
            <div className="stat-icon" style={{ background: s.bg }}>{s.icon}</div>
            <div>
              <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-actions" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 28 }}>
        <Link to="/submit" className="action-card" style={{ background: 'linear-gradient(135deg, #2563eb, #1d4ed8)', color: 'white', padding: 24, borderRadius: 16, textDecoration: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <span style={{ fontSize: 32 }}>✍️</span>
          <strong style={{ fontSize: 16 }}>Submit New Complaint</strong>
          <span style={{ fontSize: 13, opacity: 0.8 }}>Report an issue to administration</span>
        </Link>
        <Link to="/track" className="action-card" style={{ background: 'linear-gradient(135deg, #7c3aed, #6d28d9)', color: 'white', padding: 24, borderRadius: 16, textDecoration: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <span style={{ fontSize: 32 }}>🔍</span>
          <strong style={{ fontSize: 16 }}>Track Complaint</strong>
          <span style={{ fontSize: 13, opacity: 0.8 }}>Check status by Complaint ID</span>
        </Link>
      </div>

      <div className="card">
        <div className="card-header flex justify-between items-center">
          <h2 style={{ fontSize: 16, fontWeight: 700 }}>Recent Complaints</h2>
          <Link to="/my-complaints" className="btn btn-outline btn-sm">View All</Link>
        </div>
        {loading ? (
          <div style={{ padding: 40, textAlign: 'center' }}><div className="spinner" style={{ margin: '0 auto' }}></div></div>
        ) : complaints.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📭</div>
            <h3>No complaints yet</h3>
            <p>Submit your first complaint to get started</p>
            <Link to="/submit" className="btn btn-primary" style={{ marginTop: 16 }}>Submit Complaint</Link>
          </div>
        ) : (
          <div className="table-container" style={{ border: 'none', borderRadius: 0 }}>
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {complaints.map(c => (
                  <tr key={c._id}>
                    <td><code style={{ fontSize: 12, background: '#f3f4f6', padding: '2px 6px', borderRadius: 4 }}>{c.complaintId}</code></td>
                    <td style={{ fontWeight: 500, maxWidth: 200 }}>{c.title}</td>
                    <td>{c.category?.icon} {c.category?.name}</td>
                    <td><StatusBadge status={c.status} /></td>
                    <td style={{ color: 'var(--gray-400)', fontSize: 13 }}>{new Date(c.createdAt).toLocaleDateString()}</td>
                    <td><Link to={`/complaints/${c._id}`} className="btn btn-secondary btn-sm">View</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
