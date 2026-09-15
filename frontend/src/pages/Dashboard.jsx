import { useState, useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import { useTranslation } from '../i18n';
import { analysisAPI } from '../services/api';
import ImageUpload from '../components/ImageUpload';
import AnalysisResult from '../components/AnalysisResult';

export default function Dashboard() {
  const { language, user } = useAuthStore();
  const t = useTranslation(language);

  const [stats, setStats] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeView, setActiveView] = useState('clinic'); // 'clinic', 'analytics', 'history'

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const { data } = await analysisAPI.getStats();
      setStats(data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || t.errorOccurred);
    } finally {
      setLoading(false);
    }
  };

  const handleAnalysisComplete = (result) => {
    setAnalysis(result);
    fetchStats();
    // Smooth scroll down to results
    setTimeout(() => {
      window.scrollTo({ top: 400, behavior: 'smooth' });
    }, 150);
  };

  const handleSelectPastScan = (item) => {
    setAnalysis({
      ...item,
      imagePreview: item.imagePreview || null,
      fieldName: item.fieldName || 'Monitored Plot'
    });
    setActiveView('clinic');
    setTimeout(() => {
      window.scrollTo({ top: 400, behavior: 'smooth' });
    }, 150);
  };

  if (loading && !stats) {
    return (
      <main className="dashboard-loading-view">
        <div className="loading-spinner-box">
          <div className="loading" />
          <p>{t.analyzing}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="dashboard-main">
      {/* Welcome Banner */}
      <section className="dashboard-welcome-banner">
        <div className="welcome-text">
          <span className="welcome-kicker">SMART PRECISION AGRICULTURE</span>
          <h1>
            {language === 'kn' ? 'ಸ್ವಾಗತ' : 'Welcome back'}, {user?.name || 'Farmer'}! 👋
          </h1>
          <p>
            {user?.farmName ? `📍 ${user.farmName} · ` : ''}
            AI-driven crop diagnosis, precision prescriptions & direct online materials marketplace.
          </p>
        </div>

        <div className="welcome-quick-actions">
          <button
            className={`view-pill-btn ${activeView === 'clinic' ? 'active' : ''}`}
            onClick={() => setActiveView('clinic')}
          >
            🌿 {t.plantClinic}
          </button>
          <button
            className={`view-pill-btn ${activeView === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveView('analytics')}
          >
            📊 {t.dashboard_title}
          </button>
          <button
            className={`view-pill-btn ${activeView === 'history' ? 'active' : ''}`}
            onClick={() => setActiveView('history')}
          >
            🕒 {t.recentAnalyses} ({stats?.totalAnalyses || 0})
          </button>
        </div>
      </section>

      {error && <div className="error-message-banner">⚠️ {error}</div>}

      {/* Metrics Row */}
      <section className="dashboard-stats-grid">
        <div className="stat-card">
          <div className="stat-icon-badge blue">📊</div>
          <div className="stat-info">
            <span className="stat-label">{t.totalAnalyses}</span>
            <div className="stat-number">{stats?.totalAnalyses || 0}</div>
            <span className="stat-subtext">Leaf specimens checked</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-badge green">🌱</div>
          <div className="stat-info">
            <span className="stat-label">{t.healthyPlants}</span>
            <div className="stat-number">{stats?.healthyPlants || 0}</div>
            <span className="stat-subtext">Thriving crop plots</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-badge amber">⚠️</div>
          <div className="stat-info">
            <span className="stat-label">{t.diseasedPlants}</span>
            <div className="stat-number">{stats?.diseasedPlants || 0}</div>
            <span className="stat-subtext">Pathogen actions active</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-badge emerald">🛒</div>
          <div className="stat-info">
            <span className="stat-label">AgriStore Products</span>
            <div className="stat-number">14+</div>
            <span className="stat-subtext">Direct purchase links</span>
          </div>
        </div>
      </section>

      {/* Main View Switching */}
      {activeView === 'clinic' && (
        <>
          {/* Image Upload Component */}
          <ImageUpload onAnalysisComplete={handleAnalysisComplete} />

          {/* Analysis Result Component */}
          {analysis && <AnalysisResult analysis={analysis} />}
        </>
      )}

      {activeView === 'analytics' && (
        <section className="analytics-summary-card">
          <div className="section-header-compact">
            <span className="section-kicker">CROP HEALTH INSIGHTS</span>
            <h2>Farm Health & Disease Distribution</h2>
            <p>Summary of monitored fields and pathogen detection trends.</p>
          </div>

          <div className="analytics-charts-grid">
            <div className="chart-box">
              <h4>Crop Health Ratio</h4>
              <div className="ratio-bar-container">
                <div
                  className="ratio-bar healthy"
                  style={{
                    width: `${
                      stats?.totalAnalyses
                        ? Math.round((stats.healthyPlants / stats.totalAnalyses) * 100)
                        : 50
                    }%`
                  }}
                  title="Healthy Crops"
                />
                <div
                  className="ratio-bar diseased"
                  style={{
                    width: `${
                      stats?.totalAnalyses
                        ? Math.round((stats.diseasedPlants / stats.totalAnalyses) * 100)
                        : 50
                    }%`
                  }}
                  title="Pathogen Detected"
                />
              </div>
              <div className="ratio-legend">
                <span>🟢 Healthy ({stats?.healthyPlants || 0})</span>
                <span>🔴 Action Needed ({stats?.diseasedPlants || 0})</span>
              </div>
            </div>

            <div className="chart-box">
              <h4>Recommended Next Steps</h4>
              <ul className="insights-list">
                <li>🌾 Maintain morning drip irrigation for Solanaceous plots.</li>
                <li>🧪 Spray protective Mancozeb or Bio-agent before forecasted rains.</li>
                <li>🛒 Keep emergency knapsack sprayer and copper fungicide in stock.</li>
              </ul>
            </div>
          </div>
        </section>
      )}

      {activeView === 'history' && (
        <section className="past-history-section">
          <div className="section-header-compact">
            <span className="section-kicker">DIAGNOSTIC ARCHIVE</span>
            <h2>{t.recentAnalyses}</h2>
            <p>Review past crop diagnosis reports and treatment prescriptions.</p>
          </div>

          {stats?.recentAnalyses && stats.recentAnalyses.length > 0 ? (
            <div className="history-cards-grid">
              {stats.recentAnalyses.map((item) => (
                <div
                  key={item.id}
                  className="history-card"
                  onClick={() => handleSelectPastScan(item)}
                >
                  <div className="history-card-header">
                    <span
                      className={`history-disease-badge ${
                        item.disease === 'Healthy' ? 'healthy' : 'diseased'
                      }`}
                    >
                      {item.disease === 'Healthy' ? '🌱' : '⚠️'} {item.disease}
                    </span>
                    <span className="history-confidence">{item.confidence}% Match</span>
                  </div>

                  <div className="history-details">
                    <p><strong>Crop:</strong> {item.cropType}</p>
                    <p><strong>Field:</strong> {item.fieldName || 'Plot 1'}</p>
                    <p className="history-date">
                      📅 {new Date(item.timestamp || Date.now()).toLocaleDateString()}
                    </p>
                  </div>

                  <button className="btn btn-outline btn-sm btn-block">
                    View Care Plan & Materials →
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-history-box">
              <div className="empty-icon">🌱</div>
              <p>{t.noAnalyses}</p>
              <button
                className="btn btn-primary"
                onClick={() => setActiveView('clinic')}
              >
                {t.quickDiagnoseCTA}
              </button>
            </div>
          )}
        </section>
      )}
    </main>
  );
}
