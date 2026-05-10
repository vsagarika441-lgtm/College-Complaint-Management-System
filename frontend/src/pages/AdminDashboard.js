import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [recentComplaints, setRecentComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      axios.get('/api/admin/stats'),
      axios.get('/api/admin/complaints?limit=5')
    ]).then(([s, c]) => {
      setStats(s.data.stats);
      setRecentComplaints(c.data.complaints);
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading-screen"><div className="spinner"></div></div>;

  const statCards = [
    { label: 'Total Complaints', value: stats?.total, icon: '📋', bg: '#eff6ff', color: '#2563eb' },
    { label: 'Pending', value: stats?.pending, icon: '⏳', bg: '#fffbeb', color: '#d97706' },
    { label: 'In Progress', value: stats?.inProgress, icon: '🔄', bg: '#ecfeff', color: '#0891b2' },
    { label: 'Resolved', value: stats?.resolved, icon: '✅', bg: '#ecfdf5', color: '#059669' },
    { label: 'Rejected', value: stats?.rejected, icon: '❌', bg: '#fef2f2', color: '#dc2626' },
    { label: 'Total Students', value: stats?.totalUsers, icon: '👥', bg: '#f5f3ff', color: '#7c3aed' },
  ];

  return (
    <div className="page">
      <div className="page-header flex justify-between items-center">
        <div>
          <h1 className="page-title">📊 Admin Dashboard</h1>
          <p className="page-subtitle">Overview of all complaints and system activity</p>
        </div>
        <Link to="/admin/complaints" className="btn btn-primary">Manage Complaints</Link>
      </div>

      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>
        {statCards.map(s => (
          <div className="stat-card" key={s.label}>
            <div className="stat-icon" style={{ background: s.bg }}>{s.icon}</div>
            <div>
              <div className="stat-value" style={{ color: s.color }}>{s.value ?? 0}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
        <div className="card">
          <div className="card-header"><h3 style={{ fontSize: 15, fontWeight: 700 }}>🗂️ By Category</h3></div>
          <div className="card-body" style={{ padding: 0 }}>
            {stats?.categoryStats?.slice(0, 6).map(cat => (
              <div key={cat._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', borderBottom: '1px solid var(--gray-100)' }}>
                <span style={{ fontSize: 14 }}>{cat.icon} {cat.name}</span>
                <span style={{ fontWeight: 700, color: 'var(--primary)' }}>{cat.count}</span>
              </div>
            ))}
            {(!stats?.categoryStats || stats.categoryStats.length === 0) && (
              <div style={{ padding: 24, textAlign: 'center', color: 'var(--gray-400)' }}>No data yet</div>
            )}
          </div>
        </div>

        <div className="card">
          <div className="card-header"><h3 style={{ fontSize: 15, fontWeight: 700 }}>📈 Quick Actions</h3></div>
          <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { to: '/admin/complaints?status=pending', label: '⏳ Review Pending', count: stats?.pending, color: '#d97706' },
              { to: '/admin/complaints?status=in-progress', label: '🔄 In-Progress', count: stats?.inProgress, color: '#0891b2' },
              { to: '/admin/categories', label: '🗂️ Manage Categories', count: null, color: '#7c3aed' },
              { to: '/admin/register', label: '⚡ Register New Admin', count: null, color: '#6c3483' },
            ].map(a => (
              <Link key={a.to} to={a.to} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px', borderRadius: 10, border: '1.5px solid var(--gray-200)', textDecoration: 'none', color: 'var(--gray-700)', transition: 'all 0.15s', fontWeight: 500 }}
                onMouseEnter={e => e.currentTarget.style.borderColor = a.color}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--gray-200)'}>
                <span>{a.label}</span>
                {a.count !== null && <span style={{ background: a.color + '20', color: a.color, padding: '2px 10px', borderRadius: 20, fontWeight: 700, fontSize: 13 }}>{a.count}</span>}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header flex justify-between items-center">
          <h3 style={{ fontSize: 15, fontWeight: 700 }}>🕐 Recent Complaints</h3>
          <Link to="/admin/complaints" className="btn btn-outline btn-sm">View All</Link>
        </div>
        <div className="table-container" style={{ border: 'none', borderRadius: 0 }}>
          <table>
            <thead><tr><th>ID</th><th>Title</th><th>Student</th><th>Category</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {recentComplaints.map(c => (
                <tr key={c._id}>
                  <td><code style={{ fontSize: 12, background: '#f3f4f6', padding: '2px 6px', borderRadius: 4 }}>{c.complaintId}</code></td>
                  <td style={{ fontWeight: 500 }}>{c.title.slice(0, 40)}{c.title.length > 40 ? '...' : ''}</td>
                  <td style={{ fontSize: 13 }}>{c.submittedBy?.name}</td>
                  <td>{c.category?.icon} {c.category?.name}</td>
                  <td>
                    <span className={`badge badge-${c.status}`}>{c.status.replace('-', ' ')}</span>
                  </td>
                  <td><Link to={`/admin/complaints/${c._id}`} className="btn btn-secondary btn-sm">Manage</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
