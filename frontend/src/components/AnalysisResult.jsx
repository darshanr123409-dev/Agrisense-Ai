import { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { useTranslation } from '../i18n';
import {
  getProductsByDisease,
  getTreatmentBundleByDisease,
  ecommerceStores
} from '../data/products';

export default function AnalysisResult({ analysis }) {
  const { language, addToCart, addBundleToCart } = useAuthStore();
  const t = useTranslation(language);

  const [activeTab, setActiveTab] = useState('organic');
  const [bundleAdded, setBundleAdded] = useState(false);
  const [addedItemToast, setAddedItemToast] = useState('');

  const products = getProductsByDisease(analysis.disease);
  const bundle = getTreatmentBundleByDisease(analysis.disease);

  // Extract localized content or fallback
  const getLocalized = (obj) => {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[language] || obj.en || '';
  };

  const organicRemedy = getLocalized(analysis.organicRemedy) || getLocalized(analysis.treatment);
  const chemicalRemedy = getLocalized(analysis.chemicalRemedy) || getLocalized(analysis.treatment);
  const irrigationGuide = getLocalized(analysis.irrigation);
  const preventionGuide = getLocalized(analysis.prevention) || 'Rotate crops and scout every 3 days.';
  const symptomsDesc = getLocalized(analysis.symptoms);

  const severityConfig = {
    high: {
      label: t.urgentActionBadge || 'Urgent: Act Soon',
      class: 'sev-high',
      icon: '🚨',
      bg: '#fee2e2',
      color: '#991b1b'
    },
    medium: {
      label: t.mediumActionBadge || 'Needs Attention',
      class: 'sev-med',
      icon: '⚠️',
      bg: '#fef3c7',
      color: '#92400e'
    },
    low: {
      label: t.lowActionBadge || 'Monitor & Spot Treat',
      class: 'sev-low',
      icon: '🔍',
      bg: '#dcfce7',
      color: '#166534'
    },
    none: {
      label: t.healthyActionBadge || 'Optimal Health',
      class: 'sev-none',
      icon: '✅',
      bg: '#e0f2fe',
      color: '#075985'
    }
  };

  const sev = severityConfig[analysis.severity] || severityConfig.medium;

  const handleAddBundle = () => {
    addBundleToCart(bundle);
    setBundleAdded(true);
    setAddedItemToast(`Added Complete ${analysis.disease} Kit to Cart!`);
    setTimeout(() => {
      setBundleAdded(false);
      setAddedItemToast('');
    }, 3000);
  };

  const handleAddItem = (product) => {
    addToCart(product, 1);
    setAddedItemToast(`Added ${product.name.slice(0, 25)}... to Cart!`);
    setTimeout(() => setAddedItemToast(''), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section className="results-container" aria-live="polite">
      {addedItemToast && <div className="toast-notification">{addedItemToast}</div>}

      {/* Top Heading */}
      <div className="results-hero-card">
        <div className="results-meta-top">
          <div>
            <span className="section-kicker">{t.analysisCompleteKicker}</span>
            <h2>{t.cropCarePlan}</h2>
            <p className="results-subtitle">
              Generated for your <strong>{analysis.cropType.toUpperCase()}</strong> crop
              {analysis.fieldName ? ` located at ${analysis.fieldName}` : ''}.
            </p>
          </div>
          <div className="severity-badge-pill" style={{ backgroundColor: sev.bg, color: sev.color }}>
            <span>{sev.icon}</span>
            <span>{sev.label}</span>
          </div>
        </div>

        {/* Diagnosis Main Spotlight Grid */}
        <div className="diagnosis-spotlight-grid">
          {analysis.imagePreview && (
            <div className="diagnosis-photo-frame">
              <img src={analysis.imagePreview} alt="Analyzed leaf specimen" />
              <div className="photo-scan-tag">✓ Specimen Analyzed</div>
            </div>
          )}

          <div className="diagnosis-details-content">
            <span className="eyebrow-text">{t.likelyDiagnosis}</span>
            <h3 className="disease-title-main">{analysis.disease}</h3>
            {analysis.scientificName && (
              <p className="scientific-name">
                <em>{analysis.scientificName}</em> · <span className="cat-tag">{analysis.category || 'Pathogen'}</span>
              </p>
            )}

            {symptomsDesc && (
              <div className="symptoms-quickbox">
                <strong>Symptoms:</strong> {symptomsDesc}
              </div>
            )}

            <div className="confidence-score-row">
              <div className="confidence-dial">
                <span className="confidence-pct">{analysis.confidence}%</span>
              </div>
              <div className="confidence-label-box">
                <strong>{t.confidenceRate}</strong>
                <span>Calculated via neural disease matching matrix</span>
              </div>
            </div>

            <div className="meta-pills-row">
              <span className="meta-pill">🌱 Crop: {analysis.cropType}</span>
              <span className="meta-pill">
                📅 {new Date(analysis.timestamp || Date.now()).toLocaleDateString(undefined, {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </span>
              <span className="meta-pill">📍 {analysis.fieldName || 'Field 1'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Multi-Tier Treatment Tabs */}
      <div className="care-solutions-card">
        <div className="solutions-tab-nav">
          <button
            className={`solution-tab-btn ${activeTab === 'organic' ? 'active' : ''}`}
            onClick={() => setActiveTab('organic')}
          >
            {t.solutionTabs.organic}
          </button>
          <button
            className={`solution-tab-btn ${activeTab === 'chemical' ? 'active' : ''}`}
            onClick={() => setActiveTab('chemical')}
          >
            {t.solutionTabs.chemical}
          </button>
          <button
            className={`solution-tab-btn ${activeTab === 'irrigation' ? 'active' : ''}`}
            onClick={() => setActiveTab('irrigation')}
          >
            {t.solutionTabs.irrigation}
          </button>
          <button
            className={`solution-tab-btn ${activeTab === 'prevention' ? 'active' : ''}`}
            onClick={() => setActiveTab('prevention')}
          >
            {t.solutionTabs.prevention}
          </button>
        </div>

        <div className="solution-content-panel">
          {activeTab === 'organic' && (
            <div className="tab-pane">
              <div className="pane-header">
                <span className="pane-icon">🌿</span>
                <div>
                  <h4>Organic & Biological Management</h4>
                  <p>Eco-friendly botanical sprays, bio-fungicides, and natural culture remedies with zero toxic chemical residues.</p>
                </div>
              </div>
              <div className="solution-instruction-box">
                {organicRemedy.split('\n').map((step, idx) => (
                  <p key={idx} className="step-paragraph">
                    {step}
                  </p>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'chemical' && (
            <div className="tab-pane">
              <div className="pane-header">
                <span className="pane-icon">🧪</span>
                <div>
                  <h4>Targeted Chemical Treatment & Dosages</h4>
                  <p>Certified active ingredients, exact dilution rates per liter of water, spray timing, and safety intervals.</p>
                </div>
              </div>
              <div className="solution-instruction-box chemical-theme">
                {chemicalRemedy.split('\n').map((step, idx) => (
                  <p key={idx} className="step-paragraph">
                    {step}
                  </p>
                ))}
              </div>
              <div className="safety-warning-callout">
                ⚠️ <strong>Application Safety:</strong> Always use personal protective gear (respirator mask, goggles, and gloves). Do not spray during windy conditions or mid-day heat.
              </div>
            </div>
          )}

          {activeTab === 'irrigation' && (
            <div className="tab-pane">
              <div className="pane-header">
                <span className="pane-icon">💧</span>
                <div>
                  <h4>Irrigation, Drainage & Soil Care</h4>
                  <p>Soil moisture regulation, watering scheduling, and microclimate adjustment to halt pathogen spread.</p>
                </div>
              </div>
              <div className="solution-instruction-box">
                <p>{irrigationGuide}</p>
              </div>
            </div>
          )}

          {activeTab === 'prevention' && (
            <div className="tab-pane">
              <div className="pane-header">
                <span className="pane-icon">🛡️</span>
                <div>
                  <h4>Long-Term Prevention & Farm Sanitation</h4>
                  <p>Crop rotation protocols, resistant seed selection, and proactive hygiene practices.</p>
                </div>
              </div>
              <div className="solution-instruction-box">
                <p>{preventionGuide}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Online E-Commerce & Materials Availability Section */}
      <section className="treatment-materials-section">
        <div className="materials-header-flex">
          <div>
            <span className="section-kicker">{t.materialsSectionKicker}</span>
            <h2>{t.materialsHeading}</h2>
            <p>{t.materialsSubtitle}</p>
          </div>
          <span className="materials-count-pill">{products.length} Materials Available</span>
        </div>

        {/* 1-Click Treatment Kit Bundle Banner */}
        {bundle && analysis.disease !== 'Healthy' && (
          <div className="treatment-bundle-banner">
            <div className="bundle-badge">⚡ Complete Treatment Package</div>
            <div className="bundle-info">
              <h3>{bundle.name}</h3>
              <p>Includes {bundle.items.map((i) => i.name.split(' ')[0]).join(' + ')} + Recommended Sprayer.</p>
              <div className="bundle-pricing-row">
                <span className="bundle-deal-price">₹{bundle.bundlePrice}</span>
                <del className="bundle-orig-price">₹{bundle.originalPrice}</del>
                <span className="bundle-save-tag">Save ₹{bundle.savings} (15% Bundle Discount)</span>
              </div>
            </div>
            <div className="bundle-action">
              <button
                className="btn btn-bundle"
                onClick={handleAddBundle}
                disabled={bundleAdded}
              >
                {bundleAdded ? '✓ Added to Cart!' : `🛒 Buy Complete Kit (₹${bundle.bundlePrice})`}
              </button>
            </div>
          </div>
        )}

        {/* Matched Individual Products Grid */}
        <div className="materials-product-grid">
          {products.map((product) => (
            <article className="matched-material-card" key={product.id}>
              {product.badge && <span className="material-badge-tag">{product.badge}</span>}

              <div className="material-card-top">
                <span className="material-icon">{product.image}</span>
                <span className={`material-stock ${product.inStock ? 'in' : 'out'}`}>
                  {product.inStock ? '✓ In Stock' : 'Check Stock'}
                </span>
              </div>

              <div className="material-card-body">
                <p className="material-vendor">Via {product.store}</p>
                <h4 className="material-title">{product.name}</h4>
                <p className="material-pack-size">📦 {product.packSize}</p>

                <div className="material-rating">
                  ★ {product.rating} <span className="reviews">({product.reviews})</span>
                </div>

                <div className="material-dosage-note">
                  <strong>Dosage:</strong> {product.dosage}
                </div>
              </div>

              <div className="material-card-bottom">
                <div className="material-price-col">
                  <strong>₹{product.price}</strong>
                  {product.originalPrice && <del>₹{product.originalPrice}</del>}
                  <span className="delivery-time">🚚 {product.deliveryDays}</span>
                </div>

                <div className="material-btn-row">
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => handleAddItem(product)}
                    title="Add item to your farm cart"
                  >
                    🛒 Add to Cart
                  </button>
                  <a
                    className="btn btn-outline btn-sm"
                    href={product.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Buy on ${product.store}`}
                  >
                    ↗ Buy Online
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* E-Commerce Stores Strip */}
        <div className="ecommerce-stores-strip">
          <div className="strip-heading">
            <span className="store-cart-icon">🛒</span>
            <div>
              <h4>{t.trustedStoresTitle}</h4>
              <p>{t.trustedStoresSubtitle}</p>
            </div>
          </div>

          <div className="stores-buttons-grid">
            {ecommerceStores.map((store) => (
              <a
                key={store.name}
                href={store.url}
                target="_blank"
                rel="noopener noreferrer"
                className="store-link-pill"
                title={`Open ${store.name}`}
              >
                <span className="store-pill-logo">{store.logo}</span>
                <div className="store-pill-text">
                  <strong>{store.name}</strong>
                  <small>{store.badge}</small>
                </div>
                <span className="arrow-small">↗</span>
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Utility Bar */}
        <div className="results-utility-bar">
          <button className="btn btn-secondary" onClick={handlePrint}>
            🖨️ {t.printReport}
          </button>
          <button
            className="btn btn-primary"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            📸 Scan Another Crop Specimen
          </button>
        </div>
      </section>
    </section>
  );
}
