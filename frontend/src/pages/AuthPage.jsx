import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useTranslation } from '../i18n';
import { authAPI } from '../services/api';

export default function AuthPage() {
  const navigate = useNavigate();
  const { language, setAuth, setGuestMode } = useAuthStore();
  const t = useTranslation(language);

  const [isLogin, setIsLogin] = useState(true);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    farmName: '',
  });
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    try {
      if (isLogin) {
        const { data } = await authAPI.login(formData.email, formData.password);
        setAuth(data.token, data.user);
        navigate('/dashboard');
      } else {
        const { data } = await authAPI.signup(
          formData.name,
          formData.email,
          formData.password,
          formData.phone,
          formData.farmName
        );
        setAuth(data.token, data.user);
        navigate('/dashboard');
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || t.errorOccurred);
    } finally {
      setLoading(false);
    }
  };

  const handleGuestEntry = () => {
    setGuestMode();
    navigate('/dashboard');
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    try {
      await authAPI.forgotPassword(forgotPasswordEmail);
      setMessage(t.resetPasswordSent);
      setForgotPasswordEmail('');
      setTimeout(() => {
        setShowForgotPassword(false);
        setMessage('');
      }, 3000);
    } catch (err) {
      setError(err.response?.data?.error || t.resetPasswordError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-outer-container">
      <div className="auth-glass-card">
        <div className="auth-brand-badge">
          <span className="brand-leaf-icon">🌿</span>
          <span className="brand-title-small">AgriSense AI</span>
        </div>

        {showForgotPassword ? (
          <>
            <h1>{t.forgotPasswordTitle}</h1>
            <p className="auth-subtitle">{t.resetPasswordSubtitle}</p>

            {error && <div className="error-message-banner">⚠️ {error}</div>}
            {message && <div className="success-message-banner">✓ {message}</div>}

            <form onSubmit={handleForgotPassword} className="auth-form-fields">
              <div className="form-group">
                <label>{t.email}</label>
                <input
                  type="email"
                  value={forgotPasswordEmail}
                  onChange={(e) => setForgotPasswordEmail(e.target.value)}
                  placeholder="farmer@domain.com"
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary btn-block btn-large" disabled={loading}>
                {loading ? <span className="loading" /> : t.resetPassword}
              </button>
            </form>

            <div className="toggle-auth-links">
              <button
                type="button"
                className="text-link-btn"
                onClick={() => {
                  setShowForgotPassword(false);
                  setError('');
                  setMessage('');
                }}
              >
                ← {t.backToLogin}
              </button>
            </div>
          </>
        ) : (
          <>
            <h1>{isLogin ? t.loginTitle : t.signupTitle}</h1>
            <p className="auth-subtitle">
              {isLogin ? t.loginSubtitle : t.signupSubtitle}
            </p>

            {error && <div className="error-message-banner">⚠️ {error}</div>}

            <form onSubmit={handleSubmit} className="auth-form-fields">
              {!isLogin && (
                <>
                  <div className="form-group">
                    <label>{t.name} *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Ramesh Kumar"
                      required={!isLogin}
                    />
                  </div>

                  <div className="form-group">
                    <label>{t.farmName}</label>
                    <input
                      type="text"
                      name="farmName"
                      value={formData.farmName}
                      onChange={handleChange}
                      placeholder="e.g. Green Valley Farm, Mandya"
                    />
                  </div>

                  <div className="form-group">
                    <label>{t.phone}</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +91 98450 12345"
                    />
                  </div>
                </>
              )}

              <div className="form-group">
                <label>{t.email} *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="farmer@domain.com"
                  required
                />
              </div>

              <div className="form-group">
                <label>{t.password} *</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                />
              </div>

              {isLogin && (
                <div className="forgot-pass-row">
                  <button
                    type="button"
                    className="forgot-pass-btn"
                    onClick={() => setShowForgotPassword(true)}
                  >
                    {t.forgotPassword}
                  </button>
                </div>
              )}

              <button type="submit" className="btn btn-primary btn-block btn-large" disabled={loading}>
                {loading ? (
                  <span className="loading" />
                ) : isLogin ? (
                  `${t.login} →`
                ) : (
                  `${t.signup} →`
                )}
              </button>
            </form>

            <div className="guest-entry-divider">
              <span>or</span>
            </div>

            <button
              type="button"
              className="btn btn-secondary btn-block guest-btn"
              onClick={handleGuestEntry}
            >
              🌾 {t.guestMode}
            </button>

            <div className="toggle-auth-links">
              {isLogin ? (
                <p>
                  {t.noAccount}
                  <button
                    type="button"
                    className="text-action-link"
                    onClick={() => setIsLogin(false)}
                  >
                    {t.signupNow}
                  </button>
                </p>
              ) : (
                <p>
                  {t.haveAccount}
                  <button
                    type="button"
                    className="text-action-link"
                    onClick={() => setIsLogin(true)}
                  >
                    {t.loginNow}
                  </button>
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
