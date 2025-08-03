# Intern Dashboard - Complete Setup Guide

A full-stack web application for tracking intern fundraising activities with a React.js frontend and Node.js/Express backend with MongoDB integration.

## 📋 Table of Contents
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Project Structure](#project-structure)
- [Environment Setup](#environment-setup)
- [Installation Guide](#installation-guide)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [MongoDB Configuration](#mongodb-configuration)
- [Troubleshooting](#troubleshooting)
- [Development Workflow](#development-workflow)
- [Deployment](#deployment)

## ✨ Features

### 🎨 Frontend (React.js)
- **Authentication**: Dummy login/signup pages (no real authentication required)
- **Interactive Dashboard**:
  - Personalized welcome message with intern name
  - Unique referral code generation (e.g., `yourname2025`)
  - Real-time donations raised counter
  - Visual rewards/unlockables system with progress tracking
  - Goal progress indicators and statistics
- **Leaderboard System**:
  - Top 3 podium display with special highlighting
  - Complete rankings table with all participants
  - Real-time statistics (total raised, averages, participants)
- **Modern UI/UX**:
  - Fully responsive design (mobile, tablet, desktop)
  - Clean, professional interface with gradient designs
  - Interactive elements with hover effects
  - Loading states and error handling

### 🚀 Backend (Node.js + Express + MongoDB)
- **Database Integration**:
  - MongoDB Atlas cloud database connection
  - Automatic data seeding with sample users
  - Graceful fallback to dummy data if database unavailable
- **REST API Endpoints**:
  - User authentication and registration
  - Dashboard data retrieval
  - Leaderboard rankings and statistics
  - Health monitoring
- **Advanced Features**:
  - CORS enabled for cross-origin requests
  - Environment variable configuration
  - Error handling and logging
  - Auto-generated referral codes

## � Prerequisites

Before setting up the project, ensure you have the following installed on your system:

### Required Software
1. **Node.js** (Version 14.0 or higher)
   - Download from: https://nodejs.org/
   - Check installation: `node --version`
   - Should return something like `v18.x.x` or higher

2. **npm** (Usually comes with Node.js)
   - Check installation: `npm --version`
   - Should return something like `9.x.x` or higher

3. **Git** (Optional, for version control)
   - Download from: https://git-scm.com/
   - Check installation: `git --version`

### System Requirements
- **Operating System**: Windows 10/11, macOS 10.14+, or Linux
- **RAM**: Minimum 4GB (8GB recommended)
- **Storage**: At least 500MB free space
- **Network**: Internet connection for MongoDB Atlas and package downloads

### Optional Tools
- **VS Code**: Recommended code editor with extensions:
  - ES7+ React/Redux/React-Native snippets
  - Node.js Extension Pack
  - MongoDB for VS Code
- **Postman**: For API testing
- **MongoDB Compass**: For database visualization

## � Project Structure

```
sheCan/
├── 📂 backend/                     # Node.js/Express server
│   ├── 📄 package.json            # Backend dependencies
│   ├── 📄 server.js               # Main server file
│   ├── 📄 .env                    # Environment variables
│   └── 📄 .gitignore             # Git ignore file
├── 📂 frontend/                   # React.js application
│   ├── 📄 package.json           # Frontend dependencies
│   ├── 📂 public/                # Static assets
│   │   └── 📄 index.html         # Main HTML file
│   └── 📂 src/                   # Source code
│       ├── 📄 index.js           # App entry point
│       ├── 📄 index.css          # Global styles
│       ├── 📄 App.js             # Main app component
│       └── 📂 components/        # React components
│           ├── 📄 Navbar.js      # Navigation component
│           ├── 📄 Login.js       # Login page
│           ├── 📄 Signup.js      # Registration page
│           ├── 📄 Dashboard.js   # Main dashboard
│           └── 📄 Leaderboard.js # Rankings page
├── 📂 .vscode/                   # VS Code configuration
│   └── 📄 tasks.json            # Automated tasks
├── 📄 README.md                  # This file
├── 📄 start.bat                 # Windows batch starter
├── 📄 start.ps1                 # PowerShell starter
├── 📄 quick-start.ps1           # Quick start script
└── 📄 run-servers.bat           # Complete setup script
```

## 🌐 Environment Setup

### 1. MongoDB Atlas Setup (Recommended)
1. **Create MongoDB Atlas Account**:
   - Visit: https://www.mongodb.com/atlas
   - Sign up for a free account
   - Create a new cluster (free tier available)

2. **Configure Database Access**:
   - Go to "Database Access" in Atlas dashboard
   - Create a database user with read/write permissions
   - Note down the username and password

3. **Configure Network Access**:
   - Go to "Network Access" in Atlas dashboard
   - Add your IP address or use `0.0.0.0/0` for development
   - **⚠️ Security Note**: Never use `0.0.0.0/0` in production

4. **Get Connection String**:
   - Go to "Database" → "Connect" → "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password

### 2. Environment Variables
Create or update the `.env` file in the `backend/` directory:

```env
# Server Configuration
PORT=5000

# MongoDB Configuration
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0

# Optional: Development Settings
NODE_ENV=development
```

**Replace**:
- `username`: Your MongoDB Atlas username
- `password`: Your MongoDB Atlas password
- `cluster0.xxxxx.mongodb.net`: Your actual cluster URL

## 📦 Installation Guide

### Method 1: Automated Setup (Recommended)

1. **Clone or Download the Project**:
   ```bash
   # If using Git
   git clone <repository-url>
   cd sheCan
   
   # Or download and extract ZIP file
   ```

2. **Run Automated Setup**:
   
   **On Windows**:
   ```cmd
   # Option 1: Batch file
   run-servers.bat
   
   # Option 2: PowerShell
   powershell -ExecutionPolicy Bypass -File quick-start.ps1
   ```
   
   **On macOS/Linux**:
   ```bash
   # Make scripts executable
   chmod +x install.sh
   ./install.sh
   ```

### Method 2: Manual Setup

#### Step 1: Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Verify installation
npm list --depth=0
```

**Expected dependencies**:
- express: Web framework
- mongoose: MongoDB ODM
- cors: Cross-origin resource sharing
- dotenv: Environment variable loader
- nodemon: Development server (dev dependency)

#### Step 2: Frontend Setup
```bash
# Navigate to frontend directory (from project root)
cd frontend

# Install dependencies
npm install

# Verify installation
npm list --depth=0
```

**Expected dependencies**:
- react: UI library
- react-dom: React DOM renderer
- react-router-dom: Routing library
- axios: HTTP client
- react-scripts: Build tools

### Method 3: Using VS Code Tasks

1. **Open Project in VS Code**:
   ```bash
   code .
   ```

2. **Run Tasks**:
   - Press `Ctrl+Shift+P` (Windows) or `Cmd+Shift+P` (Mac)
   - Type "Tasks: Run Task"
   - Select "Install Backend Dependencies"
   - Repeat for "Install Frontend Dependencies"

## 🚀 Running the Application

### Quick Start Options

#### Option 1: Automated Start (Easiest)
```bash
# Windows
.\quick-start.ps1

# This will:
# 1. Start backend server on http://localhost:5000
# 2. Start frontend server on http://localhost:3000
# 3. Open separate terminal windows for each
```

#### Option 2: VS Code Tasks
```
1. Press Ctrl+Shift+P
2. Type "Tasks: Run Task"
3. Select "Start Full Application"
```

#### Option 3: Manual Start

**Terminal 1 - Backend Server**:
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend Server**:
```bash
cd frontend
npm start
```

### Verification

1. **Backend Health Check**:
   - Visit: http://localhost:5000/api/health
   - Should return: `{"status":"OK","message":"Server is running"}`

2. **Frontend Application**:
   - Visit: http://localhost:3000
   - Should display the login page

3. **Database Connection**:
   - Check backend terminal for MongoDB connection success
   - Look for: "Connected to MongoDB" and "Database seeded successfully!"

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### 1. Health Check
```http
GET /api/health
```
**Response**:
```json
{
  "status": "OK",
  "message": "Server is running"
}
```

#### 2. User Login
```http
POST /api/login
Content-Type: application/json

{
  "email": "john@example.com"
}
```
**Response**:
```json
{
  "success": true,
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "referralCode": "john2025",
    "donationsRaised": 15000,
    "rewards": [...]
  }
}
```

#### 3. User Registration
```http
POST /api/signup
Content-Type: application/json

{
  "name": "New User",
  "email": "newuser@example.com"
}
```

#### 4. Dashboard Data
```http
GET /api/dashboard/:userId
```

#### 5. Leaderboard
```http
GET /api/leaderboard
```
**Response**:
```json
[
  {
    "rank": 1,
    "name": "Sarah Wilson",
    "donationsRaised": 32000,
    "referralCode": "sarah2025"
  },
  ...
]
```

### Testing with Postman

1. **Import Collection**:
   - Create new collection "Intern Dashboard"
   - Add requests for each endpoint above

2. **Test Sequence**:
   - Health check → Login → Dashboard → Leaderboard

## 🗄️ MongoDB Configuration

### Database Schema

#### User Collection
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  referralCode: String (required, unique),
  donationsRaised: Number (default: 0),
  rewards: [
    {
      id: Number,
      name: String,
      unlocked: Boolean,
      description: String
    }
  ],
  createdAt: Date,
  updatedAt: Date
}
```

### Sample Data

The application automatically seeds the database with sample users:
- **John Doe**: $15,000 raised, 2 rewards unlocked
- **Jane Smith**: $25,000 raised, 3 rewards unlocked
- **Mike Johnson**: $8,000 raised, 1 reward unlocked
- **Sarah Wilson**: $32,000 raised, 3 rewards unlocked

### Local MongoDB Setup (Alternative)

If you prefer local MongoDB:

1. **Install MongoDB Community**:
   - Download from: https://www.mongodb.com/try/download/community
   - Follow installation instructions for your OS

2. **Start MongoDB Service**:
   ```bash
   # Windows
   net start MongoDB
   
   # macOS
   brew services start mongodb-community
   
   # Linux
   sudo systemctl start mongod
   ```

3. **Update .env**:
   ```env
   MONGODB_URI=mongodb://localhost:27017/intern-dashboard
   ```

## 🐛 Troubleshooting

### Common Issues and Solutions

#### 1. Port Already in Use
**Error**: `EADDRINUSE: address already in use :::5000`

**Solution**:
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <process-id> /F

# macOS/Linux
lsof -ti:5000 | xargs kill -9
```

#### 2. MongoDB Connection Failed
**Error**: `MongoDB connection error`

**Solutions**:
- Check internet connection
- Verify MongoDB Atlas credentials
- Ensure IP whitelist includes your address
- Check firewall settings

#### 3. npm Install Failures
**Error**: Various package installation errors

**Solutions**:
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Use different registry
npm install --registry https://registry.npmjs.org/
```

#### 4. React App Won't Start
**Error**: Various React build errors

**Solutions**:
```bash
# Clear React cache
rm -rf node_modules/.cache

# Update React scripts
npm update react-scripts

# Check Node.js version compatibility
node --version
```

#### 5. CORS Issues
**Error**: Cross-origin request blocked

**Solution**: 
- Ensure backend CORS is properly configured
- Check if both servers are running
- Verify frontend proxy configuration

### Debug Mode

Enable detailed logging:

**Backend**:
```env
NODE_ENV=development
DEBUG=*
```

**Frontend**:
```bash
REACT_APP_DEBUG=true npm start
```

## 🔄 Development Workflow

### File Watching and Hot Reload

- **Backend**: Uses `nodemon` for automatic restart on file changes
- **Frontend**: Uses React's built-in hot reload

### Code Structure Guidelines

1. **Component Organization**:
   ```
   components/
   ├── common/         # Reusable components
   ├── auth/          # Login/Signup components
   ├── dashboard/     # Dashboard-specific components
   └── leaderboard/   # Leaderboard components
   ```

2. **API Organization**:
   ```
   routes/
   ├── auth.js        # Authentication routes
   ├── dashboard.js   # Dashboard routes
   └── leaderboard.js # Leaderboard routes
   ```

### Adding New Features

1. **New API Endpoint**:
   ```javascript
   // In server.js
   app.get('/api/new-endpoint', (req, res) => {
     // Implementation
   });
   ```

2. **New React Component**:
   ```javascript
   // In src/components/NewComponent.js
   import React from 'react';
   
   const NewComponent = () => {
     return <div>New Component</div>;
   };
   
   export default NewComponent;
   ```

## 🚀 Deployment

### Frontend Deployment (Netlify/Vercel)

1. **Build for Production**:
   ```bash
   cd frontend
   npm run build
   ```

2. **Deploy Build Folder**:
   - Upload `build/` folder to hosting service
   - Configure redirects for React Router

### Backend Deployment (Heroku/Railway)

1. **Prepare for Deployment**:
   ```bash
   # Ensure start script in package.json
   "scripts": {
     "start": "node server.js"
   }
   ```

2. **Environment Variables**:
   - Set `MONGODB_URI` in hosting platform
   - Set `PORT` (usually auto-configured)
   - Set `NODE_ENV=production`

### Environment-Specific Configuration

**Development**:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/intern-dashboard-dev
```

**Production**:
```env
NODE_ENV=production
PORT=process.env.PORT
MONGODB_URI=mongodb+srv://...atlas.mongodb.net/intern-dashboard-prod
```

## 🤝 Contributing

1. **Fork the repository**
2. **Create feature branch**: `git checkout -b feature/new-feature`
3. **Commit changes**: `git commit -m 'Add new feature'`
4. **Push to branch**: `git push origin feature/new-feature`
5. **Submit pull request**

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues:

1. **Check this README** for common solutions
2. **Search existing issues** in the repository
3. **Create new issue** with detailed description
4. **Provide**:
   - Operating system
   - Node.js version
   - Error messages
   - Steps to reproduce

---

**Happy Coding! 🎉**

Made with ❤️ for intern fundraising tracking

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   
   The backend will run on `http://localhost:5000`

### Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```
   
   The frontend will run on `http://localhost:3000`

## Usage

### Quick Demo Login
The application includes quick demo login buttons for testing:
- John Doe (`john@example.com`) - $15,000 raised
- Jane Smith (`jane@example.com`) - $25,000 raised  
- Sarah Wilson (`sarah@example.com`) - $32,000 raised

### API Testing with Postman

You can test the API endpoints using Postman:

#### Login
```
POST http://localhost:5000/api/login
Content-Type: application/json

{
  "email": "john@example.com"
}
```

#### Get Dashboard Data
```
GET http://localhost:5000/api/dashboard/1
```

#### Get Leaderboard
```
GET http://localhost:5000/api/leaderboard
```

#### Health Check
```
GET http://localhost:5000/api/health
```

## Database Integration

Currently uses dummy data stored in memory. To integrate with MongoDB:

1. Uncomment the MongoDB connection in `backend/server.js`
2. Install MongoDB locally or use MongoDB Atlas
3. Update the connection string in `.env`
4. Create Mongoose schemas for User data
5. Replace dummy data with database queries

## Features Overview

### Dashboard Features
- **Personal Stats**: Shows donation amount, referral code, and unlocked rewards
- **Referral Code Display**: Prominent display of unique referral code
- **Rewards System**: Visual representation of locked/unlocked achievements
- **Progress Tracking**: Shows progress toward goals

### Leaderboard Features
- **Top 3 Podium**: Special highlighting for top performers
- **Full Rankings Table**: Complete leaderboard with all participants
- **Statistics**: Total participants, total raised, and averages

### Technical Features
- **Responsive Design**: Works on desktop and mobile
- **Modern UI**: Clean, professional interface
- **Error Handling**: Graceful error handling and loading states
- **Local Storage**: Persists login state across browser sessions

## Development Notes

- The frontend uses React Router for navigation
- Axios is used for API communication
- CSS-in-JS and traditional CSS are combined for styling
- The backend uses Express.js with CORS middleware
- No real authentication - uses dummy login for demo purposes

## Future Enhancements

- Real authentication with JWT tokens
- MongoDB integration with user profiles
- Real-time donation tracking
- Email notifications for achievements
- Admin dashboard for managing interns
- Mobile app version
- Payment integration for actual donations

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is for educational/demo purposes.
