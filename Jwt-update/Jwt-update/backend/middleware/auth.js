import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config({ path: './config.env' });

// Verify JWT token
export const verifyToken = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({ 
      success: false, 
      message: 'Access denied. No token provided.' 
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'hospice-connect-admin-secret-key-2024');
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ 
      success: false, 
      message: 'Invalid token.' 
    });
  }
};

// Generate JWT token
export const generateToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET || 'hospice-connect-admin-secret-key-2024', { 
    expiresIn: process.env.JWT_EXPIRES_IN || '24h' 
  });
};

// Rate limiting for OTP requests
export const otpRateLimit = (req, res, next) => {
  // Simple in-memory rate limiting (in production, use Redis)
  const clientIP = req.ip || req.connection.remoteAddress;
  const now = Date.now();
  const windowMs = 5 * 60 * 1000; // 5 minutes
  const maxRequests = 3; // Max 3 OTP requests per 5 minutes

  if (!global.otpRequests) {
    global.otpRequests = new Map();
  }

  const userRequests = global.otpRequests.get(clientIP) || [];
  const recentRequests = userRequests.filter(time => now - time < windowMs);

  if (recentRequests.length >= maxRequests) {
    return res.status(429).json({
      success: false,
      message: 'Too many OTP requests. Please wait before requesting another code.'
    });
  }

  recentRequests.push(now);
  global.otpRequests.set(clientIP, recentRequests);
  next();
};

