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

  // If the image was rejected as a non-plant / non-crop object
  if (analysis.isValidCrop === false || analysis.errorType === 'NON_CROP_IMAGE') {
    return (
      <section className="analysis-result-wrapper invalid-specimen-view" aria-label="Non-Crop Rejection Notice">
        <div className="invalid-specimen-card">
          <div className="invalid-icon-badge">🚫</div>
          <span className="invalid-kicker">BOTANICAL VALIDATION REJECTION</span>
          <h2>{t.invalidCropTitle || 'Invalid Crop Image: Non-Agricultural Material Detected'}</h2>

          {analysis.imagePreview && (
            <div className="rejected-image-preview-container">
              <div className="rejected-thumb-box">
                <img src={analysis.imagePreview} alt="Rejected submission" className="rejected-thumb-img" />
                <span className="rejected-thumb-badge">❌ Ineligible Upload</span>
              </div>
              <div className="rejected-thumb-info">
                <h4>Why was this image rejected?</h4>
                <p>
                  This uploaded image was verified by our optical botanical validator and identified as{' '}
                  <span className="highlight-object-type">
                    {analysis.detectedCategory || 'a non-crop object or document'}
                  </span>
                  .
                </p>
                <div className="zero-false-diagnosis-pill">
                  🛡️ <strong>Zero False Diagnosis Guarantee:</strong> AgriSense AI strictly refuses to assign crop diseases (such as Powdery Mildew, Blights, or Canker) to humans, screens, documents, or everyday objects.
                </div>
              </div>
            </div>
          )}

          <p className="invalid-desc">
            {analysis.message || t.invalidImageExplanation ||
              'Our botanical specimen analyzer determined that this image does not contain vegetable or fruit plant tissue. Photos of everyday things, materials, machinery, documents, furniture, or animals cannot be diagnosed for crop disease.'}
          </p>

          <div className="invalid-details-box">
            <div className="detail-item">
              <span className="detail-label">Detected Category:</span>
              <span className="detail-val warning">{analysis.detectedCategory || 'Inanimate Object / Non-Plant Material'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Validation Status:</span>
              <span className="detail-val rejected">❌ REJECTED (Zero Disease Assigned)</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Diagnosis Rule:</span>
              <span className="detail-val">Exclusively Vegetable & Fruit Crops</span>
            </div>
          </div>

          <div className="guidelines-two-col">
            <div className="guideline-card valid">
              <h4>✅ Supported Agricultural Specimens:</h4>
              <ul>
                <li>🥦 <strong>Vegetable Crops:</strong> Tomato, Chili, Potato, Onion, Brinjal, Cabbage, Gourds, Okra, Beans</li>
                <li>🥭 <strong>Fruit Orchards:</strong> Mango, Citrus / Lemon, Grape, Pomegranate, Papaya, Apple</li>
                <li>🌿 <strong>Plant Organs:</strong> Fresh leaves, diseased foliage, pods, stems, fruit lesions</li>
              </ul>
            </div>

            <div className="guideline-card invalid">
              <h4>❌ Ineligible Uploads (Auto-Rejected):</h4>
              <ul>
                <li>🚗 Vehicles, machinery, tools, electronics, computers</li>
                <li>🛋️ Furniture, indoor rooms, blank walls, floors, tables</li>
                <li>📄 Paper documents, books, receipts, screenshots</li>
                <li>👤 Human selfies, clothes, pets, household plastic</li>
              </ul>
            </div>
          </div>

          <div className="invalid-action-buttons">
            <button
              type="button"
              className="btn btn-primary btn-large"
              onClick={() => window.scrollTo({ top: 300, behavior: 'smooth' })}
            >
              📷 Upload a Genuine Crop Leaf or Fruit Photo
            </button>
          </div>
        </div>
      </section>
    );
  }

  // Check if multiple diseases were detected
  const isMulti = !!(analysis.isMultiDisease && analysis.diseases && analysis.diseases.length > 1);

  // Active view: 'combined' | 0 | 1 | ... | 'all'
  const [activeView, setActiveView] = useState(isMulti ? 'combined' : 0);
  const [activeTab, setActiveTab] = useState('chemical');
  const [bundleAdded, setBundleAdded] = useState(false);
  const [addedItemToast, setAddedItemToast] = useState('');

  // Extract products and bundle
  const products = getProductsByDisease(
    isMulti ? analysis.diseases.map((d) => d.name) : analysis.disease
  );
  const bundle = getTreatmentBundleByDisease(analysis.disease);

  // Extract localized content or fallback
  const getLocalized = (obj) => {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[language] || obj.en || '';
  };

  // Resolve current active disease data
  const currentDiseaseData =
    isMulti && typeof activeView === 'number' && analysis.diseases?.[activeView]
      ? analysis.diseases[activeView]
      : analysis;

  const organicRemedy =
    getLocalized(currentDiseaseData.organicRemedy) || getLocalized(currentDiseaseData.treatment);
  const chemicalRemedy =
    getLocalized(currentDiseaseData.chemicalRemedy) || getLocalized(currentDiseaseData.treatment);
  const irrigationGuide = getLocalized(currentDiseaseData.irrigation);
  const preventionGuide =
    getLocalized(currentDiseaseData.prevention) || 'Rotate crops and scout every 3 days.';
  const symptomsDesc = getLocalized(currentDiseaseData.symptoms);
  const particularSolutionSummary = getLocalized(currentDiseaseData.particularSolution);

  const severityConfig = {
    high: {
      label: t.urgentActionBadge || 'Immediate Treatment Required',
      class: 'sev-high',
      icon: '🚨',
      bg: '#fee2e2',
      color: '#991b1b'
    },
    medium: {
      label: t.mediumActionBadge || 'Action Recommended',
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

  const sev = severityConfig[currentDiseaseData.severity] || severityConfig.high;

  const handleAddBundle = () => {
    addBundleToCart(bundle);
    setBundleAdded(true);
    setAddedItemToast(`Added Complete ${bundle.name} to Cart!`);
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
              Generated for your <strong>{analysis.cropType?.toUpperCase() || 'CROP'}</strong>
              {analysis.fieldName ? ` located at ${analysis.fieldName}` : ''}.
            </p>
          </div>
          <div className="severity-badge-pill" style={{ backgroundColor: sev.bg, color: sev.color }}>
            <span>{sev.icon}</span>
            <span>{sev.label}</span>
          </div>
        </div>

        {/* =========================================================================
            CASE 1: SINGLE DISEASE IDENTIFIED -> 1 SOLUTION (NO CLUTTER)
            ========================================================================= */}
        {!isMulti && (
          <div className="single-disease-notice-banner">
            <span className="check-circle">✓</span>
            <div>
              <h4>{t.singleDiseaseNotice}</h4>
              <p>Direct targeted treatment plan calibrated specifically for this crop.</p>
            </div>
          </div>
        )}

        {/* =========================================================================
            CASE 2: MULTIPLE DISEASES IDENTIFIED -> INDIVIDUAL SOLUTIONS FOR EACH
            ========================================================================= */}
        {isMulti && (
          <div className="multi-disease-alert-banner">
            <div className="alert-badge-top">
              <span className="flash-icon">⚡</span>
              <div>
                <h3>{t.multiDiseaseAlert} ({analysis.diseases.length} Pathogens Identified)</h3>
                <p className="alert-subtitle">{t.multiDiseaseSubtitle}</p>
              </div>
            </div>

            {/* Pathogens Numbered Cards */}
            <div className="multi-pathogens-grid">
              {analysis.diseases.map((d, index) => (
                <div
                  key={d.name}
                  className={`pathogen-chip-card ${activeView === index ? 'selected' : ''}`}
                  onClick={() => setActiveView(index)}
                  title={`View particular solution for Disease #${d.diseaseNumber || index + 1}`}
                >
                  <div className="pathogen-chip-header">
                    <span className="badge-index">Disease #{d.diseaseNumber || index + 1} of {analysis.diseases.length}</span>
                    <span className="chip-confidence">{d.confidence}% match</span>
                  </div>
                  <h4>{d.name}</h4>
                  <p className="pathogen-sci-name"><em>{d.scientificName}</em></p>
                  <span className={`chip-sev ${d.severity}`}>Severity: {d.severity.toUpperCase()}</span>
                  <div className="click-to-view-particular">
                    Particular Solution #{d.diseaseNumber || index + 1} →
                  </div>
                </div>
              ))}
            </div>

            {/* Advisory Mode Selector */}
            <div className="advisory-mode-selector">
              <button
                className={`mode-btn ${activeView === 'combined' ? 'active' : ''}`}
                onClick={() => setActiveView('combined')}
              >
                {t.advisoryModeCombined}
              </button>
              {analysis.diseases.map((d, index) => {
                const shortName = d.name.replace(new RegExp('^(' + (analysis.cropType || '') + ')\\s*', 'i'), '').trim();
                return (
                  <button
                    key={d.name}
                    className={`mode-btn ${activeView === index ? 'active' : ''}`}
                    onClick={() => setActiveView(index)}
                  >
                    🎯 Solution for Disease #{d.diseaseNumber || index + 1}: {shortName || d.name}
                  </button>
                );
              })}
              <button
                className={`mode-btn ${activeView === 'all' ? 'active' : ''}`}
                onClick={() => setActiveView('all')}
              >
                {t.viewAllStacked}
              </button>
            </div>
          </div>
        )}

        {/* Diagnosis Spotlight Grid (shown when not viewing 'all' stacked) */}
        {activeView !== 'all' && (
          <div className="diagnosis-spotlight-grid">
            {analysis.imagePreview && (
              <div className="diagnosis-photo-frame">
                <img src={analysis.imagePreview} alt="Analyzed leaf specimen" />
                <div className="photo-scan-tag">✓ Leaf Specimen Analyzed</div>
              </div>
            )}

            <div className="diagnosis-details-content">
              <span className="eyebrow-text">
                {isMulti && typeof activeView === 'number'
                  ? `DISEASE #${activeView + 1} OF ${analysis.diseases.length}`
                  : isMulti && activeView === 'combined'
                  ? `CO-INFECTION: ${analysis.diseases.length} PATHOGENS IDENTIFIED`
                  : t.likelyDiagnosis}
              </span>
              <h3 className="disease-title-main">
                {isMulti && activeView === 'combined'
                  ? analysis.primaryDiagnosis || analysis.disease
                  : currentDiseaseData.name || currentDiseaseData.disease}
              </h3>

              {currentDiseaseData.scientificName && (
                <p className="scientific-name">
                  <em>{currentDiseaseData.scientificName}</em> ·{' '}
                  <span className="cat-tag">{currentDiseaseData.category || 'Pathogen'}</span>
                </p>
              )}

              {symptomsDesc && (
                <div className="symptoms-quickbox">
                  <strong>{t.symptomsTitle}:</strong> {symptomsDesc}
                </div>
              )}

              {/* Particular Solution Highlight Box */}
              {isMulti && typeof activeView === 'number' && particularSolutionSummary && (
                <div className="particular-solution-quickbox">
                  <span className="quick-pill">
                    🎯 Particular Solution for Disease #{activeView + 1}: {currentDiseaseData.name}
                  </span>
                  <p>{particularSolutionSummary}</p>
                </div>
              )}

              {!isMulti && particularSolutionSummary && (
                <div className="particular-solution-quickbox">
                  <span className="quick-pill">🎯 Dedicated Single Solution</span>
                  <p>{particularSolutionSummary}</p>
                </div>
              )}

              {isMulti && activeView === 'combined' && (
                <div className="particular-solution-quickbox combined-quickbox">
                  <span className="quick-pill">🛡️ Co-Infection Protocol ({analysis.diseases.length} Pathogens)</span>
                  <p>
                    {language === 'kn'
                      ? `ಈ ಬೆಳೆಯಲ್ಲಿ ${analysis.diseases.length} ರೋಗಗಳು ಪತ್ತೆಯಾಗಿವೆ. ಪ್ರತಿಯೊಂದು ರೋಗಕ್ಕೂ ಪ್ರತ್ಯೇಕ ನಿರ್ದಿಷ್ಟ ಪರಿಹಾರವನ್ನು ವೀಕ್ಷಿಸಲು ಮೇಲಿನ 'Solution for Disease #1', '#2', '#3' ಅಥವಾ 'ಎಲ್ಲಾ ಪರಿಹಾರಗಳು' ಬಟನ್ ಕ್ಲಿಕ್ ಮಾಡಿ.`
                      : language === 'hi'
                      ? `इस फसल में ${analysis.diseases.length} रोग पहचाने गए हैं। प्रत्येक रोग के लिए उसका अलग विशिष्ट समाधान देखने हेतु ऊपर 'Solution for Disease #1', '#2', '#3' या 'सभी समाधान' पर क्लिक करें।`
                      : `Co-infection of ${analysis.diseases.length} distinct pathogens identified on this crop. Click 'Solution for Disease #1', '#2', '#3', or 'View All Stacked' above to inspect the particular individual prescription for each.`}
                  </p>
                </div>
              )}

              <div className="confidence-score-row">
                <div className="confidence-dial">
                  <span className="confidence-pct">
                    {currentDiseaseData.confidence || analysis.confidence}%
                  </span>
                </div>
                <div className="confidence-label-box">
                  <strong>{t.confidenceRate}</strong>
                  <span>Calculated via neural disease matching matrix</span>
                </div>
              </div>

              <div className="meta-pills-row">
                <span className="meta-pill">🌱 Crop: {analysis.cropType}</span>
                <span className="meta-pill">
                  📅{' '}
                  {new Date(analysis.timestamp || Date.now()).toLocaleDateString(undefined, {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </span>
                <span className="meta-pill">📍 {analysis.fieldName || 'Main Field'}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* =========================================================================
          IF MULTI-DISEASE & COMBINED VIEW: SHOW TANK-MIX SAFETY & SCHEDULE
          ========================================================================= */}
      {isMulti && activeView === 'combined' && analysis.combinedAdvisory && (
        <div className="tank-mix-safety-box">
          <div className="tank-mix-header">
            <span className="warning-icon">🧪</span>
            <div>
              <h4>{t.tankMixSafetyTitle}</h4>
              <p>{getLocalized(analysis.combinedAdvisory.title)}</p>
            </div>
          </div>

          <div className="tank-mix-rules-grid">
            <div className="rule-card compatibility">
              <h5>✓ Spray Tank Compatibility</h5>
              <p>{getLocalized(analysis.combinedAdvisory.tankMixSafety)}</p>
            </div>

            <div className="rule-card schedule">
              <h5>📅 Integrated Application Schedule</h5>
              <div className="schedule-steps-list">
                {getLocalized(analysis.combinedAdvisory.schedule)
                  .split('\n')
                  .map((step, idx) => (
                    <div key={idx} className="schedule-step-item">
                      <span className="step-num">{idx + 1}</span>
                      <p>{step}</p>
                    </div>
                  ))}
              </div>
            </div>

            <div className="rule-card cultural">
              <h5>🌿 Canopy & Cultural Airflow Control</h5>
              <p>{getLocalized(analysis.combinedAdvisory.cultural)}</p>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          IF MULTI-DISEASE & "ALL" STACKED VIEW: SHOW PARTICULAR SOLUTIONS FOR EACH
          ========================================================================= */}
      {isMulti && activeView === 'all' && (
        <div className="stacked-particular-solutions-wrapper">
          <div className="stacked-header">
            <h3>Particular Solutions for Each Identified Disease</h3>
            <p>Direct step-by-step prescription for each disease number on your {analysis.cropType}.</p>
          </div>

          {analysis.diseases.map((d, index) => (
            <div key={d.name} className="stacked-disease-card">
              <div className="stacked-card-top">
                <span className="stacked-disease-badge">Disease #{d.diseaseNumber || index + 1} of {analysis.diseases.length}</span>
                <h4>{d.name}</h4>
                <p className="stacked-sci-name"><em>{d.scientificName}</em></p>
              </div>

              {d.symptoms && (
                <div className="stacked-symptoms">
                  <strong>Observed Symptoms:</strong> {getLocalized(d.symptoms)}
                </div>
              )}

              {d.particularSolution && (
                <div className="stacked-particular-prescription">
                  <strong>🎯 Particular Solution #{d.diseaseNumber || index + 1}:</strong>
                  <p>{getLocalized(d.particularSolution)}</p>
                </div>
              )}

              <div className="stacked-solutions-grid">
                <div className="stacked-col chemical">
                  <h5>🧪 Chemical Treatment & Exact Dosage</h5>
                  {getLocalized(d.chemicalRemedy).split('\n').map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>

                <div className="stacked-col organic">
                  <h5>🌿 Organic Remedy & Bio-Control</h5>
                  {getLocalized(d.organicRemedy).split('\n').map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>

                <div className="stacked-col irrigation">
                  <h5>💧 Irrigation & Care</h5>
                  <p>{getLocalized(d.irrigation)}</p>
                </div>

                <div className="stacked-col prevention">
                  <h5>🛡️ Prevention</h5>
                  <p>{getLocalized(d.prevention)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* =========================================================================
          MULTI-TIER CARE TABS (ACTIVE FOR SINGLE DISEASE OR INDIVIDUAL VIEW)
          ========================================================================= */}
      {activeView !== 'all' && (
        <div className="care-solutions-card">
          <div className="solutions-tab-nav">
            <button
              className={`solution-tab-btn ${activeTab === 'chemical' ? 'active' : ''}`}
              onClick={() => setActiveTab('chemical')}
            >
              {t.solutionTabs.chemical}
            </button>
            <button
              className={`solution-tab-btn ${activeTab === 'organic' ? 'active' : ''}`}
              onClick={() => setActiveTab('organic')}
            >
              {t.solutionTabs.organic}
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
            {activeTab === 'chemical' && (
              <div className="tab-pane">
                <div className="pane-header">
                  <span className="pane-icon">🧪</span>
                  <div>
                    <h4>
                      {isMulti && typeof activeView === 'number'
                        ? `Disease #${activeView + 1} Chemical Treatment & Dilution Dosage`
                        : isMulti && activeView === 'combined'
                        ? 'Combined Chemical Protocol & Exact Tank Dosages'
                        : '1 Dedicated Chemical Treatment & Exact Dilution Dosage'}
                    </h4>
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

            {activeTab === 'organic' && (
              <div className="tab-pane">
                <div className="pane-header">
                  <span className="pane-icon">🌿</span>
                  <div>
                    <h4>
                      {isMulti && typeof activeView === 'number'
                        ? `Disease #${activeView + 1} Organic & Bio-Control Remedy`
                        : isMulti && activeView === 'combined'
                        ? 'Combined Organic & Biological Management'
                        : '1 Dedicated Organic Solution & Biological Management'}
                    </h4>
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
      )}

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
            <div className="bundle-badge">
              {isMulti
                ? (analysis.diseases?.length >= 3
                    ? '⚡ Triple-Action Comprehensive Treatment Package'
                    : '⚡ Dual-Defense Treatment Package')
                : '⚡ 1 Dedicated Treatment Package'}
            </div>
            <div className="bundle-info">
              <h3>{bundle.name}</h3>
              <p>Includes {bundle.items.map((i) => i.name.split(' ')[0]).join(' + ')} + Recommended Sprayer & PPE.</p>
              <div className="bundle-pricing-row">
                <span className="bundle-deal-price">₹{bundle.bundlePrice}</span>
                <del className="bundle-orig-price">₹{bundle.originalPrice}</del>
                <span className="bundle-save-tag">Save ₹{bundle.savings} ({analysis.diseases?.length >= 3 ? '20%' : '15%'} Bundle Discount)</span>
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

                {product.diseaseMatch && (
                  <div className="product-disease-tags">
                    {product.diseaseMatch.slice(0, 3).map((d) => (
                      <span key={d} className="mini-tag">
                        {d}
                      </span>
                    ))}
                  </div>
                )}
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
