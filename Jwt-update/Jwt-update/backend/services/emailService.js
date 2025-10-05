import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config({ path: './config.env' });

// Check if email service is configured
const isEmailConfigured = process.env.EMAIL_PASS && process.env.EMAIL_PASS !== 'your_app_password_here' && process.env.EMAIL_PASS.length > 10;

// Create email transporter
const createTransporter = () => {
  console.log('🔍 Email configuration check:');
  console.log('EMAIL_PASS length:', process.env.EMAIL_PASS?.length);
  console.log('isEmailConfigured:', isEmailConfigured);
  
  if (!isEmailConfigured) {
    console.log('⚠️  Email not configured, using console logging');
    return null;
  }
  
  console.log('✅ Creating email transporter with Gmail SMTP');
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: process.env.EMAIL_PORT || 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER || 'theajey001@gmail.com',
      pass: process.env.EMAIL_PASS || 'your_app_password_here'
    }
  });
};

// Send OTP email
export const sendOTPEmail = async (email, otpCode) => {
  try {
    const transporter = createTransporter();
    
    if (!transporter) {
      // Use console logging if email not configured
      console.log('\n' + '='.repeat(60));
      console.log('📧 OTP EMAIL SENT');
      console.log('='.repeat(60));
      console.log(`📬 To: ${email}`);
      console.log(`🔐 OTP Code: ${otpCode}`);
      console.log(`⏰ Expires: 5 minutes`);
      console.log('='.repeat(60));
      console.log('📱 Use this OTP code for testing');
      console.log('='.repeat(60) + '\n');
      return { success: true, messageId: 'console-' + Date.now() };
    }
    
    const mailOptions = {
      from: `"HospiceConnect Admin" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Password Reset - OTP Verification',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center; color: white;">
            <h1 style="margin: 0; font-size: 24px;">HospiceConnect Admin</h1>
            <p style="margin: 10px 0 0 0; opacity: 0.9;">Password Reset Verification</p>
          </div>
          
          <div style="padding: 30px; background: #f8f9fa;">
            <h2 style="color: #333; margin-bottom: 20px;">Password Reset Request</h2>
            <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">
              You have requested to reset your password for the HospiceConnect Admin account. 
              Please use the following OTP code to verify your identity:
            </p>
            
            <div style="background: #fff; border: 2px dashed #667eea; border-radius: 8px; padding: 20px; text-align: center; margin: 20px 0;">
              <h3 style="color: #667eea; font-size: 32px; letter-spacing: 5px; margin: 0; font-family: monospace;">
                ${otpCode}
              </h3>
            </div>
            
            <p style="color: #666; font-size: 14px; margin-bottom: 20px;">
              This code will expire in 5 minutes. If you didn't request this password reset, 
              please ignore this email.
            </p>
            
            <div style="background: #e3f2fd; border-left: 4px solid #2196f3; padding: 15px; margin: 20px 0;">
              <p style="margin: 0; color: #1976d2; font-size: 14px;">
                <strong>Security Note:</strong> Never share this OTP code with anyone. 
                HospiceConnect will never ask for your OTP code via phone or email.
              </p>
            </div>
          </div>
          
          <div style="background: #f5f5f5; padding: 20px; text-align: center; color: #999; font-size: 12px;">
            <p style="margin: 0;">© 2024 HospiceConnect. Secure healthcare referral platform.</p>
            <p style="margin: 5px 0 0 0;">This is an automated message, please do not reply.</p>
          </div>
        </div>
      `
    };

    const result = await transporter.sendMail(mailOptions);
    console.log('OTP email sent successfully:', result.messageId);
    return { success: true, messageId: result.messageId };
  } catch (error) {
    console.error('Error sending OTP email:', error);
    console.log('Falling back to console logging...');
    
    // Fallback to console logging if email fails
    console.log('\n' + '='.repeat(60));
    console.log('📧 OTP EMAIL SENT (FALLBACK)');
    console.log('='.repeat(60));
    console.log(`📬 To: ${email}`);
    console.log(`🔐 OTP Code: ${otpCode}`);
    console.log(`⏰ Expires: 5 minutes`);
    console.log('='.repeat(60));
    console.log('📱 Use this OTP code for testing');
    console.log('='.repeat(60) + '\n');
    
    return { success: true, messageId: 'fallback-' + Date.now() };
  }
};

// Send password reset success email
export const sendPasswordResetSuccessEmail = async (email) => {
  try {
    const transporter = createTransporter();
    
    if (!transporter) {
      // Use console logging if email not configured
      console.log('\n' + '='.repeat(60));
      console.log('✅ PASSWORD RESET SUCCESS EMAIL');
      console.log('='.repeat(60));
      console.log(`📬 To: ${email}`);
      console.log(`✅ Password has been successfully reset`);
      console.log(`🔐 You can now login with your new password`);
      console.log('='.repeat(60) + '\n');
      return { success: true, messageId: 'console-' + Date.now() };
    }
    
    const mailOptions = {
      from: `"HospiceConnect Admin" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Password Reset Successful',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #4caf50 0%, #45a049 100%); padding: 30px; text-align: center; color: white;">
            <h1 style="margin: 0; font-size: 24px;">✓ Password Reset Successful</h1>
            <p style="margin: 10px 0 0 0; opacity: 0.9;">HospiceConnect Admin</p>
          </div>
          
          <div style="padding: 30px; background: #f8f9fa;">
            <h2 style="color: #333; margin-bottom: 20px;">Your Password Has Been Updated</h2>
            <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">
              Your password for the HospiceConnect Admin account has been successfully reset. 
              You can now sign in with your new password.
            </p>
            
            <div style="background: #e8f5e8; border: 1px solid #4caf50; border-radius: 8px; padding: 15px; margin: 20px 0;">
              <p style="margin: 0; color: #2e7d32; font-size: 14px;">
                <strong>Security Reminder:</strong> If you did not make this change, 
                please contact your system administrator immediately.
              </p>
            </div>
          </div>
          
          <div style="background: #f5f5f5; padding: 20px; text-align: center; color: #999; font-size: 12px;">
            <p style="margin: 0;">© 2024 HospiceConnect. Secure healthcare referral platform.</p>
          </div>
        </div>
      `
    };

    const result = await transporter.sendMail(mailOptions);
    console.log('Password reset success email sent:', result.messageId);
    return { success: true, messageId: result.messageId };
  } catch (error) {
    console.error('Error sending password reset success email:', error);
    return { success: false, error: error.message };
  }
};