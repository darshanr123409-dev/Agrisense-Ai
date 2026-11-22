import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAdminAuthStore } from '../store/adminAuthStore';
import { useAuthStore } from '../store/authStore';
import { useTranslation } from '../i18n';
import { adminAPI } from '../services/api';

export default function AdminLogin() {
  const navigate = useNavigate();
  const { language } = useAuthStore();
  const { setAdminAuth } = useAdminAuthStore();
  const t = useTranslation(language);

  const [email, setEmail] = useState('admin@agrisense.ai');
  const [password, setPassword] = useState('admin123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFillDemo = () => {
    setEmail('admin@agrisense.ai');
    setPassword('admin123');
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { data } = await adminAPI.login(email, password);
      setAdminAuth(data.token, data.admin);
      navigate('/admin');
    } catch (err) {
      console.error('Admin login error:', err);
      setError(
        err.response?.data?.error ||
          'Invalid administrative credentials. Use admin@agrisense.ai / admin123'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-wrapper">
      <div className="admin-login-card">
        {/* Security Badge */}
        <div className="admin-badge-lockup">
          <span className="admin-shield-icon">🛡️</span>
          <span className="admin-badge-title">AgriSense Control Hub</span>
        </div>

        <div className="admin-login-header">
          <h1>{t.adminLogin || 'Admin Portal Login'}</h1>
          <p className="admin-login-subtitle">
            Secure administrative console for platform traffic monitoring, registered farmer user activity, and vegetable crop disease surveillance.
          </p>
        </div>

        {/* Demo Fast Access Pill */}
        <div className="admin-demo-box">
          <div className="admin-demo-info">
            <span className="demo-chip">DEMO ACCESS</span>
            <span>admin@agrisense.ai / admin123</span>
          </div>
          <button
            type="button"
            className="admin-fill-btn"
            onClick={handleFillDemo}
            title="Auto-fill default admin credentials"
          >
            ⚡ Auto-fill
          </button>
        </div>

        {error && (
          <div className="error-message-banner">
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form-fields">
          <div className="form-group">
            <label>Admin ID / Email *</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@agrisense.ai"
              required
            />
          </div>

          <div className="form-group">
            <label>Security Key / Password *</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-block btn-large admin-submit-btn"
            disabled={loading}
          >
            {loading ? (
              <span className="loading" />
            ) : (
              'Access Admin Dashboard →'
            )}
          </button>
        </form>

        <div className="admin-login-footer">
          <Link to="/dashboard" className="text-action-link">
            ← Return to Farmer AI Plant Clinic
          </Link>
          <span className="admin-secure-tag">🔒 256-bit Encrypted Admin Session</span>
        </div>
      </div>
    </div>
  );
}
