// Test script to verify the system is working
import fetch from 'node-fetch';

const testAPI = async () => {
  console.log('🧪 Testing HospiceConnect System...\n');
  
  try {
    // Test health endpoint
    console.log('1. Testing backend health...');
    const healthResponse = await fetch('http://localhost:3001/api/health');
    const healthData = await healthResponse.json();
    console.log('✅ Backend is running:', healthData.message);
    
    // Test forgot password endpoint
    console.log('\n2. Testing forgot password...');
    const forgotResponse = await fetch('http://localhost:3001/api/auth/forgot-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'theajey001@gmail.com' })
    });
    const forgotData = await forgotResponse.json();
    console.log('✅ Forgot password response:', forgotData.message);
    
    if (forgotData.token) {
      console.log('🔑 Reset token generated:', forgotData.token.substring(0, 20) + '...');
      
      // Test OTP verification (using a test OTP)
      console.log('\n3. Testing OTP verification...');
      const otpResponse = await fetch('http://localhost:3001/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          otp: '123456', // This will fail, but we can see the response
          token: forgotData.token 
        })
      });
      const otpData = await otpResponse.json();
      console.log('📱 OTP verification response:', otpData.message);
    }
    
    console.log('\n🎉 System test completed!');
    console.log('\n📋 Next steps:');
    console.log('1. Open http://localhost:5173 in your browser');
    console.log('2. Click "Forgot your password?"');
    console.log('3. Enter: theajey001@gmail.com');
    console.log('4. Check the console for the OTP code');
    console.log('5. Use the OTP code to reset your password');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
    console.log('\n🔧 Troubleshooting:');
    console.log('1. Make sure backend is running: cd backend && node server.js');
    console.log('2. Make sure frontend is running: npm run dev');
    console.log('3. Check that ports 3001 and 5173 are available');
  }
};

testAPI();

