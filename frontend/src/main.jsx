import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles.css';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('AgriSense App Crash caught by ErrorBoundary:', error, errorInfo);
  }

  handleReset = () => {
    try {
      localStorage.clear();
      sessionStorage.clear();
    } catch (e) {}
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0b2d21',
          color: '#ffffff',
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          padding: '24px'
        }}>
          <div style={{
            maxWidth: '560px',
            background: 'rgba(255, 255, 255, 0.08)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            borderRadius: '20px',
            padding: '36px',
            textAlign: 'center',
            boxShadow: '0 20px 50px rgba(0,0,0,0.4)'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>🌿⚠️</div>
            <h2 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '12px' }}>
              AgriSense AI System Alert
            </h2>
            <p style={{ color: '#d1fae5', fontSize: '15px', lineHeight: '1.6', marginBottom: '20px' }}>
              The application encountered an unexpected runtime error. We can automatically reset your temporary session data and restore the interface.
            </p>
            {this.state.error?.message && (
              <div style={{
                background: 'rgba(0, 0, 0, 0.35)',
                padding: '12px 16px',
                borderRadius: '8px',
                fontSize: '13px',
                color: '#fca5a5',
                textAlign: 'left',
                marginBottom: '24px',
                wordBreak: 'break-word',
                fontFamily: 'monospace'
              }}>
                {this.state.error.message}
              </div>
            )}
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <button
                onClick={this.handleReset}
                style={{
                  background: '#22c55e',
                  color: '#061c14',
                  fontWeight: '700',
                  border: 'none',
                  padding: '12px 24px',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                🔄 Reset Session & Reload
              </button>
              <button
                onClick={() => window.location.reload()}
                style={{
                  background: 'transparent',
                  color: '#ffffff',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  padding: '12px 20px',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                Refresh Browser
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

// Global script error safety net to prevent white screen
window.addEventListener('error', (event) => {
  console.error('AgriSense Global Window Error:', event.error || event.message);
  const root = document.getElementById('root');
  if (root && root.innerHTML.trim() === '') {
    root.innerHTML = `
      <div style="min-height:100vh;display:flex;align-items:center;justify-content:center;background:#0b2d21;color:#fff;font-family:sans-serif;padding:24px;text-align:center;">
        <div style="max-width:500px;background:rgba(255,255,255,0.1);padding:32px;border-radius:16px;">
          <div style="font-size:40px;margin-bottom:12px;">🌿</div>
          <h2 style="margin-bottom:12px;">AgriSense AI Initializing</h2>
          <p style="color:#d1fae5;margin-bottom:20px;">Recovering application assets. Click below to refresh your session.</p>
          <button onclick="localStorage.clear();window.location.reload();" style="background:#22c55e;color:#061c14;border:none;padding:12px 24px;border-radius:8px;font-weight:bold;cursor:pointer;">
            Clear Cache & Launch
          </button>
        </div>
      </div>
    `;
  }
});

const rootElement = document.getElementById('root');
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </React.StrictMode>,
  );
}
