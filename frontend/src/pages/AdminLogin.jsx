import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './AdminLogin.css';

function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please enter both email and password');
      return;
    }
    try {
      setLoading(true);
      setError('');
      const res = await axios.post('/api/auth/login', { email, password });
      if (res.data.success) {
        login(res.data.admin.email);
        navigate('/');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page" id="admin-login-page">
      <div className="login-card">
        <div className="login-icon">🔐</div>
        <h1>Admin Login</h1>
        <p className="login-subtitle">Enter your credentials to access the admin panel</p>

        {error && (
          <div className="login-error" id="login-error">
            ❌ {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="login-field">
            <label htmlFor="admin-email">Email</label>
            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter admin email"
              autoComplete="email"
              required
            />
          </div>
          <div className="login-field">
            <label htmlFor="admin-password">Password</label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter password"
              autoComplete="current-password"
              required
            />
          </div>
          <button
            type="submit"
            className="login-btn"
            id="btn-admin-login"
            disabled={loading}
          >
            {loading ? '⏳ Logging in...' : '🔑 Login as Admin'}
          </button>
        </form>

        <button
          className="login-back-btn"
          onClick={() => navigate('/')}
          id="btn-back-home"
        >
          ← Back to Dashboard
        </button>
      </div>
    </div>
  );
}

export default AdminLogin;
