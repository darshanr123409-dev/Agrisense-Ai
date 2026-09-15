import { useRef, useState, useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import { useTranslation } from '../i18n';
import { analysisAPI } from '../services/api';

// High-quality illustrative SVG base64 samples for 1-click test
const sampleCrops = [
  {
    id: 'sample-tomato-early-blight',
    name: 'Tomato Early Blight',
    tag: 'Early Blight',
    crop: 'tomato',
    badge: '🍅 Solanaceae',
    color: '#e76f51',
    description: 'Target-like brown spots with yellow halo on older foliage.',
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%232b4a3f"/><path d="M70 240 Q130 50 340 70 Q300 240 70 240 Z" fill="%23437a54"/><path d="M80 230 Q190 140 330 80" stroke="%232a5237" stroke-width="5" fill="none"/><path d="M160 170 Q140 120 180 90" stroke="%232a5237" stroke-width="3" fill="none"/><circle cx="170" cy="140" r="32" fill="%23683a20"/><circle cx="170" cy="140" r="22" fill="%234a2814"/><circle cx="170" cy="140" r="12" fill="%232e180a"/><circle cx="170" cy="140" r="40" stroke="%23d4a342" stroke-width="5" fill="none" opacity="0.8"/><circle cx="250" cy="110" r="22" fill="%235a3219"/><circle cx="250" cy="110" r="14" fill="%233e210e"/><circle cx="250" cy="110" r="28" stroke="%23d4a342" stroke-width="4" fill="none" opacity="0.8"/><circle cx="120" cy="190" r="18" fill="%235a3219"/><circle cx="120" cy="190" r="10" fill="%233e210e"/><text x="20" y="35" fill="%23d9f99d" font-family="sans-serif" font-weight="bold" font-size="16">TOMATO LEAF (Early Blight)</text></svg>`
  },
  {
    id: 'sample-potato-late-blight',
    name: 'Potato Late Blight',
    tag: 'Late Blight',
    crop: 'potato',
    badge: '🥔 Tuber Crop',
    color: '#8338ec',
    description: 'Dark water-soaked lesions with white mold edges.',
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%231e332a"/><path d="M60 250 Q110 40 350 80 Q280 260 60 250 Z" fill="%233a6b47"/><path d="M70 240 Q180 150 340 90" stroke="%2324472d" stroke-width="5" fill="none"/><path d="M130 190 Q220 180 280 230" fill="%232c1810" opacity="0.9"/><path d="M220 100 Q320 120 310 180" fill="%231a0e09" opacity="0.85"/><circle cx="180" cy="180" r="12" fill="%23e2ece9" opacity="0.75"/><circle cx="270" cy="140" r="15" fill="%23e2ece9" opacity="0.75"/><text x="20" y="35" fill="%23d9f99d" font-family="sans-serif" font-weight="bold" font-size="16">POTATO LEAF (Late Blight)</text></svg>`
  },
  {
    id: 'sample-powdery-mildew',
    name: 'Powdery Mildew',
    tag: 'Powdery Mildew',
    crop: 'tomato',
    badge: '🌿 Cucurbit / Veg',
    color: '#e9c46a',
    description: 'White talcum-powder-like fungal patches on leaf surface.',
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%2322382c"/><path d="M50 250 Q140 30 350 90 Q310 270 50 250 Z" fill="%2341774f"/><path d="M60 240 Q190 140 340 100" stroke="%232d5637" stroke-width="4" fill="none"/><circle cx="140" cy="160" r="30" fill="%23ffffff" opacity="0.65"/><circle cx="210" cy="120" r="42" fill="%23ffffff" opacity="0.7"/><circle cx="280" cy="160" r="28" fill="%23ffffff" opacity="0.6"/><circle cx="180" cy="200" r="25" fill="%23ffffff" opacity="0.55"/><text x="20" y="35" fill="%23d9f99d" font-family="sans-serif" font-weight="bold" font-size="16">FOLIAR POWDERY MILDEW</text></svg>`
  },
  {
    id: 'sample-rice-blast',
    name: 'Rice Leaf Blast',
    tag: 'Rice Blast',
    crop: 'rice',
    badge: '🌾 Cereal / Paddy',
    color: '#2a9d8f',
    description: 'Spindle-shaped elliptical lesions with pointed grey centers.',
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%231a382c"/><path d="M40 280 L360 20 L370 40 L60 290 Z" fill="%23588b48"/><path d="M120 205 Q160 175 200 155 Q160 170 120 205 Z" fill="%23c2b69d" stroke="%23703816" stroke-width="3"/><path d="M220 135 Q260 105 290 85 Q260 100 220 135 Z" fill="%23c2b69d" stroke="%23703816" stroke-width="3"/><text x="20" y="35" fill="%23d9f99d" font-family="sans-serif" font-weight="bold" font-size="16">PADDY RICE (Leaf Blast)</text></svg>`
  },
  {
    id: 'sample-corn-rust',
    name: 'Corn Rust Pustules',
    tag: 'Corn Rust',
    crop: 'corn',
    badge: '🌽 Maize Crop',
    color: '#f4a261',
    description: 'Cinnamon-brown raised spore pustules on maize leaf blades.',
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%231d362a"/><path d="M30 270 Q160 180 370 40 L380 70 Q170 210 50 290 Z" fill="%23689a42"/><circle cx="150" cy="200" r="7" fill="%23b84a14"/><circle cx="170" cy="185" r="8" fill="%23b84a14"/><circle cx="190" cy="170" r="9" fill="%23b84a14"/><circle cx="215" cy="150" r="8" fill="%23b84a14"/><circle cx="240" cy="130" r="7" fill="%23b84a14"/><circle cx="270" cy="110" r="8" fill="%23b84a14"/><text x="20" y="35" fill="%23d9f99d" font-family="sans-serif" font-weight="bold" font-size="16">MAIZE LEAF (Corn Rust)</text></svg>`
  },
  {
    id: 'sample-healthy-crop',
    name: 'Vibrant Healthy Leaf',
    tag: 'Healthy',
    crop: 'wheat',
    badge: '🌱 Optimal Health',
    color: '#22c55e',
    description: 'Deep green foliage with zero pathogen lesions or stress marks.',
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%23142e22"/><path d="M50 260 Q130 30 350 70 Q300 270 50 260 Z" fill="%2322c55e"/><path d="M60 250 Q180 140 340 80" stroke="%2315803d" stroke-width="5" fill="none"/><path d="M150 170 Q120 110 160 80" stroke="%2315803d" stroke-width="3" fill="none"/><path d="M220 130 Q200 80 250 55" stroke="%2315803d" stroke-width="3" fill="none"/><path d="M190 200 Q240 180 270 140" stroke="%2315803d" stroke-width="3" fill="none"/><text x="20" y="35" fill="%23d9f99d" font-family="sans-serif" font-weight="bold" font-size="16">100% HEALTHY CROP</text></svg>`
  }
];

export default function ImageUpload({ onAnalysisComplete }) {
  const { language } = useAuthStore();
  const t = useTranslation(language);
  const fileInputRef = useRef(null);

  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({ cropType: 'tomato', fieldName: '' });
  const [selectedSampleTag, setSelectedSampleTag] = useState('');
  const [scanStep, setScanStep] = useState(0);

  // Scanning animation steps
  const scanningSteps = [
    'Scanning leaf cellular structure...',
    'Matching against 50,000+ pathogen profiles...',
    'Formulating organic & chemical treatment solutions...',
    'Locating required materials on AgriStore & online...'
  ];

  useEffect(() => {
    let timer;
    if (loading) {
      setScanStep(0);
      timer = setInterval(() => {
        setScanStep((prev) => (prev < scanningSteps.length - 1 ? prev + 1 : prev));
      }, 350);
    }
    return () => clearInterval(timer);
  }, [loading]);

  const handleFile = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please choose a valid JPG, PNG, or WEBP image file.');
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setError('Please select an image smaller than 8 MB.');
      return;
    }
    setError('');
    setSelectedSampleTag('');
    const reader = new FileReader();
    reader.onload = (event) => {
      setPreview(event.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSampleClick = (sample) => {
    setError('');
    setPreview(sample.svg);
    setFormData({ cropType: sample.crop, fieldName: `${sample.name} Test Plot` });
    setSelectedSampleTag(sample.tag);
  };

  const handleAnalyze = async () => {
    if (!preview) {
      setError(t.selectImage);
      return;
    }
    setError('');
    setLoading(true);

    try {
      const { data } = await analysisAPI.analyze(
        preview,
        formData.cropType,
        formData.fieldName,
        selectedSampleTag
      );

      onAnalysisComplete({
        ...data.analysis,
        imagePreview: preview,
        fieldName: formData.fieldName || 'Main Field'
      });

      // Reset workspace for next scan
      setPreview(null);
      setSelectedSampleTag('');
      setFormData({ cropType: 'tomato', fieldName: '' });
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || t.uploadError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="upload-card-wrapper" aria-labelledby="upload-heading">
      <div className="upload-header-row">
        <div>
          <span className="section-kicker">{t.uploadSectionKicker}</span>
          <h2 id="upload-heading">{t.uploadHeading}</h2>
          <p className="section-intro">{t.uploadSubtitle}</p>
        </div>
      </div>

      {error && <div className="error-message-banner">⚠️ {error}</div>}

      {!preview ? (
        <>
          {/* Drag and Drop Zone */}
          <div
            className={`upload-drop-area ${dragging ? 'is-dragging' : ''}`}
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              handleFile(e.dataTransfer.files?.[0]);
            }}
            onClick={() => fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && fileInputRef.current?.click()}
          >
            <div className="drop-icon-bubble">📸</div>
            <h3>{t.dropPhotoHere}</h3>
            <p>
              {t.orBrowseDevice} <span className="highlight-browse">browse files</span>
            </p>
            <small className="file-hints">{t.photoFormatsNote}</small>
          </div>

          {/* 1-Click Quick Test Samples Gallery */}
          <div className="samples-section">
            <div className="samples-heading">
              <span className="sparkle-icon">✨</span>
              <h4>{t.quickSampleTitle}</h4>
            </div>

            <div className="samples-grid">
              {sampleCrops.map((sample) => (
                <div
                  key={sample.id}
                  className="sample-crop-card"
                  onClick={() => handleSampleClick(sample)}
                  title={`Test diagnosis for ${sample.name}`}
                >
                  <div className="sample-thumbnail">
                    <img src={sample.svg} alt={sample.name} />
                    <span className="sample-badge">{sample.badge}</span>
                  </div>
                  <div className="sample-card-info">
                    <h5>{sample.name}</h5>
                    <p>{sample.description}</p>
                    <span className="sample-click-action">Test this leaf →</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        /* Image Preview & Crop Form Area */
        <div className="upload-workspace-card">
          <div className="preview-container">
            <div className={`preview-media-box ${loading ? 'is-scanning' : ''}`}>
              <img src={preview} alt="Crop leaf preview" className="preview-image" />
              {loading && (
                <div className="scanner-overlay">
                  <div className="laser-beam" />
                  <div className="scanning-hud">
                    <div className="hud-spinner" />
                    <p className="hud-status-text">{scanningSteps[scanStep]}</p>
                  </div>
                </div>
              )}
            </div>
            {selectedSampleTag && (
              <span className="sample-preset-pill">🧪 Sample Loaded: {selectedSampleTag}</span>
            )}
          </div>

          <div className="workspace-controls-form">
            <h3>Crop Details & Field</h3>
            <p className="form-helper">
              Provide crop details to help the AI calibrate exact solution dosages and material links.
            </p>

            <div className="form-group">
              <label htmlFor="crop-type">{t.cropTypeLabel}</label>
              <select
                id="crop-type"
                value={formData.cropType}
                onChange={(e) => setFormData({ ...formData, cropType: e.target.value })}
                disabled={loading}
              >
                <option value="tomato">🍅 Tomato</option>
                <option value="potato">🥔 Potato</option>
                <option value="rice">🌾 Paddy / Rice</option>
                <option value="corn">🌽 Corn / Maize</option>
                <option value="wheat">🌾 Wheat</option>
                <option value="cotton">🌿 Cotton</option>
                <option value="chili">🌶️ Chili / Pepper</option>
                <option value="generic">🌱 Other Vegetable / Fruit</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="field-name">{t.fieldAreaLabel}</label>
              <input
                id="field-name"
                type="text"
                value={formData.fieldName}
                onChange={(e) => setFormData({ ...formData, fieldName: e.target.value })}
                placeholder="e.g. North Plot - Block 3"
                disabled={loading}
              />
            </div>

            <div className="form-actions-stack">
              <button
                className="btn btn-primary btn-large btn-block"
                onClick={handleAnalyze}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="inline-spinner" /> {t.analyzingButton}
                  </>
                ) : (
                  t.analyzeButton
                )}
              </button>

              <button
                type="button"
                className="btn btn-text btn-block"
                onClick={() => {
                  setPreview(null);
                  setSelectedSampleTag('');
                }}
                disabled={loading}
              >
                ← {t.chooseAnotherPhoto}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={(e) => handleFile(e.target.files?.[0])}
        className="hidden-file-input"
      />
    </section>
  );
}
