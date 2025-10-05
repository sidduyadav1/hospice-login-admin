# HospiceConnect Unified System

A complete full-stack web application that combines authentication and admin portal functionality for hospice care management.

## 🏗️ System Architecture

### **Unified Structure:**
```
HospiceConnect/
├── backend/                    # Node.js/Express API server
│   ├── config/
│   │   ├── auth-database.js    # Authentication database
│   │   ├── admin-database.js   # Admin portal database
│   │   └── config.env         # Environment variables
│   ├── routes/
│   │   ├── auth.js            # Authentication routes
│   │   └── admin.js           # Admin portal routes
│   ├── middleware/
│   │   └── auth.js            # JWT authentication middleware
│   └── server.js              # Main server file
├── src/                       # React frontend
│   ├── components/
│   │   ├── auth/              # Login/authentication components
│   │   └── admin/             # Admin portal components
│   ├── pages/
│   │   ├── Dashboard.jsx      # Main dashboard
│   │   └── AdminDashboard.jsx # Admin portal
│   └── lib/
│       └── auth.js            # Authentication utilities
└── package.json               # Frontend dependencies
```

## 🚀 Features

### **Authentication System:**
- ✅ Secure JWT-based authentication
- ✅ Login/logout functionality
- ✅ Password reset with OTP verification
- ✅ Protected routes and middleware
- ✅ Role-based access control

### **Admin Portal:**
- ✅ Submissions management dashboard
- ✅ Real-time data filtering and search
- ✅ Submission details modal
- ✅ Statistics and analytics
- ✅ Responsive design

### **Database Integration:**
- ✅ Dual PostgreSQL database support
- ✅ Separate databases for auth and admin data
- ✅ Automatic table initialization
- ✅ Connection pooling and error handling

## 🛠️ Installation & Setup

### **Prerequisites:**
- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### **1. Clone and Install:**
```bash
cd "Jwt-update/Jwt-update"
npm install
cd backend
npm install
```

### **2. Database Setup:**
Create two PostgreSQL databases:
```sql
-- Authentication database
CREATE DATABASE hospice_auth;

-- Admin portal database  
CREATE DATABASE hospice_admin;
```

### **3. Environment Configuration:**
Update `backend/config.env`:
```env
# Authentication Database
AUTH_DB_HOST=localhost
AUTH_DB_PORT=5432
AUTH_DB_NAME=hospice_auth
AUTH_DB_USER=postgres
AUTH_DB_PASSWORD=your_password

# Admin Database
ADMIN_DB_HOST=localhost
ADMIN_DB_PORT=5432
ADMIN_DB_NAME=hospice_admin
ADMIN_DB_USER=postgres
ADMIN_DB_PASSWORD=your_password

# JWT Secret
JWT_SECRET=your-secret-key

# Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
```

### **4. Start the System:**

**Backend Server:**
```bash
cd backend
npm start
```

**Frontend Development:**
```bash
npm run dev
```

## 🔐 Default Login Credentials

- **Email:** `theajey001@gmail.com`
- **Password:** `Admin@123!`

## 📱 User Flow

### **1. Login Process:**
1. User visits the application
2. Enters credentials on login page
3. System validates and returns JWT token
4. User is redirected to dashboard

### **2. Admin Portal Access:**
1. From dashboard, click "Go to Admin Portal"
2. System verifies JWT token
3. User gains access to submissions management
4. Can view, filter, and manage submissions

### **3. Logout Process:**
1. User clicks logout button
2. JWT token is removed
3. User is redirected to login page

## 🧪 Testing

Run the integration test to verify everything works:
```bash
node test-integration.js
```

This will test:
- ✅ Server health check
- ✅ Authentication flow
- ✅ Admin portal access
- ✅ Database connectivity

## 🔧 API Endpoints

### **Authentication:**
- `POST /api/auth/login` - User login
- `POST /api/auth/forgot-password` - Password reset request
- `POST /api/auth/verify-otp` - OTP verification
- `POST /api/auth/reset-password` - Password reset

### **Admin Portal:**
- `GET /api/admin/submissions` - Get all submissions
- `POST /api/admin/submissions` - Create new submission
- `PUT /api/admin/submissions/:id` - Update submission
- `DELETE /api/admin/submissions/:id` - Delete submission
- `GET /api/admin/stats` - Get submission statistics

## 🗄️ Database Schema

### **Authentication Database (hospice_auth):**
```sql
-- Users table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'admin',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- OTP tokens table
CREATE TABLE otp_tokens (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) NOT NULL,
  otp_code VARCHAR(6) NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  used BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Password reset tokens table
CREATE TABLE password_reset_tokens (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) NOT NULL,
  token VARCHAR(255) NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  used BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### **Admin Database (hospice_admin):**
```sql
-- Submissions table
CREATE TABLE submissions (
  id SERIAL PRIMARY KEY,
  care_recipient VARCHAR(255) NOT NULL,
  main_concern TEXT NOT NULL,
  medical_situation TEXT NOT NULL,
  current_care_location VARCHAR(255) NOT NULL,
  urgency_level VARCHAR(50) NOT NULL,
  first_name VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  email VARCHAR(255) NOT NULL,
  best_time VARCHAR(100),
  care_preference TEXT,
  insurance_coverage TEXT,
  special_requests TEXT,
  terms_consent BOOLEAN DEFAULT FALSE,
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🚨 Troubleshooting

### **Common Issues:**

**1. Database Connection Errors:**
- Verify PostgreSQL is running
- Check database credentials in config.env
- Ensure databases exist

**2. Authentication Failures:**
- Verify JWT_SECRET is set
- Check email/password credentials
- Ensure auth database is initialized

**3. Admin Portal Access Denied:**
- Verify JWT token is valid
- Check admin database connection
- Ensure user has admin role

**4. CORS Issues:**
- Check allowed origins in server.js
- Verify frontend URL is in CORS list

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Run the integration test
3. Verify all prerequisites are met
4. Check server logs for detailed error messages

## 🎯 Next Steps

The unified system is now ready for:
- ✅ User authentication and authorization
- ✅ Admin portal submissions management
- ✅ Secure API access with JWT tokens
- ✅ Responsive web interface
- ✅ Database integration and management

Your HospiceConnect system is fully integrated and ready for production use!
