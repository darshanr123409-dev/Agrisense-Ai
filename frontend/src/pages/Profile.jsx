import { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { useTranslation } from '../i18n';
import { userAPI } from '../services/api';

export default function Profile() {
  const { language, user, setUser, isGuest } = useAuthStore();
  const t = useTranslation(language);

  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState('');
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    farmName: user?.farmName || '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    setLoading(true);
    setMessage('');

    try {
      const { data } = await userAPI.updateProfile(
        formData.name,
        formData.phone,
        formData.farmName
      );
      setUser(data.user);
      setEditing(false);
      setMessage(t.updateSuccess);
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error(error);
      setMessage(t.updateError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="profile-main-container">
      <div className="profile-glass-card">
        <div className="profile-header-banner">
          <div className="profile-avatar-large">
            🌾
          </div>
          <div>
            <h2>{t.profileTitle}</h2>
            <p className="profile-role-tag">
              {isGuest ? 'Guest Farmer Account' : 'Registered AgriSense Farmer'}
            </p>
          </div>
        </div>

        {message && (
          <div
            className={
              message.includes('successfully') || message.includes('ಯಶಸ್ವಿ')
                ? 'success-message-banner'
                : 'error-message-banner'
            }
          >
            {message}
          </div>
        )}

        {editing ? (
          <div className="profile-edit-fields">
            <div className="form-group">
              <label>{t.name}</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Full Name"
              />
            </div>

            <div className="form-group">
              <label>{t.farmName}</label>
              <input
                type="text"
                name="farmName"
                value={formData.farmName}
                onChange={handleChange}
                placeholder="Farm / Village Name"
              />
            </div>

            <div className="form-group">
              <label>{t.phone}</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Mobile Number"
              />
            </div>

            <div className="profile-buttons-row">
              <button
                className="btn btn-primary"
                onClick={handleSave}
                disabled={loading}
              >
                {loading ? t.analyzing : t.save}
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => {
                  setEditing(false);
                  setFormData({
                    name: user?.name || '',
                    phone: user?.phone || '',
                    farmName: user?.farmName || '',
                  });
                }}
              >
                {t.cancel}
              </button>
            </div>
          </div>
        ) : (
          <div className="profile-details-grid">
            <div className="profile-detail-card">
              <span className="detail-label">👤 {t.name}</span>
              <p className="detail-value">{user?.name || 'Farmer User'}</p>
            </div>

            <div className="profile-detail-card">
              <span className="detail-label">📧 {t.farmEmail}</span>
              <p className="detail-value">{user?.email || 'farmer@agrisense.ai'}</p>
            </div>

            <div className="profile-detail-card">
              <span className="detail-label">🏡 {t.farmName}</span>
              <p className="detail-value">{user?.farmName || 'Green Valley Farm'}</p>
            </div>

            <div className="profile-detail-card">
              <span className="detail-label">📱 {t.phone}</span>
              <p className="detail-value">{user?.phone || '+91 98450 12345'}</p>
            </div>

            <div className="profile-action-box">
              <button
                className="btn btn-primary"
                onClick={() => setEditing(true)}
              >
                ✏️ {t.editProfile}
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
