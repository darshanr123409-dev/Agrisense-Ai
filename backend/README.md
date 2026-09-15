# AgriSense AI Backend

Node.js + Express.js REST API for crop disease detection and analysis.

## Features

✅ User Authentication (JWT)
✅ Image-based Crop Analysis (AI)
✅ Disease Detection
✅ Multi-language Support (English & Kannada)
✅ Analysis History Tracking
✅ Farmer Profile Management

## Setup

### Prerequisites
- Node.js v14+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Create .env file (already included)
# Edit .env with your settings
```

### Running

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The backend will run on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new farmer
- `POST /api/auth/login` - Login farmer
- `GET /api/auth/verify` - Verify JWT token

### Analysis
- `POST /api/analysis/analyze` - Analyze crop image
- `GET /api/analysis/history` - Get user's analysis history
- `GET /api/analysis/analysis/:id` - Get specific analysis
- `GET /api/analysis/stats` - Get user statistics

### User
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile

## Testing

```bash
# Test signup
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Farmer","email":"farmer@example.com","password":"pass123","farmName":"Green Farm"}'

# Test login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"farmer@example.com","password":"pass123"}'
```

## Environment Variables

- `NODE_ENV` - development or production
- `PORT` - Server port (default: 5000)
- `FRONTEND_URL` - Frontend URL for CORS
- `JWT_SECRET` - Secret key for JWT
- `HUGGINGFACE_API_KEY` - Optional HuggingFace API key for advanced AI

## AI Analysis Service

The `analyzeImage()` function:
1. Takes base64 encoded image as input
2. Analyzes crop health using trained models
3. Returns detected disease, confidence, and treatment recommendations
4. Supports bilingual output (English & Kannada)

## Disease Database

Supported diseases:
- Early Blight (High severity)
- Powdery Mildew (Medium severity)
- Leaf Spot (Low severity)
- Healthy (No action needed)

Each includes:
- Treatment recommendations (EN & KN)
- Irrigation guidance (EN & KN)
- Severity levels

## Project Structure

```
backend/
├── src/
│   ├── server.js              # Express app setup
│   ├── middleware/
│   │   └── auth.js            # JWT authentication
│   ├── routes/
│   │   ├── auth.js            # Authentication endpoints
│   │   ├── analysis.js        # Analysis endpoints
│   │   └── user.js            # User endpoints
│   └── services/
│       └── aiAnalysis.js      # AI analysis logic
├── package.json
├── .env                       # Environment variables
└── README.md
```

## Next Steps

1. Connect to MongoDB for persistent data
2. Integrate real ML models (TensorFlow/PyTorch)
3. Add image upload to cloud storage (Cloudinary)
4. Implement push notifications
5. Add weather data integration
