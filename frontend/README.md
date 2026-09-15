# AgriSense AI Frontend

Modern React.js application for smart crop disease detection and analysis.

## Features

✅ User Authentication (Login/Signup)
✅ Real-time Crop Image Analysis
✅ Multi-language Support (English & Kannada)
✅ Responsive Design
✅ Analysis History & Statistics
✅ Farmer Profile Management
✅ Disease Detection with Treatment Recommendations

## Tech Stack

- **React 18** - UI Framework
- **Vite** - Build tool
- **Zustand** - State management
- **Axios** - HTTP client
- **React Router** - Navigation
- **CSS3** - Responsive styling

## Setup

### Prerequisites
- Node.js v14+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Create .env file (already included)
# Update VITE_API_URL if backend is on different port
```

### Running Development Server

```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

### Build for Production

```bash
npm run build
```

This creates optimized build in `dist/` folder.

## Project Structure

```
frontend/
├── src/
│   ├── pages/
│   │   ├── AuthPage.jsx       # Login/Signup
│   │   ├── Dashboard.jsx      # Main dashboard
│   │   └── Profile.jsx        # User profile
│   ├── components/
│   │   ├── ImageUpload.jsx    # Image upload & preview
│   │   └── AnalysisResult.jsx # Result display
│   ├── store/
│   │   └── authStore.js       # Zustand auth state
│   ├── services/
│   │   └── api.js             # API calls
│   ├── i18n.js                # Translations (EN & KN)
│   ├── App.jsx                # Main app component
│   └── main.jsx               # Entry point
├── index.html
├── vite.config.js
├── package.json
├── .env                       # Environment variables
└── README.md
```

## Key Features Explained

### Authentication
- Secure JWT-based authentication
- Login & Signup with farm details
- Token stored in localStorage
- Auto-redirect to login if not authenticated

### Image Upload & Analysis
- Drag & drop image upload
- Base64 encoding for API transmission
- Real-time AI analysis
- Crop type selection (Tomato, Potato, Rice, Corn, Wheat, Generic)
- Field naming for organization

### Multi-language Support
- Full Kannada (ಕನ್ನಡ) translations
- One-click language switching
- Persistent language preference
- All UI elements translated

### Results Display
- Disease name with confidence percentage
- Severity levels (High, Medium, Low, None)
- Treatment recommendations in selected language
- Irrigation guidance
- Analysis timestamp

### Dashboard Statistics
- Total analyses count
- Healthy vs diseased plants
- Recent analysis history
- Quick stats overview

### Profile Management
- View farmer details
- Edit name, phone, farm name
- Profile persistence
- Update notifications

## API Integration

Frontend communicates with backend at:
- Base URL: `http://localhost:5000/api`
- Authentication: JWT Bearer tokens

### Example API Call

```javascript
// Login
POST /api/auth/login
Body: { email, password }
Response: { token, user }

// Analyze Image
POST /api/analysis/analyze
Headers: { Authorization: 'Bearer {token}' }
Body: { imageData, cropType, fieldName }
Response: { analysis }
```

## Styling

The app uses a custom CSS-in-HTML approach with:
- Modern gradient colors (#063f35 theme)
- Responsive grid layouts
- Smooth animations
- Mobile-first design
- Accessibility-friendly styling

## State Management (Zustand)

```javascript
useAuthStore() provides:
- token
- user
- isAuthenticated
- language
- setAuth()
- logout()
- setLanguage()
- setUser()
```

## Translations (i18n)

All strings are in `src/i18n.js`:
- 60+ translatable strings
- English & Kannada
- Easy to add more languages

## Environment Variables

```
VITE_API_URL=http://localhost:5000/api
```

## Troubleshooting

**Backend not connecting?**
- Ensure backend is running on port 5000
- Check VITE_API_URL in .env
- Check browser console for CORS errors

**Images not uploading?**
- Verify image is valid format (JPEG, PNG, etc)
- Check browser console for errors
- Ensure backend is running

**Login failing?**
- Create account first via signup
- Check email/password combination
- Verify backend is accessible

## Next Steps

1. Integrate real ML models for accurate disease detection
2. Add camera support for mobile apps
3. Implement push notifications
4. Add weather data integration
5. Create admin dashboard
6. Add batch upload support
7. Generate PDF reports
