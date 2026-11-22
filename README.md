# 🌿 AgriSense AI

### AI-Powered Crop Disease Detection & Smart Agriculture Platform

AgriSense AI is a full-stack smart agriculture application that helps farmers detect crop diseases using images and receive AI-powered treatment and irrigation recommendations.

The platform combines a React.js frontend, Node.js/Express REST API, and AI-powered crop analysis to provide an accessible precision-agriculture solution.

## 🎯 Project Overview

AgriSense AI allows farmers to:

- Create and manage accounts
- Securely log in using JWT authentication
- Upload crop images
- Select crop types
- Analyze crops using AI
- Detect common crop diseases
- View disease confidence and severity
- Receive treatment recommendations
- Get irrigation guidance
- Use the application in English and Kannada
- Track previous crop analyses
- View farming statistics through a dashboard

## ✨ Key Features

### 🔐 User Authentication
- User registration and login
- JWT-based authentication
- Password hashing using bcrypt
- Protected API routes

### 📷 Crop Image Analysis
- Drag-and-drop image upload
- Crop type selection
- Image validation
- AI-powered disease analysis
- Confidence percentage
- Disease severity classification

### 🦠 Disease Detection

| Disease | Severity | Type |
|---|---|---|
| Early Blight | High | Fungal |
| Powdery Mildew | Medium | Fungal |
| Leaf Spot | Low | Fungal |
| Healthy | None | Disease-free |

### 🌍 Multilingual Support

- 🇬🇧 English
- 🇮🇳 Kannada (ಕನ್ನಡ)

### 💊 Smart Recommendations
- Disease information
- Treatment recommendations
- Irrigation guidance
- Severity information
- Multilingual recommendations

### 📊 Farmer Dashboard
- Total analyses
- Healthy plant count
- Diseased plant count
- Recent analyses
- Disease statistics
- Quick image upload
- Detailed analysis results

## 🏗️ System Architecture

```text
Farmer (Mobile / Desktop)
          |
          v
    React Frontend
    React + Vite
    React Router
    Zustand
          |
          v
       REST API
          |
          v
   Node.js + Express
       Backend
          |
     +----+-----+
     |          |
     v          v
 AI Analysis  User / History
   Service      Storage
```

## 📁 Project Structure

```text
agrisense-ai-complete/
│
├── backend/
│   ├── src/
│   │   ├── server.js
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   ├── analysis.js
│   │   │   ├── admin.js
│   │   │   └── user.js
│   │   └── services/
│   │       └── aiAnalysis.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── store/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── i18n.js
│   ├── index.html
│   └── package.json
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js
- npm
- Git

### 1. Clone Repository

```bash
git clone https://github.com/darshanr123409-dev/Agrisense-Ai.git
cd Agrisense-Ai
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:3000
JWT_SECRET=your-secret-key
HUGGINGFACE_API_KEY=your-api-key
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a frontend `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 🔐 API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/verify` | Verify JWT |

### Analysis

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/analysis/analyze` | Analyze crop image |
| GET | `/api/analysis/history` | Get analysis history |
| GET | `/api/analysis/stats` | Get statistics |

## 🤖 AI Features

The application supports crop disease identification, confidence scoring, severity classification, treatment recommendations, and irrigation guidance.

Actual AI model performance depends on the configured analysis service.

## 🧪 Testing

Backend:

```bash
cd backend
npm test
```

Frontend:

```bash
cd frontend
npm run lint
```

## 📚 Technology Stack

**Frontend**
- React 18
- Vite
- React Router
- Zustand
- Axios
- CSS3

**Backend**
- Node.js
- Express.js
- JWT
- Bcrypt
- Axios
- Multer

## 🤝 Contributing

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push your branch.
5. Open a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**AgriSense AI Team**

Building smarter agriculture for SDG 2: Zero Hunger.

## 🎯 SDG Alignment

- SDG 2: Zero Hunger
- SDG 12: Responsible Consumption
- SDG 13: Climate Action

---

**Happy Farming! 🌾**

Built with ❤️ for farmers worldwide.
