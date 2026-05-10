import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import './Auth.css';

export default function AdminRegister() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    adminSecret: '',
  });
  const [loading, setLoading] = useState(false);
  const [showSecret, setShowSecret] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) return toast.error('Passwords do not match');
    if (form.password.length < 6) return toast.error('Password must be at least 6 characters');
    if (!form.adminSecret) return toast.error('Admin secret key is required');
    setLoading(true);
    try {
      const { data } = await axios.post('/api/auth/register-admin', {
        name: form.name,
        email: form.email,
        password: form.password,
        phone: form.phone,
        adminSecret: form.adminSecret,
      });
      // Auto-login after successful registration
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
      toast.success(`Admin account created! Welcome, ${data.user.name}!`);
      navigate('/admin');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create admin account');
    } finally {
      setLoading(false);
    }
  };

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  return (
    <div className="auth-page">
      <div className="auth-brand">
        <div className="auth-logo">⚡</div>
        <h1>ComplaintsHub</h1>
        <p>Admin Registration</p>
      </div>

      <div className="auth-card">
        <h2 className="auth-title">Create Admin Account</h2>
        <p className="auth-subtitle">You'll need the admin secret key to register</p>

        <form onSubmit={handleSubmit}>
          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input
                type="text"
                className="form-control"
                placeholder="Admin name"
                value={form.name}
                onChange={set('name')}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Email *</label>
              <input
                type="email"
                className="form-control"
                placeholder="admin@college.edu"
                value={form.email}
                onChange={set('email')}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Phone</label>
            <input
              type="tel"
              className="form-control"
              placeholder="+91 9999999999"
              value={form.phone}
              onChange={set('phone')}
            />
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Password *</label>
              <input
                type="password"
                className="form-control"
                placeholder="Min 6 characters"
                value={form.password}
                onChange={set('password')}
                required
                minLength={6}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Confirm Password *</label>
              <input
                type="password"
                className="form-control"
                placeholder="Repeat password"
                value={form.confirmPassword}
                onChange={set('confirmPassword')}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Admin Secret Key *</label>
            <div style={{ position: 'relative' }}>
              <input
                type={showSecret ? 'text' : 'password'}
                className="form-control"
                placeholder="Enter the admin secret key"
                value={form.adminSecret}
                onChange={set('adminSecret')}
                required
                style={{ paddingRight: 44 }}
              />
              <button
                type="button"
                onClick={() => setShowSecret(!showSecret)}
                style={{
                  position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', cursor: 'pointer', fontSize: 16, color: '#6b7280'
                }}
              >
                {showSecret ? '🙈' : '👁️'}
              </button>
            </div>
            <p style={{ fontSize: 12, color: '#9ca3af', marginTop: 4 }}>
              Set via <code>ADMIN_SECRET</code> in your backend <code>.env</code> file
            </p>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-full btn-lg"
            disabled={loading}
            style={{ background: 'linear-gradient(135deg, #6c3483, #9b59b6)', marginTop: 4 }}
          >
            {loading ? 'Creating admin account...' : '⚡ Create Admin Account'}
          </button>
        </form>

        <p className="auth-footer" style={{ marginTop: 16 }}>
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
