import { useRef, useState, useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import { useTranslation } from '../i18n';
import { analysisAPI } from '../services/api';
import { validateImageSpecimen } from '../utils/cropValidator';

// High-quality illustrative SVG base64 samples for 1-click test across Vegetables, Fruits & Field Crops
const sampleCrops = [
  {
    id: 'sample-tomato-triple-disease',
    nameKey: 'sampleTomatoTripleDisease',
    defaultName: 'Tomato Triple Complex (3 Diseases → 3 Individual Solutions)',
    tag: 'Tomato Triple Disease',
    crop: 'tomato',
    badge: '🍅 3 Diseases (Tomato Complex)',
    color: '#b91c1c',
    description: 'Disease #1: Early Blight + Disease #2: Late Blight + Disease #3: Septoria Spot. 3 Distinct Particular Solutions.',
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%231a2e22"/><path d="M50 250 Q110 30 350 60 Q310 260 50 250 Z" fill="%233a6946"/><path d="M60 240 Q180 130 330 70" stroke="%231a3b22" stroke-width="5" fill="none"/><path d="M140 160 Q120 100 160 70" stroke="%231a3b22" stroke-width="3" fill="none"/><circle cx="150" cy="130" r="28" fill="%23683a20"/><circle cx="150" cy="130" r="18" fill="%234a2814"/><circle cx="150" cy="130" r="9" fill="%232e180a"/><circle cx="150" cy="130" r="34" stroke="%23d4a342" stroke-width="4" fill="none" opacity="0.85"/><path d="M220 90 Q290 80 320 130 Q270 170 230 130 Z" fill="%2318181b" stroke="%23ffffff" stroke-width="2" stroke-dasharray="3,3"/><ellipse cx="270" cy="125" rx="35" ry="25" fill="%2327272a" opacity="0.85"/><circle cx="100" cy="190" r="5" fill="%231a1a1a"/><circle cx="115" cy="175" r="4" fill="%231a1a1a"/><circle cx="130" cy="205" r="5" fill="%231a1a1a"/><circle cx="180" cy="180" r="5" fill="%231a1a1a"/><circle cx="195" cy="165" r="4" fill="%231a1a1a"/><rect x="15" y="15" width="290" height="26" rx="4" fill="%23991b1b" opacity="0.95"/><text x="25" y="33" fill="%23ffffff" font-family="sans-serif" font-weight="bold" font-size="11">TOMATO TRIPLE-DISEASE (3 PATHOGENS)</text></svg>`
  },
  {
    id: 'sample-chili-triple-disease',
    nameKey: 'sampleChiliTripleDisease',
    defaultName: 'Chili Triple Complex (3 Diseases → 3 Individual Solutions)',
    tag: 'Chili Triple Disease',
    crop: 'chili',
    badge: '🌶️ 3 Diseases (Chili Complex)',
    color: '#dc2626',
    description: 'Disease #1: Anthracnose Dieback + Disease #2: Powdery Mildew + Disease #3: Bacterial Spot. 3 Distinct Particular Solutions.',
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%23222e23"/><path d="M50 240 Q120 50 340 80 Q290 250 50 240 Z" fill="%233b6340"/><path d="M60 230 Q170 140 330 90" stroke="%231b3b20" stroke-width="4" fill="none"/><path d="M120 160 C130 220 200 240 260 170 C240 130 160 120 120 160 Z" fill="%23dc2626"/><ellipse cx="180" cy="165" rx="16" ry="10" fill="%23450a0a"/><circle cx="260" cy="120" r="22" fill="%23ffffff" opacity="0.65"/><circle cx="290" cy="140" r="16" fill="%23ffffff" opacity="0.6"/><circle cx="95" cy="195" r="4" fill="%23451a03" stroke="%23facc15" stroke-width="2"/><circle cx="140" cy="115" r="4" fill="%23451a03" stroke="%23facc15" stroke-width="2"/><circle cx="170" cy="95" r="3" fill="%23451a03" stroke="%23facc15" stroke-width="1.5"/><rect x="15" y="15" width="280" height="26" rx="4" fill="%23b91c1c" opacity="0.95"/><text x="25" y="33" fill="%23ffffff" font-family="sans-serif" font-weight="bold" font-size="11">CHILI TRIPLE-DISEASE (3 PATHOGENS)</text></svg>`
  },
  {
    id: 'sample-potato-triple-disease',
    nameKey: 'samplePotatoTripleDisease',
    defaultName: 'Potato Triple Complex (3 Diseases → 3 Individual Solutions)',
    tag: 'Potato Triple Disease',
    crop: 'potato',
    badge: '🥔 3 Diseases (Potato Complex)',
    color: '#78350f',
    description: 'Disease #1: Late Blight + Disease #2: Early Blight + Disease #3: Black Scurf. 3 Distinct Particular Solutions.',
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%232b261b"/><path d="M50 250 Q110 40 340 70 Q300 260 50 250 Z" fill="%234a6b41"/><path d="M60 240 Q180 140 330 80" stroke="%23253d1e" stroke-width="4" fill="none"/><circle cx="150" cy="140" r="24" fill="%235a3219"/><circle cx="150" cy="140" r="14" fill="%233e210e"/><circle cx="150" cy="140" r="30" stroke="%23d4a342" stroke-width="3" fill="none" opacity="0.85"/><path d="M220 100 Q280 80 310 130 Q260 160 230 120 Z" fill="%231c1917" stroke="%23ffffff" stroke-width="1.5"/><ellipse cx="100" cy="210" rx="35" ry="22" fill="%23a16207"/><circle cx="90" cy="205" r="5" fill="%2318181b"/><circle cx="110" cy="215" r="6" fill="%2318181b"/><circle cx="105" cy="198" r="4" fill="%2318181b"/><rect x="15" y="15" width="290" height="26" rx="4" fill="%2378350f" opacity="0.95"/><text x="25" y="33" fill="%23ffffff" font-family="sans-serif" font-weight="bold" font-size="11">POTATO TRIPLE-DISEASE (3 PATHOGENS)</text></svg>`
  },
  {
    id: 'sample-tomato-multi-disease',
    nameKey: 'sampleTomatoMultiDisease',
    defaultName: 'Tomato Multi-Disease (2 Diseases → Individual Solutions)',
    tag: 'Tomato Multi-Disease',
    crop: 'tomato',
    badge: '🍅 2 Diseases (Tomato)',
    color: '#dc2626',
    description: 'Disease #1: Early Blight (rings) + Disease #2: Septoria Leaf Spot (specks). Individual solutions for each disease.',
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%23263e33"/><path d="M60 250 Q120 40 350 70 Q300 250 60 250 Z" fill="%233e704d"/><path d="M70 240 Q180 140 330 80" stroke="%2322472e" stroke-width="5" fill="none"/><path d="M150 170 Q130 110 170 80" stroke="%2322472e" stroke-width="3" fill="none"/><circle cx="160" cy="140" r="30" fill="%23683a20"/><circle cx="160" cy="140" r="20" fill="%234a2814"/><circle cx="160" cy="140" r="10" fill="%232e180a"/><circle cx="160" cy="140" r="38" stroke="%23d4a342" stroke-width="4" fill="none" opacity="0.85"/><circle cx="260" cy="105" r="24" fill="%235a3219"/><circle cx="260" cy="105" r="14" fill="%233e210e"/><circle cx="260" cy="105" r="30" stroke="%23d4a342" stroke-width="3" fill="none" opacity="0.85"/><circle cx="110" cy="190" r="5" fill="%231a1a1a"/><circle cx="125" cy="175" r="4" fill="%231a1a1a"/><circle cx="140" cy="205" r="5" fill="%231a1a1a"/><circle cx="205" cy="170" r="6" fill="%231a1a1a"/><circle cx="220" cy="155" r="4" fill="%231a1a1a"/><circle cx="235" cy="180" r="5" fill="%231a1a1a"/><circle cx="290" cy="140" r="4" fill="%231a1a1a"/><rect x="15" y="15" width="280" height="26" rx="4" fill="%23991b1b" opacity="0.95"/><text x="25" y="33" fill="%23ffffff" font-family="sans-serif" font-weight="bold" font-size="12">TOMATO MULTI-DISEASE (2 PATHOGENS)</text></svg>`
  },
  {
    id: 'sample-mango-multi-disease',
    nameKey: 'sampleMangoMultiDisease',
    defaultName: 'Mango Dual Co-Infection (Fruit Orchard)',
    tag: 'Mango Multi-Disease',
    crop: 'mango',
    badge: '🥭 2 Diseases (Fruit)',
    color: '#ea580c',
    description: 'Disease #1: Blossom Anthracnose + Disease #2: Powdery Mildew. Individual fruit solutions + combined schedule.',
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%231f3829"/><path d="M40 260 C90 100 240 50 360 120 C320 280 180 280 40 260 Z" fill="%2341774f"/><path d="M50 250 Q180 160 350 130" stroke="%231b4329" stroke-width="5" fill="none"/><path d="M120 180 Q140 140 170 110" stroke="%231b4329" stroke-width="3" fill="none"/><path d="M140 160 Q170 130 190 180 Z" fill="%23381a10"/><path d="M240 120 Q280 100 290 150 Z" fill="%23381a10"/><circle cx="180" cy="130" r="24" fill="%23ffffff" opacity="0.65"/><circle cx="230" cy="180" r="28" fill="%23ffffff" opacity="0.7"/><circle cx="290" cy="140" r="18" fill="%23ffffff" opacity="0.6"/><rect x="15" y="15" width="280" height="26" rx="4" fill="%23c2410c" opacity="0.95"/><text x="25" y="33" fill="%23ffffff" font-family="sans-serif" font-weight="bold" font-size="12">MANGO CO-INFECTION (FRUIT ORCHARD)</text></svg>`
  },
  {
    id: 'sample-chili-anthracnose',
    nameKey: 'sampleChiliAnthracnose',
    defaultName: 'Chili Anthracnose Dieback (1 Disease → 1 Solution)',
    tag: 'Chili Anthracnose',
    crop: 'chili',
    badge: '🌶️ 1 Disease (Vegetable)',
    color: '#b91c1c',
    description: 'Sunken black circular lesions on pods and twig dieback. 1 Single dedicated solution given.',
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%232b352b"/><path d="M60 240 Q130 60 340 90 Q290 250 60 240 Z" fill="%23386641"/><path d="M70 230 Q180 150 330 100" stroke="%231f4227" stroke-width="4" fill="none"/><path d="M130 160 C140 210 200 240 260 170 C240 140 170 120 130 160 Z" fill="%23dc2626"/><ellipse cx="190" cy="165" rx="18" ry="12" fill="%23450a0a"/><ellipse cx="190" cy="165" rx="10" ry="6" fill="%231a0505"/><circle cx="230" cy="180" r="8" fill="%23450a0a"/><rect x="15" y="15" width="270" height="26" rx="4" fill="%231e3a2b" opacity="0.9"/><text x="25" y="33" fill="%23d9f99d" font-family="sans-serif" font-weight="bold" font-size="12">CHILI DIEBACK (1 DISEASE → 1 SOLUTION)</text></svg>`
  },
  {
    id: 'sample-citrus-canker',
    nameKey: 'sampleCitrusCanker',
    defaultName: 'Citrus Canker on Lemon (1 Disease → 1 Solution)',
    tag: 'Citrus Canker',
    crop: 'citrus',
    badge: '🍋 1 Disease (Citrus Fruit)',
    color: '#ca8a04',
    description: 'Raised corky lesions with yellow oily halos on lemon. 1 Single dedicated solution given.',
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%2320382e"/><path d="M50 250 Q110 40 350 70 Q300 260 50 250 Z" fill="%234f772d"/><circle cx="160" cy="150" r="20" fill="%2378350f"/><circle cx="160" cy="150" r="12" fill="%23451a03"/><circle cx="160" cy="150" r="26" stroke="%23facc15" stroke-width="4" fill="none" opacity="0.85"/><circle cx="250" cy="120" r="16" fill="%2378350f"/><circle cx="250" cy="120" r="9" fill="%23451a03"/><circle cx="250" cy="120" r="22" stroke="%23facc15" stroke-width="3" fill="none" opacity="0.85"/><rect x="15" y="15" width="270" height="26" rx="4" fill="%231e3a2b" opacity="0.9"/><text x="25" y="33" fill="%23d9f99d" font-family="sans-serif" font-weight="bold" font-size="12">CITRUS CANKER (1 DISEASE → 1 SOLUTION)</text></svg>`
  },
  {
    id: 'sample-onion-purple-blotch',
    nameKey: 'sampleOnionPurpleBlotch',
    defaultName: 'Onion Purple Blotch (1 Disease → 1 Solution)',
    tag: 'Onion Purple Blotch',
    crop: 'onion',
    badge: '🧅 1 Disease (Vegetable)',
    color: '#7e22ce',
    description: 'Sunken purple-brown elliptical spots with yellow halos on onion leaf. 1 Single dedicated solution.',
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%2326382b"/><path d="M120 280 L220 30 L260 40 L160 290 Z" fill="%23588157"/><ellipse cx="195" cy="130" rx="14" ry="32" fill="%23581c87" stroke="%23facc15" stroke-width="3"/><ellipse cx="195" cy="130" rx="8" ry="18" fill="%233b0764"/><rect x="15" y="15" width="270" height="26" rx="4" fill="%231e3a2b" opacity="0.9"/><text x="25" y="33" fill="%23d9f99d" font-family="sans-serif" font-weight="bold" font-size="12">ONION BLOTCH (1 DISEASE → 1 SOLUTION)</text></svg>`
  },
  {
    id: 'sample-tomato-early-blight',
    nameKey: 'sampleTomatoEarlyBlight',
    defaultName: 'Tomato Early Blight (1 Disease → 1 Solution)',
    tag: 'Early Blight',
    crop: 'tomato',
    badge: '🍅 1 Disease (Solanaceae)',
    color: '#e76f51',
    description: 'Target concentric rings on older leaves. 1 Single dedicated solution.',
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%232b4a3f"/><path d="M70 240 Q130 50 340 70 Q300 240 70 240 Z" fill="%23437a54"/><path d="M80 230 Q190 140 330 80" stroke="%232a5237" stroke-width="5" fill="none"/><circle cx="170" cy="140" r="32" fill="%23683a20"/><circle cx="170" cy="140" r="22" fill="%234a2814"/><circle cx="170" cy="140" r="12" fill="%232e180a"/><circle cx="170" cy="140" r="40" stroke="%23d4a342" stroke-width="5" fill="none" opacity="0.8"/><circle cx="250" cy="110" r="22" fill="%235a3219"/><rect x="15" y="15" width="270" height="26" rx="4" fill="%231e3a2b" opacity="0.9"/><text x="25" y="33" fill="%23d9f99d" font-family="sans-serif" font-weight="bold" font-size="12">EARLY BLIGHT (1 DISEASE → 1 SOLUTION)</text></svg>`
  },
  {
    id: 'sample-rice-blast',
    nameKey: 'sampleRiceBlast',
    defaultName: 'Rice Leaf Blast (1 Disease → 1 Solution)',
    tag: 'Rice Blast',
    crop: 'rice',
    badge: '🌾 1 Disease (Paddy)',
    color: '#2a9d8f',
    description: 'Spindle-shaped elliptical lesions with pointed grey centers. 1 Single dedicated solution.',
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%231a382c"/><path d="M40 280 L360 20 L370 40 L60 290 Z" fill="%23588b48"/><path d="M120 205 Q160 175 200 155 Q160 170 120 205 Z" fill="%23c2b69d" stroke="%23703816" stroke-width="3"/><path d="M220 135 Q260 105 290 85 Q260 100 220 135 Z" fill="%23c2b69d" stroke="%23703816" stroke-width="3"/><rect x="15" y="15" width="270" height="26" rx="4" fill="%231e3a2b" opacity="0.9"/><text x="25" y="33" fill="%23d9f99d" font-family="sans-serif" font-weight="bold" font-size="12">RICE BLAST (1 DISEASE → 1 SOLUTION)</text></svg>`
  },
  {
    id: 'sample-healthy-crop',
    nameKey: 'sampleHealthy',
    defaultName: 'Optimal Crop Health (Healthy)',
    tag: 'Healthy',
    crop: 'wheat',
    badge: '🌱 100% Healthy Foliage',
    color: '#22c55e',
    description: 'Crisp green leaves, zero lesions. Balanced preventive nutrition plan provided.',
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%23142e22"/><path d="M50 260 Q130 30 350 70 Q300 270 50 260 Z" fill="%2322c55e"/><path d="M60 250 Q180 140 340 80" stroke="%2315803d" stroke-width="5" fill="none"/><rect x="15" y="15" width="270" height="26" rx="4" fill="%2315803d" opacity="0.9"/><text x="25" y="33" fill="%23ffffff" font-family="sans-serif" font-weight="bold" font-size="12">100% HEALTHY CROP (BALANCED NUTRITION)</text></svg>`
  },
  {
    id: 'sample-non-crop-object',
    nameKey: 'sampleNonCropObject',
    defaultName: 'Sample Non-Crop Object (Books & Furniture)',
    tag: 'Invalid Non-Crop Object',
    crop: 'generic',
    badge: '🚫 Invalid Specimen Test',
    color: '#64748b',
    description: 'Test rejection: Non-plant material (books, electronics, furniture, tools). Verifies that non-crops are rejected.',
    svg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%230f172a"/><rect x="60" y="70" width="280" height="170" rx="12" fill="%23334155"/><rect x="80" y="90" width="240" height="130" rx="8" fill="%231e293b"/><rect x="120" y="115" width="160" height="20" rx="4" fill="%2338bdf8"/><rect x="120" y="145" width="120" height="14" rx="3" fill="%2394a3b8"/><rect x="120" y="168" width="140" height="14" rx="3" fill="%2394a3b8"/><rect x="15" y="15" width="310" height="26" rx="4" fill="%23ef4444" opacity="0.95"/><text x="25" y="33" fill="%23ffffff" font-family="sans-serif" font-weight="bold" font-size="11">INANIMATE OBJECT (NON-AGRICULTURAL)</text></svg>`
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
  const [detectionScope, setDetectionScope] = useState('auto'); // 'auto' | 'single' | 'dual' | 'triple'
  const [scanStep, setScanStep] = useState(0);
  const [specimenValidation, setSpecimenValidation] = useState(null);
  const [validatingImage, setValidatingImage] = useState(false);

  // Scanning animation steps localized
  const scanningSteps = {
    en: [
      'Scanning leaf cellular structure & lesions...',
      'Cross-referencing 50,000+ vegetable, fruit & crop pathogens...',
      'Determining single vs. multiple co-infection status...',
      'Formulating particular solution for each identified disease...',
      'Locating exact matched supplies on AgriStore & online...'
    ],
    kn: [
      'ಎಲೆಯ ಕೋಶ ರಚನೆ ಮತ್ತು ಕಲೆಗಳನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಲಾಗುತ್ತಿದೆ...',
      '50,000+ ತರಕಾರಿ, ಹಣ್ಣು ಮತ್ತು ಬೆಳೆ ರೋಗಗಳೊಂದಿಗೆ ಹೋಲಿಸಲಾಗುತ್ತಿದೆ...',
      'ಏಕ ಅಥವಾ ಬಹು ರೋಗಗಳ ಸ್ಥಿತಿಯನ್ನು ನಿರ್ಧರಿಸಲಾಗುತ್ತಿದೆ...',
      'ಪ್ರತಿಯೊಂದು ರೋಗಕ್ಕೂ ಪ್ರತ್ಯೇಕ ನಿರ್ದಿಷ್ಟ ಪರಿಹಾರವನ್ನು ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ...',
      'ಕೃಷಿ ಅಂಗಡಿಯಲ್ಲಿ ನಿಖರ ಔಷಧಗಳನ್ನು ಪತ್ತೆಹಚ್ಚಲಾಗುತ್ತಿದೆ...'
    ],
    hi: [
      'पत्ती की कोशिकीय संरचना और धब्बों की जांच हो रही है...',
      '50,000+ सब्जी, फल और फसल रोगों से मिलान किया जा रहा है...',
      'एकल अथवा बहु-रोग संक्रमण की स्थिति तय की जा रही है...',
      'प्रत्येक पहचाने गए रोग के लिए विशिष्ट समाधान तैयार हो रहा है...',
      'कृषि स्टोर और ऑनलाइन बाज़ार में दवाएं खोजी जा रही हैं...'
    ]
  };

  const currentSteps = scanningSteps[language] || scanningSteps.en;

  useEffect(() => {
    let timer;
    if (loading) {
      setScanStep(0);
      timer = setInterval(() => {
        setScanStep((prev) => (prev < currentSteps.length - 1 ? prev + 1 : prev));
      }, 300);
    }
    return () => clearInterval(timer);
  }, [loading, currentSteps]);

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
    setSpecimenValidation(null);
    setValidatingImage(true);

    const reader = new FileReader();
    reader.onload = async (event) => {
      const dataUrl = event.target.result;
      setPreview(dataUrl);

      // Perform real-time optical canvas pixel analysis
      try {
        const val = await validateImageSpecimen(dataUrl, '');
        setSpecimenValidation(val);
        if (!val.isValid) {
          setError(`⚠️ ${val.message}`);
        }
      } catch (e) {
        console.warn('Specimen check error:', e);
      } finally {
        setValidatingImage(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSampleClick = async (sample) => {
    setError('');
    setPreview(sample.svg);
    const title = t[sample.nameKey] || sample.defaultName;
    setFormData({ cropType: sample.crop, fieldName: `${title} Test Plot` });
    setSelectedSampleTag(sample.tag);
    setValidatingImage(true);

    try {
      const val = await validateImageSpecimen(sample.svg, sample.tag);
      setSpecimenValidation(val);
      if (!val.isValid) {
        setError(`⚠️ ${val.message}`);
      }
    } catch (e) {
      console.warn('Sample validation error:', e);
    } finally {
      setValidatingImage(false);
    }
  };

  const handleAnalyze = async () => {
    if (!preview) {
      setError(t.selectImage);
      return;
    }

    // Ensure validation has executed
    let val = specimenValidation;
    if (!val) {
      val = await validateImageSpecimen(preview, selectedSampleTag);
      setSpecimenValidation(val);
    }

    // STRICT BLOCK: If non-crop object or material detected, stop immediately and show rejection card!
    if (val && !val.isValid) {
      onAnalysisComplete({
        isValidCrop: false,
        errorType: val.errorType || 'NON_CROP_IMAGE',
        detectedCategory: val.detectedType || 'Inanimate Object / Non-Plant Material',
        confidence: val.confidence || 97,
        plantScore: val.plantScore || 0,
        message: val.message,
        imagePreview: preview,
        cropType: formData.cropType,
        fieldName: formData.fieldName || 'Rejected Upload',
        analyzedAt: new Date()
      });
      return;
    }

    setError('');
    setLoading(true);

    try {
      const { data } = await analysisAPI.analyze(
        preview,
        formData.cropType,
        formData.fieldName,
        selectedSampleTag,
        detectionScope,
        val
      );

      onAnalysisComplete({
        ...data.analysis,
        imagePreview: preview,
        fieldName: formData.fieldName || 'Main Field'
      });

      // Reset workspace for next scan
      setPreview(null);
      setSelectedSampleTag('');
      setSpecimenValidation(null);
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

      {/* AI Disease Detection Scope Selector */}
      <div className="detection-scope-card">
        <div className="detection-scope-header">
          <div className="scope-icon-title">
            <span className="scope-glow-icon">🔬</span>
            <div>
              <label className="scope-title-label">{t.detectionScopeLabel}</label>
              <p className="scope-subtitle-hint">{t.detectionScopeHint}</p>
            </div>
          </div>
        </div>

        <div className="scope-pills-row" role="radiogroup" aria-label="AI Disease Detection Scope">
          <button
            type="button"
            className={`scope-pill-btn ${detectionScope === 'auto' ? 'active' : ''}`}
            onClick={() => setDetectionScope('auto')}
            title="AI automatically determines whether 1, 2, or 3+ diseases are present"
          >
            {t.scopeAuto}
          </button>
          <button
            type="button"
            className={`scope-pill-btn ${detectionScope === 'single' ? 'active' : ''}`}
            onClick={() => setDetectionScope('single')}
            title="Force single disease detection: 1 dedicated solution"
          >
            {t.scopeSingle}
          </button>
          <button
            type="button"
            className={`scope-pill-btn ${detectionScope === 'dual' ? 'active' : ''}`}
            onClick={() => setDetectionScope('dual')}
            title="Force dual co-infection: 2 individual solutions"
          >
            {t.scopeDual}
          </button>
          <button
            type="button"
            className={`scope-pill-btn ${detectionScope === 'triple' ? 'active' : ''}`}
            onClick={() => setDetectionScope('triple')}
            title="Force triple complex: 3 individual solutions for each disease"
          >
            {t.scopeTriple}
          </button>
        </div>
      </div>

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

          <div className="crop-validation-pill-notice">
            <span className="notice-icon">🛡️</span>
            <span>
              <strong>Botanical Validation Guard:</strong> Only photos of genuine vegetable, fruit, and agricultural crops are accepted. Non-plant materials, documents, and everyday objects will be rejected.
            </span>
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
                  className={`sample-crop-card ${sample.id.includes('multi') ? 'sample-multi-highlight' : ''}`}
                  onClick={() => handleSampleClick(sample)}
                  title={`Test diagnosis for ${t[sample.nameKey] || sample.defaultName}`}
                >
                  <div className="sample-thumbnail">
                    <img src={sample.svg} alt={sample.defaultName} />
                    <span className="sample-badge">{sample.badge}</span>
                  </div>
                  <div className="sample-card-info">
                    <h5>{t[sample.nameKey] || sample.defaultName}</h5>
                    <p>{sample.description}</p>
                    <span className="sample-click-action">Test this specimen →</span>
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
                    <p className="hud-status-text">{currentSteps[scanStep]}</p>
                  </div>
                </div>
              )}
            </div>
            {selectedSampleTag && (
              <span className="sample-preset-pill">🧪 Specimen Selected: {selectedSampleTag}</span>
            )}

            {validatingImage && (
              <div className="specimen-validating-pill">
                <span className="inline-spinner-mini" /> Analyzing optical botanical pigments...
              </div>
            )}

            {specimenValidation && !validatingImage && (
              <div className={`specimen-status-pill ${specimenValidation.isValid ? 'valid' : 'invalid'}`}>
                {specimenValidation.isValid ? (
                  <span>✅ Verified: {specimenValidation.specimenType} ({specimenValidation.plantScore}% tissue)</span>
                ) : (
                  <span>🚫 Ineligible: {specimenValidation.detectedType}</span>
                )}
              </div>
            )}

            {specimenValidation && !specimenValidation.isValid && !validatingImage && (
              <div className="specimen-warning-callout">
                <span className="warning-icon-large">🚫</span>
                <div>
                  <strong>Invalid Crop Image Detected</strong>
                  <p>{specimenValidation.message}</p>
                  <small>AgriSense AI will NOT assign any crop disease (such as Powdery Mildew) to non-crop images.</small>
                </div>
              </div>
            )}
          </div>

          <div className="workspace-controls-form">
            <h3>Crop Details & Field</h3>
            <p className="form-helper">
              Select your specific vegetable, fruit, or field crop so the AI prescribes exact solution dosages and material links.
            </p>

            <div className="form-group">
              <label htmlFor="crop-type">{t.cropTypeLabel}</label>
              <select
                id="crop-type"
                value={formData.cropType}
                onChange={(e) => setFormData({ ...formData, cropType: e.target.value })}
                disabled={loading}
              >
                <optgroup label="🥦 Vegetables (सब्जियां / ತರಕಾರಿಗಳು)">
                  <option value="tomato">🍅 Tomato (टमाटर / ಟೊಮೆಟೊ)</option>
                  <option value="potato">🥔 Potato (आलू / ಆಲೂಗಡ್ಡೆ)</option>
                  <option value="onion">🧅 Onion & Garlic (प्याज व लहसुन / ಈರುಳ್ಳಿ)</option>
                  <option value="chili">🌶️ Chili & Pepper (मिर्च / ಮೆಣಸಿನಕಾಯಿ)</option>
                  <option value="brinjal">🍆 Brinjal / Eggplant (बैंगन / ಬದನೆಕಾಯಿ)</option>
                  <option value="cabbage">🥬 Cabbage & Cauliflower (पत्तागोभी / ಎಲೆಕೋಸು)</option>
                  <option value="cucurbit">🥒 Cucurbits - Cucumber & Gourd (खीरा व लौकी / ಸೌತೆಕಾಯಿ)</option>
                  <option value="okra">🌿 Okra / Ladyfinger (भिंडी / ಬೆಂಡೆಕಾಯಿ)</option>
                  <option value="beans">🫘 Peas & Beans (मटर व फलियां / ಬೀನ್ಸ್)</option>
                  <option value="spinach">🥗 Leafy Spinach & Greens (पालक / ಪಾಲಕ್)</option>
                  <option value="carrot">🥕 Carrot & Radish (गाजर व मूली / ಕ್ಯಾರೆಟ್)</option>
                </optgroup>

                <optgroup label="🍎 Fruits (फल / ಹಣ್ಣುಗಳು)">
                  <option value="mango">🥭 Mango (आम / ಮಾವು)</option>
                  <option value="banana">🍌 Banana (केला / ಬಾಳೆಹಣ್ಣು)</option>
                  <option value="citrus">🍊 Citrus - Lemon & Orange (नींबू व संतरा / ನಿಂಬೆ)</option>
                  <option value="grape">🍇 Grape (अंगूर / ದ್ರಾಕ್ಷಿ)</option>
                  <option value="apple">🍎 Apple (सेब / ಸೇಬು)</option>
                  <option value="pomegranate">🍈 Pomegranate (अनार / ದಾಳಿಂಬೆ)</option>
                  <option value="papaya">🍈 Papaya (पपीता / ಪರಂಗಿಹಣ್ಣು)</option>
                  <option value="guava">🍈 Guava (अमरूद / ಸೀಬೆಹಣ್ಣು)</option>
                  <option value="watermelon">🍉 Watermelon & Melons (तरबूज / ಕಲ್ಲಂಗಡಿ)</option>
                </optgroup>

                <optgroup label="🌾 Field & Cash Crops (अनाज व नकदी फसलें / ಧಾನ್ಯಗಳು)">
                  <option value="rice">🌾 Paddy / Rice (धान / ಭತ್ತ)</option>
                  <option value="corn">🌽 Corn / Maize (मक्का / ಮೆಕ್ಕೆಜೋಳ)</option>
                  <option value="wheat">🌾 Wheat (गेहूं / ಗೋಧಿ)</option>
                  <option value="cotton">🌿 Cotton (कपास / ಹತ್ತಿ)</option>
                  <option value="sugarcane">🎋 Sugarcane (गन्ना / ಕಬ್ಬು)</option>
                  <option value="soybean">🫘 Soybean & Pulses (सोयाबीन व दालें / ಸೋಯಾಬೀನ್)</option>
                  <option value="generic">🌱 Other Plant (अन्य / ಇತರೆ)</option>
                </optgroup>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="field-name">{t.fieldAreaLabel}</label>
              <input
                id="field-name"
                type="text"
                value={formData.fieldName}
                onChange={(e) => setFormData({ ...formData, fieldName: e.target.value })}
                placeholder="e.g. Plot 2 - South Orchard"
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
