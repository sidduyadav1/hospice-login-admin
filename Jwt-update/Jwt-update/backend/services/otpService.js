import authPool from '../config/auth-database.js';
import { sendOTPEmail } from './emailService.js';

// Generate a 6-digit OTP code
export const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Store OTP in database
export const storeOTP = async (email, otpCode) => {
  try {
    // Set expiration time to 5 minutes from now
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);
    
    // First, mark any existing OTPs for this email as used
    await authPool.query(
      'UPDATE otp_tokens SET used = true WHERE email = $1 AND used = false',
      [email]
    );
    
    // Insert new OTP
    const result = await authPool.query(`
      INSERT INTO otp_tokens (email, otp, expires_at) 
      VALUES ($1, $2, $3) 
      RETURNING id
    `, [email, otpCode, expiresAt]);
    
    return { success: true, id: result.rows[0].id };
  } catch (error) {
    console.error('Error storing OTP:', error);
    return { success: false, error: error.message };
  }
};

// Verify OTP
export const verifyOTP = async (email, otpCode) => {
  try {
    const result = await authPool.query(`
      SELECT id, expires_at, used 
      FROM otp_tokens 
      WHERE email = $1 AND otp = $2 AND used = false
      ORDER BY created_at DESC 
      LIMIT 1
    `, [email, otpCode]);
    
    if (result.rows.length === 0) {
      return { success: false, message: 'Invalid OTP code' };
    }
    
    const otpRecord = result.rows[0];
    const now = new Date();
    
    if (now > otpRecord.expires_at) {
      return { success: false, message: 'OTP code has expired' };
    }
    
    // Mark OTP as used
    await authPool.query(
      'UPDATE otp_tokens SET used = true WHERE id = $1',
      [otpRecord.id]
    );
    
    return { success: true, message: 'OTP verified successfully' };
  } catch (error) {
    console.error('Error verifying OTP:', error);
    return { success: false, error: error.message };
  }
};

// Send OTP to email
export const sendOTPToEmail = async (email) => {
  try {
    console.log('🔍 OTP Service: Starting OTP generation for email:', email);
    
    // Check if user exists
    console.log('🔍 OTP Service: Checking if user exists...');
    const userResult = await authPool.query('SELECT id FROM users WHERE email = $1', [email]);
    console.log('🔍 OTP Service: User query result:', userResult.rows.length, 'users found');
    
    if (userResult.rows.length === 0) {
      console.log('❌ OTP Service: User not found in system');
      return { success: false, message: 'Email not found in system' };
    }
    
    // Generate OTP
    const otpCode = generateOTP();
    console.log('🔍 OTP Service: Generated OTP code:', otpCode);
    
    // Store OTP in database
    console.log('🔍 OTP Service: Storing OTP in database...');
    const storeResult = await storeOTP(email, otpCode);
    console.log('🔍 OTP Service: Store result:', storeResult);
    
    if (!storeResult.success) {
      console.log('❌ OTP Service: Failed to store OTP');
      return { success: false, message: 'Failed to store OTP' };
    }
    
    // Send OTP via email
    console.log('🔍 OTP Service: Sending OTP via email...');
    const emailResult = await sendOTPEmail(email, otpCode);
    console.log('🔍 OTP Service: Email result:', emailResult);
    
    if (!emailResult.success) {
      console.log('❌ OTP Service: Failed to send OTP email');
      return { success: false, message: 'Failed to send OTP email' };
    }
    
    console.log('✅ OTP Service: OTP sent successfully');
    return { success: true, message: 'OTP sent successfully' };
  } catch (error) {
    console.error('❌ OTP Service: Error sending OTP:', error);
    return { success: false, error: error.message };
  }
};

// Clean up expired OTPs (can be called periodically)
export const cleanupExpiredOTPs = async () => {
  try {
    const result = await authPool.query(
      'DELETE FROM otp_tokens WHERE expires_at < NOW() OR used = true'
    );
    console.log(`Cleaned up ${result.rowCount} expired OTPs`);
    return { success: true, cleaned: result.rowCount };
  } catch (error) {
    console.error('Error cleaning up expired OTPs:', error);
    return { success: false, error: error.message };
  }
};

