# AgriSense AI - Installation & Setup Guide

Complete step-by-step guide to run AgriSense AI on your system.

## System Requirements

- **Node.js**: v14 or higher ([Download](https://nodejs.org/))
- **npm**: Comes with Node.js
- **Git**: For cloning repository (optional)
- **RAM**: Minimum 2GB
- **Disk Space**: Minimum 500MB

## Step 1: Install Node.js

### Windows
1. Visit https://nodejs.org/
2. Download the LTS (Long Term Support) version
3. Run the installer
4. Accept license and default settings
5. Restart your computer

### macOS
```bash
brew install node
```

### Linux (Ubuntu/Debian)
```bash
sudo apt update
sudo apt install nodejs npm
```

### Verify Installation
Open terminal/command prompt and run:
```bash
node --version
npm --version
```

You should see version numbers (e.g., v18.12.0, 8.19.2)

## Step 2: Setup Project

### Navigate to Project
```bash
cd agrisense-ai-complete
```

### Automatic Setup (Windows)
Double-click `setup.bat` and follow the prompts.

### Manual Setup (All Platforms)

#### Backend Setup
```bash
cd backend
npm install
```

#### Frontend Setup
```bash
cd frontend
npm install
```

## Step 3: Configure Environment

### Backend Configuration
File: `backend/.env`
- Already pre-configured
- No changes needed for local development
- Update `FRONTEND_URL` if frontend runs on different port

### Frontend Configuration
File: `frontend/.env`
- Already pre-configured
- No changes needed for local development
- Update `VITE_API_URL` if backend runs on different port

## Step 4: Run the Application

### Start Backend

Open Terminal/Command Prompt #1:
```bash
cd backend
npm run dev
```

You should see:
```
🌱 AgriSense AI Backend running on http://localhost:5000
Environment: development
```

### Start Frontend

Open Terminal/Command Prompt #2:
```bash
cd frontend
npm run dev
```

You should see:
```
VITE v4.3.9  ready in 500 ms

➜  Local:   http://localhost:3000/
➜  Press h to show help
```

### Open in Browser

Navigate to: **http://localhost:3000**

## Step 5: Create Account & Test

### Sign Up
1. Click on "Sign Up" tab
2. Fill in details:
   - **Name**: Your name
   - **Email**: Any email (e.g., farmer@example.com)
   - **Password**: Any password (min 6 characters)
   - **Farm Name**: Your farm name
   - **Phone**: Your phone number

3. Click "Sign Up"

### Login
Use the credentials you just created

### Test Image Upload
1. Click "Upload Crop Image"
2. Select any image from your computer
3. Choose crop type (Tomato, Potato, etc.)
4. Click "Analyze"
5. View results!

## Troubleshooting

### Issue: "npm: command not found"
**Solution**: Node.js/npm not installed. Download from https://nodejs.org/

### Issue: Port 5000/3000 already in use
**Solution**: 
- Backend: Edit `backend/.env` and change PORT
- Frontend: Edit `frontend/vite.config.js` and change port

### Issue: "Cannot find module"
**Solution**: Run `npm install` in both backend and frontend directories

### Issue: CORS errors in browser
**Solution**: 
- Ensure backend is running on port 5000
- Check `FRONTEND_URL` in `backend/.env`
- Restart both applications

### Issue: Images not uploading
**Solution**: 
- Verify backend is running
- Check browser console for errors
- Ensure image is valid format (PNG, JPG, etc)

### Issue: Can't connect to database
**Solution**: 
- Current version uses in-memory storage (no database needed)
- Data resets when backend restarts
- To persist data, setup MongoDB (advanced)

## Development Tips

### Hot Reload
- Frontend: Changes auto-reload (Vite)
- Backend: Changes auto-reload (nodemon)

### Debug Console Errors
- Open browser: Press F12
- Go to Console tab
- See error messages

### API Testing
Use tools like Postman to test endpoints:
1. Download [Postman](https://www.postman.com/downloads/)
2. Create request to `http://localhost:5000/api/...`
3. Add JWT token to Authorization header

### Development Commands

Backend:
```bash
npm run dev      # Development mode
npm start        # Production mode
npm test         # Run tests
```

Frontend:
```bash
npm run dev      # Development mode
npm run build    # Create production build
npm run preview  # Preview production build
npm run lint     # Check code quality
```

## Production Deployment

### Build Production Files

#### Backend
```bash
cd backend
npm start
```

#### Frontend
```bash
cd frontend
npm run build
```

Creates `dist/` folder with optimized files.

### Deploy to Cloud

**Backend (Heroku)**
```bash
heroku login
heroku create agrisense-ai-backend
git push heroku main
```

**Frontend (Vercel)**
```bash
npm install -g vercel
vercel
```

**Frontend (Netlify)**
```bash
npm install -g netlify-cli
netlify deploy --prod
```

## Database Setup (Optional)

For production with MongoDB:

1. Create MongoDB Atlas account: https://www.mongodb.com/
2. Update `backend/.env`:
```
DATABASE_URL=mongodb+srv://username:password@cluster.mongodb.net/agrisense
```
3. Restart backend

## Next Steps

1. Explore the dashboard
2. Upload and analyze images
3. Customize disease database
4. Integrate real ML models
5. Add more languages
6. Deploy to cloud
7. Share with farmers

## Support & Resources

- **Documentation**: See README.md files
- **Issues**: Check GitHub Issues
- **Questions**: Open Discussions

## Project Files

```
agrisense-ai-complete/
├── backend/          # Express.js API
├── frontend/         # React.js App
├── README.md         # Project overview
├── INSTALL.md        # This file
└── setup.bat         # Windows setup script
```

## Contacts

- **GitHub**: [AgriSense-AI](https://github.com/agrisense-ai)
- **Email**: support@agrisense-ai.com
- **Website**: https://agrisense-ai.com

---

**Happy Farming! 🌾**

Need help? Check the troubleshooting section or open an issue on GitHub.
