# Project Documentation

## Quick Start Cheat Sheet

### 🚀 Getting Started (1 minute setup)

**Windows Users:**
```cmd
# Clone/download project, then:
.\run-servers.bat
```

**Mac/Linux Users:**
```bash
# Make executable and run:
chmod +x install.sh && ./install.sh
```

**URLs:**
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

### 🔑 Demo Accounts
- John Doe: `john@example.com`
- Jane Smith: `jane@example.com` 
- Sarah Wilson: `sarah@example.com`

---

## 📊 Features Overview

### Dashboard Features
✅ Personal statistics display  
✅ Unique referral code system  
✅ Donation tracking with progress bars  
✅ Rewards/achievements system  
✅ Goal progress visualization  

### Leaderboard Features
✅ Top 3 podium display  
✅ Full rankings table  
✅ Real-time statistics  
✅ Responsive design  

### Technical Features
✅ MongoDB Atlas integration  
✅ Auto-seeding sample data  
✅ Graceful fallback to dummy data  
✅ CORS-enabled API  
✅ Hot reload development  

---

## 🛠️ Development Commands

### Backend Commands
```bash
cd backend
npm install          # Install dependencies
npm start            # Production server
npm run dev          # Development server (auto-restart)
```

### Frontend Commands
```bash
cd frontend
npm install          # Install dependencies
npm start            # Development server
npm run build        # Production build
npm test             # Run tests
```

### Database Commands
```bash
# MongoDB connection test
curl http://localhost:5000/api/health

# Check seeded data
curl http://localhost:5000/api/leaderboard
```

---

## 🔧 Configuration Options

### Environment Variables (.env)
```env
# Required
PORT=5000
MONGODB_URI=mongodb+srv://...

# Optional
NODE_ENV=development
DEBUG=*
```

### MongoDB Options
1. **Atlas (Recommended)**: Cloud database
2. **Local**: Install MongoDB locally
3. **Dummy Data**: No database (fallback mode)

---

## 📱 API Quick Reference

### Authentication
```http
POST /api/login
{
  "email": "user@example.com"
}

POST /api/signup
{
  "name": "New User",
  "email": "new@example.com"
}
```

### Data Retrieval
```http
GET /api/dashboard/:userId
GET /api/leaderboard
GET /api/health
```

---

## 🐛 Common Fixes

### Port Issues
```bash
# Kill processes on port 5000/3000
npx kill-port 5000 3000
```

### Dependency Issues
```bash
# Reset and reinstall
rm -rf node_modules package-lock.json
npm install
```

### MongoDB Issues
- Check internet connection
- Verify Atlas credentials
- Ensure IP whitelisting

---

## 📁 File Structure Quick Guide

```
📦 Project Root
├── 🖥️  backend/          # Server-side code
├── 🌐 frontend/          # Client-side code
├── ⚙️  .vscode/          # VS Code settings
├── 📜 *.bat, *.ps1       # Windows scripts
├── 📜 *.sh              # Linux/Mac scripts
└── 📖 README.md         # This documentation
```

### Key Files to Know
- `backend/server.js` - Main server logic
- `frontend/src/App.js` - Main React app
- `backend/.env` - Environment configuration
- `.vscode/tasks.json` - VS Code automation

---

## 🎯 Next Steps

### For Developers
1. Explore the codebase structure
2. Try adding new API endpoints
3. Customize the UI components
4. Add new dashboard features

### For Users
1. Test all demo accounts
2. Try the signup functionality
3. Explore dashboard features
4. Check the leaderboard

### For Production
1. Set up proper authentication
2. Configure production database
3. Add data validation
4. Implement security measures

---

*Happy coding! 🚀*
