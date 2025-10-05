import authPool from '../config/auth-database.js';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { sendPasswordResetSuccessEmail } from './emailService.js';

// Generate password reset token
export const generateResetToken = () => {
  return crypto.randomBytes(32).toString('hex');
};

// Store password reset token
export const storeResetToken = async (email, token) => {
  try {
    // Set expiration time to 1 hour from now
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000);
    
    // First, mark any existing reset tokens for this email as used
    await authPool.query(
      'UPDATE password_reset_tokens SET used = true WHERE email = $1 AND used = false',
      [email]
    );
    
    // Insert new reset token
    const result = await authPool.query(`
      INSERT INTO password_reset_tokens (email, token, expires_at) 
      VALUES ($1, $2, $3) 
      RETURNING id
    `, [email, token, expiresAt]);
    
    return { success: true, id: result.rows[0].id };
  } catch (error) {
    console.error('Error storing reset token:', error);
    return { success: false, error: error.message };
  }
};

// Verify password reset token
export const verifyResetToken = async (token) => {
  try {
    const result = await authPool.query(`
      SELECT email, expires_at, used 
      FROM password_reset_tokens 
      WHERE token = $1 AND used = false
      ORDER BY created_at DESC 
      LIMIT 1
    `, [token]);
    
    if (result.rows.length === 0) {
      return { success: false, message: 'Invalid reset token' };
    }
    
    const tokenRecord = result.rows[0];
    const now = new Date();
    
    if (now > tokenRecord.expires_at) {
      return { success: false, message: 'Reset token has expired' };
    }
    
    return { success: true, email: tokenRecord.email };
  } catch (error) {
    console.error('Error verifying reset token:', error);
    return { success: false, error: error.message };
  }
};

// Reset password
export const resetPassword = async (token, newPassword) => {
  try {
    console.log('🔍 Password Reset: Starting password reset for token:', token);
    
    // Verify token first
    console.log('🔍 Password Reset: Verifying reset token...');
    const tokenVerification = await verifyResetToken(token);
    console.log('🔍 Password Reset: Token verification result:', tokenVerification);
    
    if (!tokenVerification.success) {
      console.log('❌ Password Reset: Token verification failed');
      return { success: false, message: tokenVerification.message };
    }
    
    const email = tokenVerification.email;
    console.log('🔍 Password Reset: Email from token:', email);
    
    // Hash the new password
    console.log('🔍 Password Reset: Hashing new password...');
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(newPassword, saltRounds);
    console.log('🔍 Password Reset: Password hashed successfully');
    
    // Update password in database
    console.log('🔍 Password Reset: Updating password in database...');
    const updateResult = await authPool.query(`
      UPDATE users 
      SET password_hash = $1, updateda_at = CURRENT_TIMESTAMP 
      WHERE email = $2
    `, [hashedPassword, email]);
    console.log('🔍 Password Reset: Update result:', updateResult.rowCount, 'rows updated');
    
    if (updateResult.rowCount === 0) {
      console.log('❌ Password Reset: User not found in database');
      return { success: false, message: 'User not found' };
    }
    
    // Mark reset token as used
    console.log('🔍 Password Reset: Marking reset token as used...');
    await authPool.query(
      'UPDATE password_reset_tokens SET used = true WHERE token = $1',
      [token]
    );
    console.log('🔍 Password Reset: Reset token marked as used');
    
    // Send success email
    console.log('🔍 Password Reset: Sending success email...');
    await sendPasswordResetSuccessEmail(email);
    console.log('🔍 Password Reset: Success email sent');
    
    console.log('✅ Password Reset: Password reset completed successfully');
    return { success: true, message: 'Password reset successfully' };
  } catch (error) {
    console.error('❌ Password Reset: Error resetting password:', error);
    return { success: false, error: error.message };
  }
};

// Clean up expired reset tokens
export const cleanupExpiredResetTokens = async () => {
  try {
    const result = await pool.query(
      'DELETE FROM password_reset_tokens WHERE expires_at < NOW() OR used = true'
    );
    console.log(`Cleaned up ${result.rowCount} expired reset tokens`);
    return { success: true, cleaned: result.rowCount };
  } catch (error) {
    console.error('Error cleaning up expired reset tokens:', error);
    return { success: false, error: error.message };
  }
};
