// Simple email service for testing without real email sending
// This logs OTPs to console instead of sending emails

// Send OTP email (console version)
export const sendOTPEmail = async (email, otpCode) => {
  try {
    console.log('\n' + '='.repeat(60));
    console.log('📧 OTP EMAIL SENT');
    console.log('='.repeat(60));
    console.log(`📬 To: ${email}`);
    console.log(`🔐 OTP Code: ${otpCode}`);
    console.log(`⏰ Expires: 5 minutes`);
    console.log('='.repeat(60));
    console.log('📱 Check your email or use the OTP above for testing');
    console.log('='.repeat(60) + '\n');
    
    return { success: true, messageId: 'console-' + Date.now() };
  } catch (error) {
    console.error('Error sending OTP email:', error);
    return { success: false, error: error.message };
  }
};

// Send password reset success email (console version)
export const sendPasswordResetSuccessEmail = async (email) => {
  try {
    console.log('\n' + '='.repeat(60));
    console.log('✅ PASSWORD RESET SUCCESS EMAIL');
    console.log('='.repeat(60));
    console.log(`📬 To: ${email}`);
    console.log(`✅ Password has been successfully reset`);
    console.log(`🔐 You can now login with your new password`);
    console.log('='.repeat(60) + '\n');
    
    return { success: true, messageId: 'console-' + Date.now() };
  } catch (error) {
    console.error('Error sending password reset success email:', error);
    return { success: false, error: error.message };
  }
};

