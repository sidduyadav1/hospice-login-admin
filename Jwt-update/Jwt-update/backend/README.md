# HospiceConnect Backend

Backend server for the HospiceConnect admin system with PostgreSQL database integration and OTP-based password reset functionality.

## Features

- ✅ PostgreSQL database integration
- ✅ OTP generation and email sending
- ✅ Password reset with token verification
- ✅ JWT authentication support
- ✅ Email service with Gmail SMTP
- ✅ CORS enabled for frontend development

## Prerequisites

- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- Gmail account with App Password enabled

## Quick Setup

1. **Install dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Configure environment:**
   - Update `config.env` with your database credentials
   - Set up Gmail App Password for email service

3. **Create PostgreSQL database:**
   ```sql
   CREATE DATABASE hospice_connect;
   ```

4. **Start the server:**
   ```bash
   npm run dev
   ```

## Configuration

### Database Setup

1. **Install PostgreSQL** if not already installed
2. **Create database:**
   ```sql
   CREATE DATABASE hospice_connect;
   ```
3. **Update config.env:**
   ```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=hospice_connect
   DB_USER=postgres
   DB_PASSWORD=your_postgres_password
   ```

### Email Service Setup

1. **Enable 2-Factor Authentication** on your Gmail account
2. **Generate App Password:**
   - Go to [Google Account Security](https://myaccount.google.com/security)
   - Enable 2-Step Verification
   - Generate App Password for "Mail"
3. **Update config.env:**
   ```env
   EMAIL_USER=theajey001@gmail.com
   EMAIL_PASS=your_16_character_app_password
   ```

## API Endpoints

### Authentication Routes

- `POST /api/auth/forgot-password` - Send OTP to email
- `POST /api/auth/verify-otp` - Verify OTP code
- `POST /api/auth/resend-otp` - Resend OTP code
- `POST /api/auth/reset-password` - Reset password with token

### Health Check

- `GET /api/health` - Server health status

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'admin',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### OTP Tokens Table
```sql
CREATE TABLE otp_tokens (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) NOT NULL,
  otp_code VARCHAR(6) NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  used BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Password Reset Tokens Table
```sql
CREATE TABLE password_reset_tokens (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) NOT NULL,
  token VARCHAR(255) NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  used BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Default Admin User

The system automatically creates a default admin user:
- **Email:** theajey001@gmail.com
- **Password:** Admin@123!
- **Role:** admin

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Start production server
npm start
```

## Troubleshooting

### Database Connection Issues
- Ensure PostgreSQL is running
- Check database credentials in config.env
- Verify database exists: `CREATE DATABASE hospice_connect;`

### Email Service Issues
- Verify Gmail App Password is correct
- Check 2-Factor Authentication is enabled
- Ensure EMAIL_USER and EMAIL_PASS are set correctly

### CORS Issues
- Frontend should run on http://localhost:5173
- Backend runs on http://localhost:3001
- CORS is configured for development

## Security Notes

- OTP codes expire in 5 minutes
- Reset tokens expire in 1 hour
- Passwords are hashed with bcrypt
- All tokens are single-use only
- Rate limiting should be implemented in production