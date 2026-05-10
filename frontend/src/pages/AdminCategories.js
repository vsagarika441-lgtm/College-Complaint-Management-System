import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', description: '', icon: '📋' });
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);

  const emojis = ['📋', '🏠', '🔧', '📚', '🍽️', '🚌', '📖', '⚽', '📶', '📝', '💡', '🚿', '🏥', '🎓', '💻', '🌿'];

  const fetchCategories = () => {
    setLoading(true);
    axios.get('/api/categories').then(r => setCategories(r.data.categories)).finally(() => setLoading(false));
  };

  useEffect(() => { fetchCategories(); }, []);

  const openAdd = () => { setForm({ name: '', description: '', icon: '📋' }); setEditId(null); setShowModal(true); };
  const openEdit = (c) => { setForm({ name: c.name, description: c.description || '', icon: c.icon }); setEditId(c._id); setShowModal(true); };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editId) {
        await axios.put(`/api/categories/${editId}`, form);
        toast.success('Category updated!');
      } else {
        await axios.post('/api/categories', form);
        toast.success('Category created!');
      }
      setShowModal(false);
      fetchCategories();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save');
    } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Deactivate this category?')) return;
    try {
      await axios.delete(`/api/categories/${id}`);
      toast.success('Category deactivated');
      fetchCategories();
    } catch { toast.error('Failed to deactivate'); }
  };

  return (
    <div className="page">
      <div className="page-header flex justify-between items-center">
        <div>
          <h1 className="page-title">🗂️ Categories</h1>
          <p className="page-subtitle">Manage complaint categories</p>
        </div>
        <button onClick={openAdd} className="btn btn-primary">+ Add Category</button>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 60 }}><div className="spinner" style={{ margin: '0 auto' }}></div></div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
          {categories.map(c => (
            <div key={c._id} className="card">
              <div className="card-body" style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: 'var(--gray-100)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>{c.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{c.name}</div>
                  {c.description && <div style={{ fontSize: 13, color: 'var(--gray-500)', lineHeight: 1.5 }}>{c.description}</div>}
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button onClick={() => openEdit(c)} className="btn btn-secondary btn-sm btn-icon" title="Edit">✏️</button>
                  <button onClick={() => handleDelete(c._id)} className="btn btn-sm btn-icon" style={{ background: 'var(--danger-light)', color: 'var(--danger)' }} title="Deactivate">🗑️</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">{editId ? '✏️ Edit Category' : '+ New Category'}</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <form onSubmit={handleSave}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Choose Icon</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {emojis.map(emoji => (
                      <button key={emoji} type="button"
                        onClick={() => setForm({...form, icon: emoji})}
                        style={{ width: 40, height: 40, border: `2px solid ${form.icon === emoji ? 'var(--primary)' : 'var(--gray-200)'}`, borderRadius: 8, cursor: 'pointer', fontSize: 20, background: form.icon === emoji ? 'var(--primary-light)' : 'white' }}>
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Category Name *</label>
                  <input type="text" className="form-control" placeholder="e.g. Hostel Complaints" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Description</label>
                  <textarea className="form-control" placeholder="Brief description of this category..." rows={3} value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save Category'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
