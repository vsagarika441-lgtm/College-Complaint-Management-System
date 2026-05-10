import React, { useState, useEffect, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import StatusBadge from '../components/StatusBadge';

export default function AdminComplaints() {
  const [searchParams] = useSearchParams();
  const [complaints, setComplaints] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ status: searchParams.get('status') || '', category: '', priority: '', search: '' });
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });

  const fetchComplaints = useCallback(async (page = 1) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page, limit: 15, ...Object.fromEntries(Object.entries(filters).filter(([,v]) => v)) });
      const { data } = await axios.get(`/api/admin/complaints?${params}`);
      setComplaints(data.complaints);
      setPagination({ page: data.page, pages: data.pages, total: data.total });
    } finally { setLoading(false); }
  }, [filters]);

  useEffect(() => { axios.get('/api/categories').then(r => setCategories(r.data.categories)); }, []);
  useEffect(() => { fetchComplaints(1); }, [fetchComplaints]);

  return (
    <div className="page">
      <div className="page-header flex justify-between items-center">
        <div>
          <h1 className="page-title">📋 Manage Complaints</h1>
          <p className="page-subtitle">{pagination.total} total complaints</p>
        </div>
      </div>

      <div className="filters-bar">
        <input
          type="text" placeholder="Search by title or ID..."
          value={filters.search}
          onChange={e => setFilters({...filters, search: e.target.value})}
          style={{ flex: 1, minWidth: 200 }}
        />
        <select value={filters.status} onChange={e => setFilters({...filters, status: e.target.value})}>
          <option value="">All Status</option>
          <option value="pending">⏳ Pending</option>
          <option value="in-progress">🔄 In Progress</option>
          <option value="resolved">✅ Resolved</option>
          <option value="rejected">❌ Rejected</option>
        </select>
        <select value={filters.priority} onChange={e => setFilters({...filters, priority: e.target.value})}>
          <option value="">All Priority</option>
          <option value="low">🟢 Low</option>
          <option value="medium">🟡 Medium</option>
          <option value="high">🔴 High</option>
        </select>
        <select value={filters.category} onChange={e => setFilters({...filters, category: e.target.value})}>
          <option value="">All Categories</option>
          {categories.map(c => <option key={c._id} value={c._id}>{c.icon} {c.name}</option>)}
        </select>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 60 }}><div className="spinner" style={{ margin: '0 auto' }}></div></div>
      ) : complaints.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📭</div>
          <h3>No complaints found</h3>
          <p>Try adjusting your filters</p>
        </div>
      ) : (
        <>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Student</th>
                  <th>Category</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {complaints.map(c => (
                  <tr key={c._id}>
                    <td><code style={{ fontSize: 12, background: '#f3f4f6', padding: '2px 6px', borderRadius: 4 }}>{c.complaintId}</code></td>
                    <td style={{ fontWeight: 500, maxWidth: 200 }}>
                      <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.title}</div>
                    </td>
                    <td>
                      <div style={{ fontSize: 13, fontWeight: 500 }}>{c.submittedBy?.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--gray-400)' }}>{c.submittedBy?.rollNumber}</div>
                    </td>
                    <td>{c.category?.icon} {c.category?.name}</td>
                    <td><StatusBadge status={c.priority} type="priority" /></td>
                    <td><StatusBadge status={c.status} /></td>
                    <td style={{ fontSize: 13, color: 'var(--gray-400)' }}>{new Date(c.createdAt).toLocaleDateString()}</td>
                    <td><Link to={`/admin/complaints/${c._id}`} className="btn btn-primary btn-sm">Manage</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {pagination.pages > 1 && (
            <div className="pagination">
              <button disabled={pagination.page === 1} onClick={() => fetchComplaints(pagination.page - 1)}>‹</button>
              {[...Array(Math.min(pagination.pages, 7))].map((_, i) => (
                <button key={i+1} className={pagination.page === i+1 ? 'active' : ''} onClick={() => fetchComplaints(i+1)}>{i+1}</button>
              ))}
              <button disabled={pagination.page === pagination.pages} onClick={() => fetchComplaints(pagination.page + 1)}>›</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
