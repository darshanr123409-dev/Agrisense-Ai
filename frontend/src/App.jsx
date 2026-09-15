import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, NavLink } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import { useTranslation } from './i18n';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import AgriStore from './pages/AgriStore';
import Profile from './pages/Profile';

function App() {
  const { isAuthenticated, logout, language, setLanguage, user, cart, toggleCart } = useAuthStore();
  const t = useTranslation(language);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const guest = localStorage.getItem('guestMode');
    if (!token && !guest) {
      logout();
    }
  }, []);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (!isAuthenticated) {
    return (
      <Router>
        <div className="app-viewport">
          <header className="app-navbar">
            <div className="brand-lockup">
              <span className="brand-logo-icon">🌿</span>
              <div className="brand-texts">
                <span className="brand-title">{t.appName}</span>
                <span className="brand-tagline">{t.tagline}</span>
              </div>
            </div>
            <div className="nav-controls">
              <button
                className="language-switch-btn"
                onClick={() => setLanguage(language === 'en' ? 'kn' : 'en')}
                title="Switch Language / ಭಾಷೆ ಬದಲಿಸಿ"
              >
                🌐 {language === 'en' ? 'ಕನ್ನಡ' : 'English'}
              </button>
            </div>
          </header>

          <main className="auth-main-wrapper">
            <AuthPage />
          </main>
        </div>
      </Router>
    );
  }

  return (
    <Router>
      <div className="app-viewport">
        {/* Main Navigation Bar */}
        <header className="app-navbar">
          <NavLink to="/dashboard" className="brand-lockup">
            <span className="brand-logo-icon">🌿</span>
            <div className="brand-texts">
              <span className="brand-title">{t.appName}</span>
              <span className="brand-tagline">{t.tagline}</span>
            </div>
          </NavLink>

          <nav className="primary-nav-links">
            <NavLink
              to="/dashboard"
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              🌱 {t.plantClinic}
            </NavLink>
            <NavLink
              to="/store"
              className={({ isActive }) => `nav-item store-nav-item ${isActive ? 'active' : ''}`}
            >
              🛒 {t.agriStore}
              <span className="nav-pill-badge">Online</span>
            </NavLink>
            <NavLink
              to="/profile"
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              👤 {t.profile}
            </NavLink>
          </nav>

          <div className="nav-controls">
            {/* Shopping Cart Button */}
            <button
              className="cart-trigger-btn"
              onClick={() => toggleCart(true)}
              title="Open Shopping Cart"
            >
              <span className="cart-btn-icon">🛒</span>
              <span className="cart-btn-label">{t.cart}</span>
              {totalCartCount > 0 && (
                <span className="cart-badge-count">{totalCartCount}</span>
              )}
            </button>

            {/* Language Switcher */}
            <button
              className="language-switch-btn"
              onClick={() => setLanguage(language === 'en' ? 'kn' : 'en')}
              title="Switch Language / ಭಾಷೆ ಬದಲಿಸಿ"
            >
              🌐 {language === 'en' ? 'ಕನ್ನಡ' : 'English'}
            </button>

            {/* Logout Button */}
            <button
              className="logout-nav-btn"
              onClick={logout}
              title="Logout from AgriSense"
            >
              🚪 {t.logout}
            </button>
          </div>
        </header>

        {/* Routed Pages */}
        <div className="app-content-body">
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/store" element={<AgriStore />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </div>

        {/* Global Agricultural Footer */}
        <footer className="app-footer">
          <div className="footer-content-grid">
            <div className="footer-col">
              <div className="brand-lockup-footer">
                <span className="brand-logo-icon">🌿</span>
                <span className="brand-title">{t.appName}</span>
              </div>
              <p className="footer-desc">
                Empowering Indian farmers with instant AI plant clinic diagnosis, actionable prescriptions, and direct doorstep agricultural supplies.
              </p>
            </div>

            <div className="footer-col">
              <h4>Direct E-Commerce Portals</h4>
              <ul className="footer-links">
                <li><a href="https://www.amazon.in/s?k=agricultural+inputs" target="_blank" rel="noopener noreferrer">Amazon India Agri Store ↗</a></li>
                <li><a href="https://www.bighaat.com" target="_blank" rel="noopener noreferrer">BigHaat Seeds & Protection ↗</a></li>
                <li><a href="https://www.agrostar.in" target="_blank" rel="noopener noreferrer">AgroStar Farm Marketplace ↗</a></li>
                <li><a href="https://www.iffcobazar.in" target="_blank" rel="noopener noreferrer">IFFCO Bazar Fertilizers ↗</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Farmer Support & Helpline</h4>
              <p className="helpline-text">📞 Kisan Call Center: <strong>1800-180-1551</strong></p>
              <p className="helpline-text">💬 AgriSense AI Help: <strong>support@agrisense.ai</strong></p>
              <p className="footer-subtext">Operating 24x7 for all Indian agricultural zones.</p>
            </div>
          </div>

          <div className="footer-bottom-bar">
            <span>© {new Date().getFullYear()} AgriSense AI. All rights reserved.</span>
            <span>Designed for Indian Precision Agriculture 🌾</span>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
