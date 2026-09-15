# 🚀 AgriSense AI - Deployment & Running Guide

Complete guide to run AgriSense AI in production and development environments.

## 📋 Quick Reference

| Method | Time | Difficulty | Best For |
|--------|------|-----------|----------|
| Quick Start | 5 min | ⭐ Easy | Evaluation |
| Manual Setup | 15 min | ⭐⭐ Medium | Development |
| Docker | 10 min | ⭐⭐ Medium | Testing |
| Cloud Deploy | 30 min | ⭐⭐⭐ Hard | Production |

---

## 🟢 Method 1: Quick Start (Windows)

**Fastest way to get running!**

### Step 1: Install Node.js
- Download: https://nodejs.org/ (LTS version)
- Run installer, accept defaults
- Restart computer

### Step 2: Run Setup
1. Navigate to `agrisense-ai-complete` folder
2. Double-click `setup.bat`
3. Wait for installation to complete

### Step 3: Start Applications
Open Command Prompt twice:

**Window 1:**
```cmd
cd backend
npm run dev
```

**Window 2:**
```cmd
cd frontend
npm run dev
```

### Step 4: Open Browser
Navigate to: `http://localhost:3000`

**Status:**
```
✅ Backend: http://localhost:5000
✅ Frontend: http://localhost:3000
✅ Ready to use!
```

---

## 🔵 Method 2: Manual Setup (All Platforms)

**Complete control, works everywhere.**

### Prerequisites
```bash
node --version          # Should be v14+
npm --version          # Should be v6+
```

If not installed: https://nodejs.org/

### Backend Setup

```bash
cd backend

# 1. Install dependencies
npm install

# 2. Start server
npm run dev
```

Expected output:
```
🌱 AgriSense AI Backend running on http://localhost:5000
Environment: development
```

### Frontend Setup (New Terminal)

```bash
cd frontend

# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev
```

Expected output:
```
VITE v4.3.9  ready in 500 ms
➜  Local:   http://localhost:3000/
```

### Access Application
Open: `http://localhost:3000`

---

## 🟣 Method 3: Docker Deployment

**Best for consistency across environments.**

### Prerequisites
- Docker Desktop installed: https://www.docker.com/products/docker-desktop
- 2GB RAM available

### Quick Run

```bash
# Navigate to project
cd agrisense-ai-complete

# Start all services
docker-compose up --build
```

Expected output:
```
backend     | 🌱 AgriSense AI Backend running on port 5000
frontend    | Ready to accept connections
mongodb     | Waiting for connections on 27017
```

### Access
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **MongoDB**: localhost:27017

### Useful Docker Commands

```bash
# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Remove volumes
docker-compose down -v

# Rebuild images
docker-compose build --no-cache
```

---

## 🟠 Method 4: Cloud Deployment

### Deploy Backend to Heroku

```bash
# 1. Install Heroku CLI
# Download from: https://devcenter.heroku.com/articles/heroku-cli

# 2. Login
heroku login

# 3. Create app
cd backend
heroku create agrisense-ai-backend

# 4. Set environment
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your-secret-key

# 5. Deploy
git push heroku main

# 6. Check logs
heroku logs --tail
```

**Backend URL:** `https://agrisense-ai-backend.herokuapp.com`

### Deploy Frontend to Vercel

```bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Navigate to frontend
cd frontend

# 3. Deploy
vercel

# 4. Update .env with backend URL
# Edit .env: VITE_API_URL=https://agrisense-ai-backend.herokuapp.com/api
```

**Frontend URL:** `https://agrisense-ai.vercel.app`

### Deploy Frontend to Netlify

```bash
# 1. Build frontend
cd frontend
npm run build

# 2. Install Netlify CLI
npm install -g netlify-cli

# 3. Deploy
netlify deploy --prod --dir=dist
```

**Frontend URL:** `https://agrisense-ai.netlify.app`

### Production .env Setup

**Backend:**
```env
NODE_ENV=production
PORT=5000
FRONTEND_URL=https://your-frontend-url.com
JWT_SECRET=your-very-secret-key-change-this
DATABASE_URL=mongodb+srv://user:pass@cluster.mongodb.net/agrisense
HUGGINGFACE_API_KEY=your-key-if-using
```

**Frontend:**
```env
VITE_API_URL=https://your-backend-url.com/api
```

---

## 🟡 Production Checklist

Before deploying to production:

### Security
- [ ] Change JWT_SECRET to random 32-char string
- [ ] Change MongoDB password
- [ ] Enable HTTPS/SSL
- [ ] Setup CORS properly (FRONTEND_URL)
- [ ] Add rate limiting middleware
- [ ] Enable security headers

### Performance
- [ ] Setup CDN for static assets
- [ ] Enable caching
- [ ] Minify frontend assets (npm run build)
- [ ] Setup MongoDB indexes
- [ ] Monitor API response times

### Reliability
- [ ] Setup error logging (Sentry)
- [ ] Setup monitoring (New Relic, DataDog)
- [ ] Setup automated backups
- [ ] Create disaster recovery plan
- [ ] Setup uptime monitoring

### Operations
- [ ] Document deployment process
- [ ] Setup CI/CD pipeline
- [ ] Create runbooks for common issues
- [ ] Setup alerts for critical errors
- [ ] Train team on deployment

---

## 📊 Environment Variables

### Backend (.env)

| Variable | Default | Purpose |
|----------|---------|---------|
| NODE_ENV | development | Environment mode |
| PORT | 5000 | Server port |
| FRONTEND_URL | http://localhost:3000 | CORS origin |
| JWT_SECRET | agrisense-secret-key-2026 | Token signing key |
| DATABASE_URL | mongodb://localhost | MongoDB connection |
| HUGGINGFACE_API_KEY | - | Optional ML API key |

### Frontend (.env)

| Variable | Default | Purpose |
|----------|---------|---------|
| VITE_API_URL | http://localhost:5000/api | Backend API URL |

---

## 🔧 Configuration Files

### Docker Compose (docker-compose.yml)
- Services: backend, frontend, mongodb
- Ports: 5000 (backend), 3000 (frontend), 27017 (mongodb)
- Volume: mongodb_data for persistence
- Network: agrisense-network

### Backend Dockerfile
- Base: Node.js 18 Alpine
- Port: 5000
- Entry: node src/server.js

### Frontend Dockerfile
- Builder: Node.js 18 Alpine
- Production: Nginx Alpine
- Port: 80
- Entry: nginx -g daemon off

### Nginx Config (nginx.conf)
- Serves React app (SPA)
- Proxies /api requests to backend
- Caches static assets (1 year)

---

## 🧪 Testing Before Production

### Backend API Test
```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "status": "AgriSense AI Backend is running",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

### Frontend Load Test
```bash
# Navigate to http://localhost:3000
# Check browser console (F12) for errors
# Test all features
```

### Full Integration Test
1. Signup new account
2. Upload test image
3. View analysis
4. Switch language to Kannada
5. Edit profile
6. Logout and login
7. Check analysis history

---

## 📈 Scaling to Production

### Step 1: Add Persistence
```bash
# Setup MongoDB
npm install mongoose

# Update backend to use MongoDB
# See backend/README.md for details
```

### Step 2: Add Caching
```bash
# Add Redis
npm install redis

# Cache analysis results
# Cache user profiles
```

### Step 3: Add Monitoring
```bash
# Add Sentry for error tracking
npm install @sentry/node

# Add monitoring dashboard
# Setup alerts
```

### Step 4: Load Balancing
- Use Nginx as reverse proxy
- Run multiple backend instances
- Use Redis for session sharing
- Setup database replication

### Step 5: CDN Setup
- Upload frontend to CDN (Cloudflare, CloudFront)
- Cache static assets
- Enable compression
- Setup DNS

---

## 🐛 Troubleshooting Deployment

### Backend won't start

**Error: "Port 5000 already in use"**
```bash
# Windows: Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux: Kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

**Solution:** Change PORT in .env

### Frontend can't connect to backend

**Error: "Cannot POST /api/auth/login"**
- Check backend is running
- Check VITE_API_URL in .env
- Check CORS in backend
- Check firewall

**Solution:** Update API URL and restart frontend

### Docker won't build

**Error: "Cannot find module"**
```bash
# Clear cache and rebuild
docker-compose down -v
docker system prune
docker-compose build --no-cache
```

### Database connection failed

**Error: "connect ECONNREFUSED"**
- Check MongoDB is running
- Check DATABASE_URL in .env
- Check MongoDB credentials

**Solution:** Verify MongoDB setup

---

## 📝 Deployment Commands Reference

### Development
```bash
cd backend && npm run dev      # Start backend with auto-reload
cd frontend && npm run dev     # Start frontend with hot-reload
```

### Production Build
```bash
cd backend && npm start        # Start production backend
cd frontend && npm run build   # Build frontend for production
```

### Docker
```bash
docker-compose up              # Start all services
docker-compose up -d           # Start in background
docker-compose down            # Stop all services
docker-compose logs -f         # View logs
```

### Database (MongoDB)
```bash
mongoimport --collection users --file users.json
mongoexport --collection analyses --out backups/analyses.json
```

---

## 📞 Support & Troubleshooting

### Common Issues

| Issue | Solution |
|-------|----------|
| npm not found | Install Node.js from nodejs.org |
| Port in use | Change PORT in .env or kill process |
| Can't upload images | Check backend running, browser console |
| CORS errors | Update FRONTEND_URL in .env |
| Can't login | Create account first, verify credentials |
| Kannada text broken | Check browser encoding (UTF-8) |

### Debug Mode

**Backend:**
```bash
NODE_DEBUG=* npm run dev    # Verbose logging
DEBUG=agrisense:* npm start # Custom debug namespace
```

**Frontend:**
```bash
VITE_DEBUG=true npm run dev # Vite debug
```

### Get Help
- Read relevant README.md file
- Check browser console (F12)
- Check backend logs
- Open GitHub issue
- Contact support@agrisense-ai.com

---

## ✅ Deployment Verification Checklist

- [ ] Backend running on port 5000
- [ ] Frontend accessible on port 3000
- [ ] Can create account
- [ ] Can login
- [ ] Can upload image
- [ ] Analysis works
- [ ] Language switch works
- [ ] Profile edit works
- [ ] Analysis history displays
- [ ] Responsive design works on mobile
- [ ] No console errors
- [ ] API returns correct responses
- [ ] Database saving data (if using DB)
- [ ] Emails sending (if configured)
- [ ] Error handling works

---

## 🎯 What's Next

1. **Data Persistence** - Setup MongoDB
2. **Real AI** - Integrate ML model
3. **Storage** - Add Cloudinary
4. **Notifications** - Add email/SMS
5. **Mobile App** - React Native version
6. **Analytics** - User behavior tracking
7. **Admin Panel** - System management
8. **Scaling** - Multi-region deployment

---

**Ready to deploy? Choose your method above and follow the steps! 🚀**

For more details, see:
- QUICKSTART.md - Quick start guide
- INSTALL.md - Detailed setup
- PROJECT_STRUCTURE.md - Architecture overview
- backend/README.md - API documentation
- frontend/README.md - Frontend guide
