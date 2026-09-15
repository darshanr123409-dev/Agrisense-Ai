# AgriSense AI - Complete Full-Stack Application

🌿 **AI-powered crop disease detection system** for modern agriculture. Built with Node.js/Express backend and React.js frontend.

## 🎯 Project Overview

AgriSense AI brings **precision agriculture** to every farmer's phone. Upload a crop photo, get instant AI-powered disease detection with multilingual treatment recommendations (English & Kannada).

### Key Features

✅ **User Authentication** - Secure JWT-based login & signup
✅ **Image Upload & Analysis** - Drag & drop interface with real-time AI processing
✅ **Disease Detection** - Early Blight, Powdery Mildew, Leaf Spot, and more
✅ **Multilingual Support** - Full English & Kannada interfaces
✅ **Smart Recommendations** - Treatment & irrigation guidance
✅ **Analysis History** - Track all crop analyses
✅ **Farm Dashboard** - Statistics and insights
✅ **Responsive Design** - Mobile, tablet, and desktop optimized

## 🏗️ Project Structure

```
agrisense-ai-complete/
├── backend/                          # Node.js/Express REST API
│   ├── src/
│   │   ├── server.js                # Express app entry
│   │   ├── middleware/
│   │   │   └── auth.js              # JWT authentication
│   │   ├── routes/
│   │   │   ├── auth.js              # Login/Signup endpoints
│   │   │   ├── analysis.js          # Analysis endpoints
│   │   │   └── user.js              # Profile endpoints
│   │   └── services/
│   │       └── aiAnalysis.js        # AI detection logic
│   ├── package.json
│   ├── .env
│   └── README.md
│
└── frontend/                         # React.js SPA
    ├── src/
    │   ├── pages/
    │   │   ├── AuthPage.jsx         # Login/Signup
    │   │   ├── Dashboard.jsx        # Main dashboard
    │   │   └── Profile.jsx          # User profile
    │   ├── components/
    │   │   ├── ImageUpload.jsx      # Image upload
    │   │   └── AnalysisResult.jsx   # Results display
    │   ├── store/
    │   │   └── authStore.js         # Zustand state
    │   ├── services/
    │   │   └── api.js               # API client
    │   ├── i18n.js                  # Translations
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    ├── vite.config.js
    ├── package.json
    ├── .env
    └── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js v14+
- npm or yarn
- Git

### 1. Clone & Navigate

```bash
cd agrisense-ai-complete
```

### 2. Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Start development server
npm run dev
# or npm start for production
```

Backend runs on `http://localhost:5000`

### 3. Setup Frontend (New Terminal)

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend runs on `http://localhost:3000`

### 4. Open in Browser

Navigate to `http://localhost:3000` and start using AgriSense AI!

## 📱 User Journey

1. **Sign Up** - Create account with email, password, farm name
2. **Login** - Secure JWT authentication
3. **Upload Image** - Drag & drop or select crop photo
4. **Select Crop Type** - Choose from 6 common crops
5. **AI Analysis** - Instant disease detection (< 3 seconds)
6. **Get Recommendations** - Treatment & irrigation guidance in your language
7. **Track History** - View all past analyses on dashboard

## 🔐 API Endpoints

### Authentication
```
POST   /api/auth/signup        - Register new user
POST   /api/auth/login         - Login user
GET    /api/auth/verify        - Verify JWT token
```

### Analysis
```
POST   /api/analysis/analyze   - Analyze crop image
GET    /api/analysis/history   - Get user's history
GET    /api/analysis/analysis/:id - Get specific analysis
GET    /api/analysis/stats     - Get user statistics
```

### User
```
GET    /api/user/profile       - Get user profile
PUT    /api/user/profile       - Update profile
```

## 🌍 Multilingual Support

All UI elements supported in:
- 🇬🇧 **English** - Default language
- 🇮🇳 **Kannada** (ಕನ್ನಡ) - Regional support

Switch anytime with language toggle button!

## 🤖 AI Features

### Disease Detection
- **Early Blight** (High severity) - Fungal disease
- **Powdery Mildew** (Medium severity) - Fungal coating
- **Leaf Spot** (Low severity) - Minor spots
- **Healthy** (No action) - Disease-free plants

Each with:
- Confidence percentage (80-99%)
- Treatment recommendations (EN & KN)
- Irrigation guidance (EN & KN)
- Severity levels

### How It Works
1. Image uploaded as base64
2. Analyzed by ML model
3. Disease identified with confidence
4. Recommendations generated based on disease database
5. Results stored in user history

## 📊 Dashboard Features

- **Statistics** - Total analyses, healthy vs diseased plants
- **Recent Analyses** - Latest 5 analysis results
- **Quick Upload** - Easy image selection
- **Analysis Details** - Full treatment & irrigation info

## 🔧 Configuration

### Backend (.env)
```
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:3000
JWT_SECRET=your-secret-key
HUGGINGFACE_API_KEY=optional
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

## 📚 Technology Stack

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Axios** - HTTP client
- **Multer** - File upload handling

### Frontend
- **React 18** - UI Framework
- **Vite** - Build tool
- **React Router** - Navigation
- **Zustand** - State management
- **Axios** - HTTP client
- **CSS3** - Responsive styling

## 🧪 Testing

### Test Backend
```bash
cd backend
npm test
```

### Test Frontend
```bash
cd frontend
npm run lint
```

### Manual Testing

**Create Account:**
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Farmer",
    "email": "john@farm.com",
    "password": "pass123",
    "farmName": "Green Valley Farm",
    "phone": "9876543210"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "john@farm.com", "password": "pass123"}'
```

## 🌟 Future Enhancements

- [ ] Real ML model integration (TensorFlow/PyTorch)
- [ ] MongoDB database for persistence
- [ ] Cloudinary cloud storage for images
- [ ] Mobile app (React Native)
- [ ] Real-time notifications
- [ ] Weather API integration
- [ ] Crop growth tracking
- [ ] Fertilizer recommendations
- [ ] Admin dashboard
- [ ] Batch analysis
- [ ] PDF report generation
- [ ] Multi-crop comparison

## 📄 License

MIT License - Feel free to use for educational and commercial purposes.

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 👨‍💻 Author

**AgriSense AI Team**
- Building smarter agriculture for SDG 2: Zero Hunger

## 📞 Support

For issues, questions, or feedback:
- Open GitHub issue
- Contact: support@agrisense-ai.com

## 🎯 SDG Alignment

This project supports:
- **SDG 2: Zero Hunger** - Reducing crop loss through early disease detection
- **SDG 12: Responsible Consumption** - Sustainable farming practices
- **SDG 13: Climate Action** - Optimized resource usage

---

**Happy Farming! 🌾**

Built with ❤️ for farmers worldwide.
#   A g r i s e n s e - A i  
 