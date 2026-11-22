// Comprehensive Agricultural E-Commerce Products & Materials Database

export const allProducts = [
  // --- FUNGICIDES & CHEMICAL TREATMENTS ---
  {
    id: 'prod-1',
    name: 'Mancozeb 75% WP Contact Fungicide (Indofil M-45)',
    category: 'fungicides',
    diseaseMatch: ['Early Blight', 'Leaf Spot', 'Late Blight'],
    price: 480,
    originalPrice: 580,
    rating: 4.8,
    reviews: 245,
    inStock: true,
    badge: 'Best Seller',
    image: '🧪',
    packSize: '500g Pack',
    dosage: '2.5g per Liter of water',
    deliveryDays: '1-2 days (Express)',
    freeShipping: true,
    store: 'AgroStar',
    link: 'https://www.amazon.in/s?k=mancozeb+75+wp+fungicide',
    description: 'Broad-spectrum contact fungicide with protective action against early blight, leaf spots, and downey mildew on vegetables and cereals.'
  },
  {
    id: 'prod-2',
    name: 'Copper Oxychloride 50% WP (Blitox / Cupramar)',
    category: 'fungicides',
    diseaseMatch: ['Early Blight', 'Leaf Spot', 'Late Blight', 'Rice Blast'],
    price: 420,
    originalPrice: 520,
    rating: 4.6,
    reviews: 180,
    inStock: true,
    badge: 'Popular',
    image: '🧬',
    packSize: '500g Pack',
    dosage: '3g per Liter of water',
    deliveryDays: '2-3 days',
    freeShipping: true,
    store: 'BigHaat',
    link: 'https://www.amazon.in/s?k=copper+oxychloride+50+wp',
    description: 'Effective copper-based fungicide and bactericide preventing fungal spore germination across solanaceous and cucurbit crops.'
  },
  {
    id: 'prod-3',
    name: 'Wettable Sulfur 80% WDG (Sulfex / Thiovit)',
    category: 'fungicides',
    diseaseMatch: ['Powdery Mildew', 'Rust', 'Corn Rust'],
    price: 340,
    originalPrice: 420,
    rating: 4.7,
    reviews: 165,
    inStock: true,
    badge: 'High Efficacy',
    image: '💛',
    packSize: '1 Kg Pack',
    dosage: '2g - 2.5g per Liter of water',
    deliveryDays: '2-3 days',
    freeShipping: true,
    store: 'IFFCO Bazar',
    link: 'https://www.amazon.in/s?k=wettable+sulfur+80+wdg',
    description: 'Dual-action micronized wettable sulfur that acts both as a powdery mildew eradicant and essential sulfur nutrient.'
  },
  {
    id: 'prod-4',
    name: 'Hexaconazole 5% EC Systemic Fungicide (Contaf Plus)',
    category: 'fungicides',
    diseaseMatch: ['Powdery Mildew', 'Rice Blast', 'Corn Rust', 'Leaf Spot'],
    price: 390,
    originalPrice: 490,
    rating: 4.9,
    reviews: 310,
    inStock: true,
    badge: 'Top Rated',
    image: '💊',
    packSize: '250ml Bottle',
    dosage: '2ml per Liter of water',
    deliveryDays: '1-2 days',
    freeShipping: true,
    store: 'Amazon India Agri',
    link: 'https://www.amazon.in/s?k=hexaconazole+5+ec',
    description: 'Powerful systemic triazole fungicide providing protective, curative and eradicant action for blast, rust, and powdery mildew.'
  },
  {
    id: 'prod-5',
    name: 'Azoxystrobin 18.2% + Difenoconazole 11.4% SC (Amistar Top)',
    category: 'fungicides',
    diseaseMatch: ['Early Blight', 'Late Blight', 'Rice Blast', 'Powdery Mildew'],
    price: 890,
    originalPrice: 1050,
    rating: 4.9,
    reviews: 420,
    inStock: true,
    badge: 'Premium Dual-Action',
    image: '✨',
    packSize: '200ml Bottle',
    dosage: '1ml per Liter of water',
    deliveryDays: '1-2 days',
    freeShipping: true,
    store: 'AgriBegri',
    link: 'https://www.amazon.in/s?k=azoxystrobin+difenoconazole',
    description: 'Broad spectrum systemic fungicide combining strobilurin & triazole chemistry for comprehensive crop disease clearance.'
  },

  // --- ORGANIC & BIO-PESTICIDES ---
  {
    id: 'prod-6',
    name: 'Pure Cold-Pressed Neem Oil (10,000 PPM Azadirachtin)',
    category: 'organic',
    diseaseMatch: ['Powdery Mildew', 'Leaf Spot', 'Early Blight', 'Healthy'],
    price: 350,
    originalPrice: 450,
    rating: 4.8,
    reviews: 512,
    inStock: true,
    badge: '100% Organic Certified',
    image: '🌿',
    packSize: '1 Liter Bottle',
    dosage: '5ml per Liter + 2ml organic liquid soap',
    deliveryDays: '1-2 days',
    freeShipping: true,
    store: 'BioFarm Solutions',
    link: 'https://www.amazon.in/s?k=cold+pressed+neem+oil+10000+ppm',
    description: 'High-purity organic botanical repellent & anti-fungal agent. Natural protection against fungal spores and sucking pests.'
  },
  {
    id: 'prod-7',
    name: 'Trichoderma Viride Bio-Fungicide (2x10^8 CFU/g)',
    category: 'organic',
    diseaseMatch: ['Early Blight', 'Late Blight', 'Leaf Spot', 'Rice Blast'],
    price: 290,
    originalPrice: 380,
    rating: 4.7,
    reviews: 198,
    inStock: true,
    badge: 'Soil & Foliar Bio-Shield',
    image: '🦠',
    packSize: '1 Kg Powder',
    dosage: '5g per Liter or 2.5kg per Acre with compost',
    deliveryDays: '2-3 days',
    freeShipping: true,
    store: 'IFFCO Bazar',
    link: 'https://www.amazon.in/s?k=trichoderma+viride+bio+fungicide',
    description: 'Beneficial antagonistic fungi that actively parasitizes pathogenic root and foliar fungi while boosting crop immunity.'
  },
  {
    id: 'prod-8',
    name: 'Pseudomonas Fluorescens Bio-Bactericide & Fungicide',
    category: 'organic',
    diseaseMatch: ['Rice Blast', 'Leaf Spot', 'Early Blight', 'Healthy'],
    price: 310,
    originalPrice: 399,
    rating: 4.6,
    reviews: 142,
    inStock: true,
    badge: 'Plant Growth Promoter',
    image: '🔬',
    packSize: '1 Liter Liquid',
    dosage: '5ml - 10ml per Liter of water',
    deliveryDays: '2-4 days',
    freeShipping: true,
    store: 'AgroStar',
    link: 'https://www.amazon.in/s?k=pseudomonas+fluorescens',
    description: 'Liquid bio-agent for seed treatment, soil drenching, and foliar spray to combat bacterial and fungal blights.'
  },

  // --- FERTILIZERS & SOIL BOOSTERS ---
  {
    id: 'prod-9',
    name: 'Water Soluble NPK 19-19-19 Foliar Fertilizer Grade',
    category: 'fertilizers',
    diseaseMatch: ['Healthy', 'Early Blight', 'Powdery Mildew', 'Corn Rust'],
    price: 260,
    originalPrice: 320,
    rating: 4.9,
    reviews: 640,
    inStock: true,
    badge: 'Balanced Growth',
    image: '🌱',
    packSize: '1 Kg Bag',
    dosage: '5g per Liter of water during vegetative phase',
    deliveryDays: '1-2 days',
    freeShipping: true,
    store: 'IFFCO Kisan',
    link: 'https://www.amazon.in/s?k=npk+19+19+19+fertilizer',
    description: '100% water-soluble balanced nutrition providing Nitrogen, Phosphorus, and Potassium for rapid plant recovery.'
  },
  {
    id: 'prod-10',
    name: 'Chelated Micronutrient Fertilizer Mixture (Zinc, Boron, Fe)',
    category: 'fertilizers',
    diseaseMatch: ['Leaf Spot', 'Rice Blast', 'Healthy', 'Corn Rust'],
    price: 380,
    originalPrice: 460,
    rating: 4.7,
    reviews: 215,
    inStock: true,
    badge: 'Immunity Booster',
    image: '⚡',
    packSize: '500g Pack',
    dosage: '2g per Liter of water',
    deliveryDays: '2-3 days',
    freeShipping: true,
    store: 'BigHaat',
    link: 'https://www.amazon.in/s?k=chelated+micronutrients+for+plants',
    description: 'EDTA chelated multi-micronutrients that eliminate deficiency symptoms, restore green chlorophyll, and build disease resistance.'
  },
  {
    id: 'prod-11',
    name: 'Humic & Fulvic Acid 98% Bio-Stimulant Flakes',
    category: 'fertilizers',
    diseaseMatch: ['Healthy', 'Early Blight', 'Late Blight', 'Rice Blast'],
    price: 490,
    originalPrice: 650,
    rating: 4.8,
    reviews: 320,
    inStock: true,
    badge: 'Root Stimulator',
    image: '🌾',
    packSize: '1 Kg Pack',
    dosage: '1.5g per Liter or 1kg per Acre drench',
    deliveryDays: '1-3 days',
    freeShipping: true,
    store: 'FarmCart India',
    link: 'https://www.amazon.in/s?k=humic+acid+98+for+plants',
    description: 'High potassium humate flakes to improve soil aeration, root development, nutrient uptake, and stress resilience.'
  },

  // --- EQUIPMENT & SPRAYING TOOLS ---
  {
    id: 'prod-12',
    name: '16-Liter 12V Heavy-Duty Battery Knapsack Sprayer',
    category: 'equipment',
    diseaseMatch: ['Early Blight', 'Powdery Mildew', 'Leaf Spot', 'Late Blight', 'Rice Blast', 'Corn Rust', 'Healthy'],
    price: 2450,
    originalPrice: 3200,
    rating: 4.7,
    reviews: 840,
    inStock: true,
    badge: 'Farmer Essential',
    image: '💨',
    packSize: '16L Capacity with 4 Nozzles Kit',
    dosage: 'Adjustable flow rate (1.2 - 2.5 L/min)',
    deliveryDays: '2-3 days (Free Delivery)',
    freeShipping: true,
    store: 'Amazon India Agri',
    link: 'https://www.amazon.in/s?k=16+liter+battery+sprayer',
    description: 'Ergonomic dual-switch battery sprayer with extendable stainless-steel lance and brass spray nozzles for uniform foliar misting.'
  },
  {
    id: 'prod-13',
    name: 'Agricultural PPE Safety Kit (Chemical Respirator + Gloves + Goggles)',
    category: 'equipment',
    diseaseMatch: ['Early Blight', 'Powdery Mildew', 'Leaf Spot', 'Late Blight', 'Rice Blast', 'Corn Rust'],
    price: 390,
    originalPrice: 550,
    rating: 4.9,
    reviews: 190,
    inStock: true,
    badge: 'Safety First',
    image: '🥽',
    packSize: 'Complete Safety Kit',
    dosage: 'Reusable certified protection',
    deliveryDays: '1-2 days',
    freeShipping: true,
    store: 'AgroShop India',
    link: 'https://www.amazon.in/s?k=pesticide+safety+suit+mask+gloves',
    description: 'Essential protective gear including dual cartridge chemical vapor mask, nitrile heavy-duty gloves, and anti-fog splash goggles.'
  },
  {
    id: 'prod-14',
    name: 'Precision 2-Liter Hand Pressure Mister & Measuring Beaker Set',
    category: 'equipment',
    diseaseMatch: ['Healthy', 'Early Blight', 'Powdery Mildew', 'Leaf Spot'],
    price: 360,
    originalPrice: 480,
    rating: 4.6,
    reviews: 430,
    inStock: true,
    badge: 'Nursery / Spot Spray',
    image: '🚿',
    packSize: '2L Sprayer + 100ml Cylinder',
    dosage: 'For targeted spot treatment & nursery',
    deliveryDays: '1-2 days',
    freeShipping: true,
    store: 'KrishiMart',
    link: 'https://www.amazon.in/s?k=2+liter+pressure+sprayer+plants',
    description: 'High-pressure continuous spray pump ideal for greenhouse, home garden, and localized disease spot applications.'
  }
];

// Mappings of disease to recommended product IDs
export const diseaseProductsMapping = {
  'Early Blight': ['prod-1', 'prod-6', 'prod-7', 'prod-12', 'prod-13'],
  'Late Blight': ['prod-5', 'prod-2', 'prod-7', 'prod-12', 'prod-13'],
  'Powdery Mildew': ['prod-3', 'prod-4', 'prod-6', 'prod-12'],
  'Leaf Spot': ['prod-1', 'prod-2', 'prod-10', 'prod-6', 'prod-14'],
  'Rice Blast': ['prod-4', 'prod-5', 'prod-8', 'prod-10', 'prod-12'],
  'Corn Rust': ['prod-3', 'prod-4', 'prod-9', 'prod-12'],
  'Healthy': ['prod-9', 'prod-6', 'prod-11', 'prod-14'],
  'Tomato Triple Disease': ['prod-1', 'prod-2', 'prod-5', 'prod-6', 'prod-7', 'prod-12', 'prod-13'],
  'Chili Triple Disease': ['prod-5', 'prod-3', 'prod-4', 'prod-2', 'prod-8', 'prod-12', 'prod-13'],
  'Potato Triple Disease': ['prod-5', 'prod-1', 'prod-2', 'prod-7', 'prod-12', 'prod-13'],
  'Mango Triple Disease': ['prod-5', 'prod-3', 'prod-4', 'prod-2', 'prod-8', 'prod-12', 'prod-13'],
  'Tomato Multi-Disease': ['prod-1', 'prod-2', 'prod-5', 'prod-6', 'prod-7', 'prod-12', 'prod-13'],
  'Mango Multi-Disease': ['prod-3', 'prod-4', 'prod-5', 'prod-6', 'prod-12', 'prod-13'],
  'Chili Anthracnose': ['prod-5', 'prod-1', 'prod-6', 'prod-12', 'prod-13'],
  'Citrus Canker': ['prod-2', 'prod-8', 'prod-12', 'prod-13'],
  'Onion Purple Blotch': ['prod-1', 'prod-5', 'prod-6', 'prod-12'],
  'Grape Downy Mildew': ['prod-5', 'prod-2', 'prod-7', 'prod-12']
};

// Function to fetch products by disease name or multiple diseases
export const getProductsByDisease = (disease) => {
  if (Array.isArray(disease)) {
    const allIds = new Set();
    disease.forEach((d) => {
      const ids = diseaseProductsMapping[d] || [];
      ids.forEach((id) => allIds.add(id));
      allProducts.forEach((p) => {
        if (p.diseaseMatch.some((dm) => d.toLowerCase().includes(dm.toLowerCase()) || dm.toLowerCase().includes(d.toLowerCase()))) {
          allIds.add(p.id);
        }
      });
    });
    return allProducts.filter((product) => allIds.has(product.id));
  }

  const matchedIds =
    diseaseProductsMapping[disease] ||
    (disease && (disease.includes('Triple') || disease.includes('Multi')) ? diseaseProductsMapping['Tomato Triple Disease'] : null) ||
    diseaseProductsMapping['Healthy'];
  return allProducts.filter((product) => matchedIds.includes(product.id));
};

// Treatment bundles for 1-click kit purchasing
export const getTreatmentBundleByDisease = (disease) => {
  const isTriple = typeof disease === 'string' && (disease.includes('Triple') || disease.includes('3'));
  const isMulti = typeof disease === 'string' && (disease.includes('Multi') || disease.includes('Dual') || isTriple);
  const items = getProductsByDisease(disease);
  const coreItems = isTriple ? items.slice(0, 5) : (isMulti ? items.slice(0, 4) : items.slice(0, 3));
  const totalPrice = coreItems.reduce((sum, item) => sum + item.price, 0);
  const bundleDiscount = Math.round(totalPrice * (isTriple ? 0.20 : 0.15));
  const bundlePrice = totalPrice - bundleDiscount;

  let bundleName = `${disease} Comprehensive Treatment Kit`;
  if (isTriple) {
    if (disease.includes('Chili')) bundleName = 'Chili Triple-Action Rescue Bundle (Anthracnose + Mildew + Bacterial Spot)';
    else if (disease.includes('Potato')) bundleName = 'Potato Triple-Defense Tuber & Foliar Shield (Late Blight + Early Blight + Black Scurf)';
    else if (disease.includes('Mango')) bundleName = 'Mango Orchard Triple Shield Bundle (Anthracnose + Mildew + Black Spot)';
    else bundleName = 'Tomato Triple-Defense Care Package (Early Blight + Late Blight + Septoria Kit)';
  } else if (isMulti) {
    if (disease.includes('Mango')) bundleName = 'Mango Dual-Defense Orchard Kit (Anthracnose + Powdery Mildew)';
    else bundleName = 'Tomato Dual-Defense Treatment Package (Blight + Leaf Spot Eradicator Kit)';
  }

  return {
    id: `bundle-${typeof disease === 'string' ? disease.toLowerCase().replace(/\s+/g, '-') : 'multi'}`,
    name: bundleName,
    disease,
    items: coreItems,
    originalPrice: totalPrice,
    bundlePrice: bundlePrice,
    savings: bundleDiscount,
    estimatedDelivery: '1-2 Business Days (Express Farm Dispatch)'
  };
};

// Leading E-Commerce Agricultural Stores
export const ecommerceStores = [
  {
    name: 'Amazon India Agri',
    tagline: 'Fast delivery & widest selection',
    logo: '🛒',
    url: 'https://www.amazon.in/s?k=agricultural+supplies',
    badge: 'Pan-India 24-48h'
  },
  {
    name: 'BigHaat Agri Store',
    tagline: 'Direct farmer seeds & crop protection',
    logo: '🌾',
    url: 'https://www.bighaat.com',
    badge: '100% Genuine Agri'
  },
  {
    name: 'AgroStar India',
    tagline: 'Farmer advisory & doorstep chemicals',
    logo: '🚜',
    url: 'https://www.agrostar.in',
    badge: 'Farmer Trusted'
  },
  {
    name: 'IFFCO Bazar',
    tagline: 'Cooperative fertilizers & bio-agents',
    logo: '🌱',
    url: 'https://www.iffcobazar.in',
    badge: 'Govt Supported'
  },
  {
    name: 'AgriBegri',
    tagline: 'Discounted farm inputs & machinery',
    logo: '📦',
    url: 'https://agribegri.com',
    badge: 'Bulk Savings'
  },
  {
    name: 'Local Krishi Seva Kendra',
    tagline: 'Nearest agro-dealer in your taluk',
    logo: '🏬',
    url: 'https://www.google.com/maps/search/krishi+seva+kendra+near+me',
    badge: 'Same-day Pickup'
  }
];

// Product categories for the AgriStore page
export const productCategories = [
  { id: 'all', name: 'All Materials', icon: '🏪', count: allProducts.length },
  { id: 'fungicides', name: 'Fungicides & Chemicals', icon: '🧪', count: allProducts.filter(p => p.category === 'fungicides').length },
  { id: 'organic', name: 'Organic & Bio-Control', icon: '🌿', count: allProducts.filter(p => p.category === 'organic').length },
  { id: 'fertilizers', name: 'Fertilizers & Boosters', icon: '🌾', count: allProducts.filter(p => p.category === 'fertilizers').length },
  { id: 'equipment', name: 'Sprayers & Safety Gear', icon: '💨', count: allProducts.filter(p => p.category === 'equipment').length }
];
