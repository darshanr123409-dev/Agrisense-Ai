import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, NavLink, Link } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import { useAdminAuthStore } from './store/adminAuthStore';
import { useTranslation } from './i18n';
import { adminAPI } from './services/api';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import AgriStore from './pages/AgriStore';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard';
import AdminLogin from './pages/AdminLogin';

function App() {
  const { isAuthenticated, logout, language, setLanguage, user, cart, toggleCart } = useAuthStore();
  const { isAdminAuthenticated } = useAdminAuthStore();
  const t = useTranslation(language);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const guest = localStorage.getItem('guestMode');
    if (!token && !guest) {
      logout();
    }

    // Record website traffic hit
    adminAPI.trackVisit({
      path: window.location.pathname,
      isGuest: !token,
      userId: user?.id || 'visitor'
    }).catch(() => {});
  }, []);

  const totalCartCount = Array.isArray(cart)
    ? cart.reduce((sum, item) => sum + (item?.quantity || 1), 0)
    : 0;

  const LanguageSelector = () => (
    <div className="language-selector-group" role="group" aria-label="Language selector">
      <button
        type="button"
        className={`lang-pill-btn ${language === 'en' ? 'active' : ''}`}
        onClick={() => setLanguage('en')}
        title="English"
      >
        EN
      </button>
      <button
        type="button"
        className={`lang-pill-btn ${language === 'kn' ? 'active' : ''}`}
        onClick={() => setLanguage('kn')}
        title="ಕನ್ನಡ (Kannada)"
      >
        ಕನ್ನಡ
      </button>
      <button
        type="button"
        className={`lang-pill-btn ${language === 'hi' ? 'active' : ''}`}
        onClick={() => setLanguage('hi')}
        title="हिंदी (Hindi)"
      >
        हिंदी
      </button>
    </div>
  );

  return (
    <Router>
      <div className="app-viewport">
        <Routes>
          {/* Dedicated Admin Portal Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/dashboard" element={<Navigate to="/admin" replace />} />

          {/* Farmer Portal Routes */}
          <Route
            path="/*"
            element={
              !isAuthenticated ? (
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
                      <Link to="/admin/login" className="admin-nav-pill" title="Access Admin Command Center">
                        🛡️ {t.adminPortal || 'Admin'}
                      </Link>
                      <LanguageSelector />
                    </div>
                  </header>

                  <main className="auth-main-wrapper">
                    <AuthPage />
                  </main>
                </div>
              ) : (
                <>
                  {/* Main Navigation Bar for Authenticated Farmers */}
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
                      {/* Direct Admin Link in Navigation */}
                      <Link
                        to="/admin"
                        className="nav-item admin-highlight-link"
                        title="Open Admin Dashboard"
                      >
                        🛡️ {t.adminPortal || 'Admin Dashboard'}
                        <span className="admin-status-indicator" />
                      </Link>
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

                      {/* Language Switcher (EN, KN, HI) */}
                      <LanguageSelector />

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

                  {/* Routed Pages for Authenticated Farmers */}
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
                        <div className="footer-admin-link-row">
                          <Link to="/admin" className="footer-admin-link">
                            🛡️ Switch to Administrator Console & Analytics →
                          </Link>
                        </div>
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
                      <div className="footer-bottom-links">
                        <Link to="/admin" className="bottom-admin-text">System Admin Panel</Link>
                        <span>·</span>
                        <span>Designed for Indian Precision Agriculture 🌾</span>
                      </div>
                    </div>
                  </footer>
                </>
              )
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
