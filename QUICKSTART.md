# AgriSense AI - Quick Start Guide

Get AgriSense AI running in 5 minutes!

## Option 1: Automatic Setup (Windows)

1. Download and install **Node.js** from https://nodejs.org/
2. Navigate to project folder
3. Double-click **setup.bat**
4. Follow prompts (will install dependencies automatically)
5. After setup completes, open two terminal windows:

**Terminal 1:**
```
cd backend
npm run dev
```

**Terminal 2:**
```
cd frontend
npm run dev
```

6. Open http://localhost:3000 in browser

---

## Option 2: Manual Setup (All Platforms)

### Step 1: Install Node.js
- Download: https://nodejs.org/ (LTS version)
- Install and restart computer

### Step 2: Open Project Folder
```bash
cd agrisense-ai-complete
```

### Step 3: Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### Step 4: Run Applications

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### Step 5: Access Application
Open browser: **http://localhost:3000**

---

## Option 3: Docker (Advanced)

Requires Docker installed.

### Build & Run
```bash
docker-compose up --build
```

Access: **http://localhost:3000**

---

## First Time User

### Create Account
1. Click "Sign Up" tab
2. Enter details:
   - **Name**: Your name
   - **Email**: Any email
   - **Password**: Min 6 characters
   - **Farm Name**: Your farm
   - **Phone**: Your number
3. Click "Sign Up"

### Test Features
1. **Upload Image**: Click upload area, select any image
2. **Analyze**: Select crop type → Click "Analyze"
3. **View Results**: See disease detection & recommendations
4. **Switch Language**: Click language button (top right)
5. **View Profile**: Click Profile → See your details

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| "npm not found" | Install Node.js from nodejs.org |
| Port 5000/3000 in use | Close other applications or change port in .env |
| Images won't upload | Restart backend, check browser console |
| Can't login | Create account first via signup |
| CORS errors | Verify backend running on 5000, frontend on 3000 |

---

## What's Running

| Service | URL | Purpose |
|---------|-----|---------|
| Frontend | http://localhost:3000 | React app |
| Backend | http://localhost:5000 | Express API |
| API Base | http://localhost:5000/api | REST endpoints |

---

## Key Features to Try

✅ **User Auth** - Signup/Login with email
✅ **Image Upload** - Drag & drop interface
✅ **AI Analysis** - Disease detection
✅ **Bilingual** - English & Kannada
✅ **Dashboard** - Stats & history
✅ **Profile** - Edit farm details

---

## File Structure

```
backend/
  src/
    server.js          ← Start here
    routes/
      auth.js          ← Login/Signup
      analysis.js      ← Image analysis
      user.js          ← Profile

frontend/
  src/
    main.jsx           ← Start here
    pages/
      AuthPage.jsx     ← Login screen
      Dashboard.jsx    ← Main screen
      Profile.jsx      ← Profile screen
    components/
      ImageUpload.jsx  ← Upload logic
      AnalysisResult.jsx ← Results
    i18n.js            ← Kannada/English
```

---

## Next Steps After Setup

1. Explore the dashboard
2. Upload a crop image
3. Try different crop types
4. Switch to Kannada language
5. Check analysis history
6. Edit your profile
7. Read full documentation

---

## Need Help?

- **Installation Issues**: See `INSTALL.md`
- **API Details**: Check `backend/README.md`
- **Frontend Setup**: Check `frontend/README.md`
- **Full Project Info**: Check main `README.md`

---

**Ready to start? Run setup.bat or follow Option 2 above! 🌿**
