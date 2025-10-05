# HospiceConnect - Complete Setup Guide

This guide will help you set up the complete HospiceConnect system with PostgreSQL database integration and OTP-based password reset functionality.

## 🚀 Quick Start

### Option 1: Automated Setup (Windows)
1. **Run the startup script:**
   ```bash
   # Double-click or run in PowerShell
   .\start-system.ps1
   ```

### Option 2: Manual Setup
Follow the detailed steps below.

## 📋 Prerequisites

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **PostgreSQL** (v12 or higher) - [Download](https://www.postgresql.org/download/)
- **Gmail account** with App Password enabled

## 🗄️ Database Setup

### 1. Install PostgreSQL
- Download and install PostgreSQL from the official website
- Remember the password you set for the `postgres` user
- Ensure PostgreSQL service is running

### 2. Create Database
Open PostgreSQL command line or pgAdmin and run:
```sql
CREATE DATABASE hospice_connect;
```

### 3. Verify Database
```sql
\l
-- Should show hospice_connect in the list
```

## ⚙️ Backend Setup

### 1. Navigate to Backend Directory
```bash
cd backend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment
Edit `backend/config.env`:
```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=hospice_connect
DB_USER=postgres
DB_PASSWORD=your_postgres_password_here

# JWT Configuration
JWT_SECRET=hospice-connect-admin-secret-key-2024

# Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=theajey001@gmail.com
EMAIL_PASS=your_gmail_app_password_here

# Server Configuration
PORT=3001
NODE_ENV=development
```

### 4. Set Up Gmail App Password
1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Enable 2-Step Verification if not already enabled
3. Go to [App Passwords](https://myaccount.google.com/apppasswords)
4. Generate an App Password for "Mail"
5. Copy the 16-character password to `EMAIL_PASS` in config.env

### 5. Start Backend Server
```bash
npm run dev
```

**Expected Output:**
```
🚀 Server running on port 3001
📧 Email service configured for: theajey001@gmail.com
🗄️  Database: hospice_connect@localhost:5432
🌐 CORS enabled for frontend development
```

## 🎨 Frontend Setup

### 1. Navigate to Root Directory
```bash
cd ..
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Frontend Server
```bash
npm run dev
```

**Expected Output:**
```
  VITE v5.4.19  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

## 🧪 Testing the System

### 1. Access the Application
- Open browser and go to: http://localhost:5173
- You should see the HospiceConnect login page

### 2. Test Forgot Password Flow
1. Click "Forgot your password?" on the login page
2. Enter email: `theajey001@gmail.com`
3. Click "Send Reset Link"
4. Check your email for the OTP code
5. Enter the 6-digit OTP code
6. Set a new password
7. Return to login page

### 3. Test Login
- Email: `theajey001@gmail.com`
- Password: `Admin@123!` (or your new password)

## 🔧 Troubleshooting

### Database Connection Issues
```bash
# Check if PostgreSQL is running
# Windows: Services.msc -> PostgreSQL
# Or command line:
pg_ctl status

# Test connection
psql -U postgres -h localhost -d hospice_connect
```

### Email Service Issues
- Verify Gmail App Password is correct (16 characters)
- Check 2-Factor Authentication is enabled
- Ensure EMAIL_USER and EMAIL_PASS are set correctly in config.env

### Port Conflicts
- Backend runs on port 3001
- Frontend runs on port 5173
- If ports are busy, change them in:
  - Backend: `backend/config.env` (PORT=3001)
  - Frontend: `vite.config.js` (port: 5173)

### CORS Issues
- Backend CORS is configured for http://localhost:5173
- If using different port, update CORS settings in `backend/server.js`

## 📁 Project Structure

```
Jwt-update/
├── backend/                 # Backend server
│   ├── config/
│   │   └── database.js      # Database connection
│   ├── routes/
│   │   └── auth.js          # Authentication routes
│   ├── services/
│   │   ├── emailService.js  # Email functionality
│   │   ├── otpService.js    # OTP management
│   │   └── passwordService.js # Password reset
│   ├── config.env           # Environment variables
│   ├── server.js            # Main server file
│   └── package.json
├── src/                     # Frontend React app
│   ├── components/auth/     # Authentication components
│   ├── pages/              # Page components
│   └── lib/                # Utilities
├── start-system.ps1        # Windows startup script
└── SETUP-GUIDE.md          # This file
```

## 🔐 Security Features

- ✅ Passwords hashed with bcrypt
- ✅ OTP codes expire in 5 minutes
- ✅ Reset tokens expire in 1 hour
- ✅ Single-use tokens and OTPs
- ✅ Email verification required
- ✅ JWT token authentication

## 📧 Email Templates

The system sends professional HTML emails with:
- Branded HospiceConnect design
- Clear OTP display
- Security warnings
- Responsive layout

## 🚀 Production Deployment

For production deployment:
1. Set up production PostgreSQL database
2. Configure production email service
3. Update CORS settings for production domain
4. Set secure JWT secrets
5. Enable HTTPS
6. Set up monitoring and logging

## 📞 Support

If you encounter issues:
1. Check the console logs for both frontend and backend
2. Verify all prerequisites are installed
3. Ensure database is running and accessible
4. Check email configuration
5. Review the troubleshooting section above

---

**Happy Coding! 🎉**

The HospiceConnect system is now ready with full OTP-based password reset functionality!

