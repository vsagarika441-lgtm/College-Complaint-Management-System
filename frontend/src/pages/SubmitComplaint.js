import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

export default function SubmitComplaint() {
  const [form, setForm] = useState({ title: '', description: '', category: '', priority: 'medium', location: '' });
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('/api/categories').then(r => setCategories(r.data.categories));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await axios.post('/api/complaints', form);
      toast.success(`Complaint submitted! ID: ${data.complaint.complaintId}`);
      navigate('/my-complaints');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit complaint');
    } finally {
      setLoading(false);
    }
  };

  const set = (f) => (e) => setForm({...form, [f]: e.target.value});

  return (
    <div className="page-sm">
      <div className="page-header">
        <h1 className="page-title">✍️ Submit Complaint</h1>
        <p className="page-subtitle">Fill in the details of your complaint</p>
      </div>

      <div className="card">
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Complaint Title *</label>
              <input type="text" className="form-control" placeholder="Brief title describing the issue" value={form.title} onChange={set('title')} required maxLength={200} />
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Category *</label>
                <select className="form-control" value={form.category} onChange={set('category')} required>
                  <option value="">Select category...</option>
                  {categories.map(c => (
                    <option key={c._id} value={c._id}>{c.icon} {c.name}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Priority</label>
                <select className="form-control" value={form.priority} onChange={set('priority')}>
                  <option value="low">🟢 Low</option>
                  <option value="medium">🟡 Medium</option>
                  <option value="high">🔴 High</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Location / Area</label>
              <input type="text" className="form-control" placeholder="e.g., Block A - Room 204, Main Building 3rd Floor" value={form.location} onChange={set('location')} />
            </div>

            <div className="form-group">
              <label className="form-label">Description *</label>
              <textarea className="form-control" placeholder="Describe your complaint in detail. Include relevant dates, frequency of occurrence, and any previous attempts to resolve..." value={form.description} onChange={set('description')} required rows={6} />
            </div>

            <div className="alert alert-info" style={{ marginBottom: 20 }}>
              💡 After submission, you'll receive a unique Complaint ID to track your complaint status.
            </div>

            <div style={{ display: 'flex', gap: 12 }}>
              <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={loading} style={{ flex: 1 }}>
                {loading ? 'Submitting...' : '📤 Submit Complaint'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
