# 🌿 AgriSense AI

### AI-Powered Crop Disease Detection & Smart Agriculture Platform

AgriSense AI is a full-stack smart agriculture application that helps farmers detect crop diseases using images and receive treatment and irrigation recommendations in **English and Kannada**.

The platform combines a React.js frontend, Node.js/Express REST API, and AI-powered crop analysis to provide farmers with an accessible precision-agriculture solution.

---

## 🎯 Project Overview

AgriSense AI helps farmers:

- Create and manage accounts.
- Securely log in using JWT authentication.
- Upload crop images.
- Select crop types.
- Analyze crops using AI.
- Detect common crop diseases.
- View disease confidence and severity.
- Receive treatment recommendations.
- Get irrigation guidance.
- Use the application in English or Kannada.
- Track previous crop analyses.
- View farming statistics through a dashboard.

## ✨ Key Features

### 🔐 User Authentication
- User registration and login.
- JWT-based authentication.
- Password hashing using bcrypt.
- Protected API routes.

### 📷 Crop Image Analysis
- Drag-and-drop image upload.
- Crop type selection.
- Image validation.
- AI-powered disease analysis.
- Confidence percentage.
- Disease severity classification.

### 🦠 Disease Detection

The system supports disease categories such as:

| Disease | Severity | Type |
|---|---|---|
| Early Blight | High | Fungal |
| Powdery Mildew | Medium | Fungal |
| Leaf Spot | Low | Fungal |
| Healthy | None | Disease-free |

### 🌍 Multilingual Support
- English 🇬🇧
- Kannada 🇮🇳 (ಕನ್ನಡ)

Users can switch languages using the language toggle.

### 💊 Smart Recommendations
- Disease information.
- Treatment recommendations.
- Irrigation guidance.
- Severity information.
- Recommendations in English and Kannada.

### 📊 Farmer Dashboard
- Total analyses.
- Healthy and diseased plant counts.
- Recent analyses.
- Disease statistics.
- Quick image upload.
- Detailed analysis results.

### 🛡️ Admin Dashboard
- Administrator login.
- Protected admin access.
- Administrative dashboard.

---

## 🏗️ System Architecture

```text
             FARMER
                |
                v
         REACT FRONTEND
          (React + Vite)
                |
             REST API
                |
                v
       NODE.JS + EXPRESS
             BACKEND
                |
       +--------+--------+
       |                 |
       v                 v
  AI ANALYSIS       AUTHENTICATION
    SERVICE          & USER DATA
```

---

## 📁 Project Structure

```text
agrisense-ai-complete/
│
├── backend/
│   ├── src/
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   ├── analysis.js
│   │   │   ├── admin.js
│   │   │   └── user.js
│   │   ├── services/
│   │   │   └── aiAnalysis.js
│   │   └── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── store/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── i18n.js
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── .env
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/darshanr123409-dev/Agrisense-Ai.git

cd Agrisense-Ai
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file using the following configuration:

```env
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:3000
JWT_SECRET=your-secret-key
HUGGINGFACE_API_KEY=your-api-key
```

Use the actual configuration required by your application. Never commit real secrets.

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

Open the local URL printed by Vite in your terminal.

---

## 🔐 API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/verify` | Verify authentication |

### Crop Analysis

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/analysis/analyze` | Analyze crop image |
| GET | `/api/analysis/history` | View analysis history |
| GET | `/api/analysis/analysis/:id` | Get analysis details |
| GET | `/api/analysis/stats` | View statistics |

### User

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/user/profile` | Get profile |
| PUT | `/api/user/profile` | Update profile |

*Refer to the actual backend routes for the final endpoint list.*

---

## 🤖 AI Analysis Workflow

1. Farmer uploads a crop image.
2. The image is submitted to the backend.
3. The AI analysis service processes the image.
4. Disease classification and confidence are generated.
5. Treatment and irrigation recommendations are provided.
6. Results are displayed in the frontend.
7. Analysis history is maintained where supported by the backend.

---

## 🧪 Testing

### Backend

```bash
cd backend
npm test
```

### Frontend

```bash
cd frontend
npm run lint
```

Run these commands if the corresponding scripts are configured in `package.json`.

---

## 🛠️ Technology Stack

### Frontend
- React 18
- Vite
- React Router
- Zustand
- Axios
- CSS3

### Backend
- Node.js
- Express.js
- JWT Authentication
- Bcrypt
- Axios
- Multer

---

## 🌱 Sustainable Development Goals

AgriSense AI supports:

- **SDG 2 – Zero Hunger:** Reducing crop losses through early disease detection.
- **SDG 12 – Responsible Consumption:** Supporting sustainable farming practices.
- **SDG 13 – Climate Action:** Encouraging efficient resource usage.

---

## 🤝 Contributing

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push your branch.
5. Open a Pull Request.

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**AgriSense AI Team**

Building smarter agriculture for farmers worldwide.

---

**Happy Farming! 🌾**

Built with ❤️ for farmers worldwide.