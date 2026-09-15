# 🌿 AgriSense AI

### AI-Powered Crop Disease Detection & Smart Agriculture Platform

AgriSense AI is a full-stack smart agriculture application that helps farmers detect crop diseases using images and receive treatment and irrigation recommendations in **English and Kannada**.

The system combines a **React.js frontend** with a **Node.js/Express REST API** and AI-powered crop analysis to provide farmers with a simple and accessible precision-agriculture solution.

---

## 🎯 Project Overview

AgriSense AI allows farmers to:

* 👤 Create and manage their account
* 🔐 Securely log in using JWT authentication
* 📷 Upload crop images
* 🌱 Select the crop type
* 🤖 Analyze crops using AI
* 🦠 Detect common crop diseases
* 📊 View disease confidence and severity
* 💊 Receive treatment recommendations
* 💧 Receive irrigation guidance
* 🌍 Use the application in English or Kannada
* 📜 Track previous crop analyses
* 📈 View farming statistics through a dashboard

---

## ✨ Key Features

### 🔐 User Authentication

* User registration
* Secure login
* JWT-based authentication
* Password hashing using bcrypt
* Protected API routes

### 📷 Crop Image Analysis

* Drag-and-drop image upload
* Crop type selection
* Image validation
* AI-powered disease analysis
* Confidence percentage
* Disease severity classification

### 🦠 Disease Detection

The current system supports diseases such as:

| Disease        | Severity | Type         |
| -------------- | -------- | ------------ |
| Early Blight   | High     | Fungal       |
| Powdery Mildew | Medium   | Fungal       |
| Leaf Spot      | Low      | Fungal       |
| Healthy        | None     | Disease-free |

### 🌍 Multilingual Support

The application supports:

* 🇬🇧 English
* 🇮🇳 Kannada (ಕನ್ನಡ)

Users can switch languages using the language toggle.

### 💊 Smart Recommendations

For detected diseases, the system provides:

* Disease information
* Treatment recommendations
* Irrigation guidance
* Severity information
* Recommendations in English
* Recommendations in Kannada

### 📊 Farmer Dashboard

The dashboard provides:

* Total analyses
* Healthy plant count
* Diseased plant count
* Recent analyses
* Disease statistics
* Quick image upload
* Detailed analysis results

---

# 🏗️ System Architecture

```text
                    ┌─────────────────────┐
                    │      Farmer         │
                    │  Mobile / Desktop   │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │   React Frontend    │
                    │                     │
                    │ React + Vite        │
                    │ React Router        │
                    │ Zustand             │
                    └──────────┬──────────┘
                               │
                         REST API / Axios
                               │
                               ▼
                    ┌─────────────────────┐
                    │ Node.js + Express   │
                    │      Backend        │
                    ├─────────────────────┤
                    │ Authentication      │
                    │ Analysis API        │
                    │ User API            │
                    └──────────┬──────────┘
                               │
                    ┌──────────┴──────────┐
                    ▼                     ▼
           ┌─────────────────┐   ┌─────────────────┐
           │   AI Analysis   │   │ User / History │
           │     Service     │   │     Storage     │
           └─────────────────┘   └─────────────────┘
```

---

# 📁 Project Structure

```text
agrisense-ai-complete/
│
├── backend/
│   ├── src/
│   │   ├── server.js
│   │   │
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   │
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   ├── analysis.js
│   │   │   └── user.js
│   │   │
│   │   └── services/
│   │       └── aiAnalysis.js
│   │
│   ├── package.json
│   ├── .env
│   └── README.md
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── AuthPage.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── Profile.jsx
│   │   │
│   │   ├── components/
│   │   │   ├── ImageUpload.jsx
│   │   │   └── AnalysisResult.jsx
│   │   │
│   │   ├── store/
│   │   │   └── authStore.js
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── i18n.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   ├── .env
│   └── README.md
│
└── README.md
```

---

# 🚀 Getting Started

## Prerequisites

Install the following before running the project:

* Node.js v14+
* npm
* Git

Check your versions:

```bash
node --version
npm --version
git --version
```

---

## 1. Clone the Repository

```bash
git clone <your-github-repository-url>

cd agrisense-ai-complete
```

---

# ⚙️ Backend Setup

Open a terminal:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:3000
JWT_SECRET=your-secret-key
HUGGINGFACE_API_KEY=optional
```

Start the development server:

```bash
npm run dev
```

Or:

```bash
npm start
```

Backend:

```text
http://localhost:5000
```

---

# 💻 Frontend Setup

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create `.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend:

```text
http://localhost:3000
```

Open the application in your browser.

---

# 📱 User Journey

```text
1. Create Account
       ↓
2. Login
       ↓
3. Open Dashboard
       ↓
4. Upload Crop Image
       ↓
5. Select Crop Type
       ↓
6. AI Analysis
       ↓
7. Disease Detection
       ↓
8. View Confidence & Severity
       ↓
9. Treatment Recommendation
       ↓
10. Irrigation Guidance
       ↓
11. Save Analysis History
```

---

# 🔐 API Documentation

## Authentication

### Signup

```http
POST /api/auth/signup
```

Example:

```json
{
  "name": "John Farmer",
  "email": "john@farm.com",
  "password": "pass123",
  "farmName": "Green Valley Farm",
  "phone": "9876543210"
}
```

### Login

```http
POST /api/auth/login
```

### Verify Token

```http
GET /api/auth/verify
```

---

## Crop Analysis

### Analyze Crop

```http
POST /api/analysis/analyze
```

### Analysis History

```http
GET /api/analysis/history
```

### Get Specific Analysis

```http
GET /api/analysis/analysis/:id
```

### Statistics

```http
GET /api/analysis/stats
```

---

## User

### Get Profile

```http
GET /api/user/profile
```

### Update Profile

```http
PUT /api/user/profile
```

---

# 🤖 AI Analysis

The crop analysis pipeline works as follows:

```text
Crop Image
    ↓
Image Upload
    ↓
Image Processing
    ↓
AI / ML Analysis
    ↓
Disease Prediction
    ↓
Confidence Score
    ↓
Severity Classification
    ↓
Treatment Recommendation
    ↓
Irrigation Recommendation
    ↓
Save Analysis
```

### Example Result

```json
{
  "disease": "Early Blight",
  "confidence": 94,
  "severity": "High",
  "treatment": "Apply appropriate fungicide and remove infected leaves.",
  "irrigation": "Avoid excessive moisture on leaves."
}
```

> **Important:** If the current implementation uses simulated/mock AI detection rather than a trained ML model, mention that clearly in the project. This makes the project description technically accurate.

---

# 🧰 Technology Stack

## Frontend

* React 18
* Vite
* React Router
* Zustand
* Axios
* HTML5
* CSS3

## Backend

* Node.js
* Express.js
* JWT
* bcrypt
* Axios
* Multer

## AI

* AI/ML disease classification service
* Optional Hugging Face integration

---

# 🧪 Testing

## Backend

```bash
cd backend

npm test
```

## Frontend

```bash
cd frontend

npm run lint
```

---

# 🧑‍🌾 Example Farmer Workflow

### Step 1 — Register

The farmer creates an account using:

* Name
* Email
* Password
* Farm name
* Phone number

### Step 2 — Upload Crop Image

The farmer uploads an image of an affected crop leaf.

### Step 3 — Select Crop

The farmer selects the appropriate crop type.

### Step 4 — AI Detection

The system analyzes the image and returns:

* Disease
* Confidence
* Severity

### Step 5 — Recommendations

The farmer receives:

* Treatment recommendations
* Irrigation guidance
* Disease information

### Step 6 — History

The result is saved so the farmer can review previous analyses.

---

# 📊 Dashboard

The dashboard displays:

```text
┌────────────────────────────────────────┐
│              FARM DASHBOARD             │
├────────────────────────────────────────┤
│                                        │
│  Total       Healthy      Diseased     │
│  Analysis     Plants       Plants      │
│                                        │
├────────────────────────────────────────┤
│                                        │
│       Upload New Crop Image            │
│                                        │
├────────────────────────────────────────┤
│                                        │
│          Recent Analyses               │
│                                        │
└────────────────────────────────────────┘
```

---

# 🔮 Future Enhancements

* [ ] Real TensorFlow/PyTorch disease model
* [ ] MongoDB database
* [ ] Cloudinary image storage
* [ ] Weather API integration
* [ ] Fertilizer recommendations
* [ ] Crop growth monitoring
* [ ] Mobile application using React Native
* [ ] Push notifications
* [ ] Admin dashboard
* [ ] Batch image analysis
* [ ] PDF disease reports
* [ ] Multi-crop comparison
* [ ] Voice-based farmer assistant
* [ ] Offline support
* [ ] More Indian regional languages

---

# 🌱 SDG Alignment

AgriSense AI contributes to the following **United Nations Sustainable Development Goals**:

### 🌾 SDG 2 — Zero Hunger

Early crop disease detection can help reduce crop losses and improve agricultural productivity.

### ♻️ SDG 12 — Responsible Consumption and Production

Smart treatment and irrigation recommendations can encourage efficient use of agricultural resources.

### 🌍 SDG 13 — Climate Action

Optimized irrigation and farming practices can contribute to more efficient resource usage.

---

# 🔒 Security

The application implements:

* JWT authentication
* Password hashing using bcrypt
* Protected API routes
* Environment variables for secrets
* Input validation
* Image upload validation

> Never commit your real `.env` file or API keys to GitHub.

Add this to `.gitignore`:

```gitignore
node_modules/
.env
dist/
uploads/
```

---

# 📸 Screenshots

Add screenshots of the main application here:

### 🔐 Login / Signup

```text
Add screenshot here
```

### 📊 Farmer Dashboard

```text
Add screenshot here
```

### 📷 Crop Image Upload

```text
Add screenshot here
```

### 🦠 Disease Detection Result

```text
Add screenshot here
```

### 🌍 Kannada Interface

```text
Add screenshot here
```

---

# 🧑‍💻 GitHub Setup

```bash
git init

git add .

git commit -m "Initial commit - AgriSense AI"

git branch -M main

git remote add origin <your-github-repository-url>

git push -u origin main
```

---

# 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature/AmazingFeature
```

3. Commit your changes

```bash
git commit -m "Add AmazingFeature"
```

4. Push the branch

```bash
git push origin feature/AmazingFeature
```

5. Open a Pull Request

---

# 📄 License

This project is licensed under the **MIT License**.

You are free to use, modify, and distribute this project according to the terms of the license.

---

# 👨‍💻 Author

**AgriSense AI Team**

Building smarter agriculture through AI-powered crop disease detection.

---

# 📞 Support

For issues, questions, or feedback:

* Open an issue on GitHub
* Contact the project team

---

## 🌾 Happy Farming!

**AgriSense AI — Detect Early. Treat Smart. Grow Better.**

Built with ❤️ for farmers worldwide.
