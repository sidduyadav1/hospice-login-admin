#!/usr/bin/env node

/**
 * Integration Test Script for HospiceConnect Unified System
 * Tests the complete flow from login to admin portal access
 */

import fetch from 'node-fetch';

const BASE_URL = 'http://localhost:3001';
const TEST_EMAIL = 'admin@hospiceconnect.com';
const TEST_PASSWORD = 'Admin@123!';

console.log('🧪 Testing HospiceConnect Unified System Integration...\n');

async function testHealthCheck() {
  console.log('1. Testing server health check...');
  try {
    const response = await fetch(`${BASE_URL}/api/health`);
    const data = await response.json();
    
    if (data.success) {
      console.log('✅ Server is running and healthy');
      return true;
    } else {
      console.log('❌ Server health check failed');
      return false;
    }
  } catch (error) {
    console.log('❌ Server is not running or not accessible');
    console.log('   Make sure to start the backend server first:');
    console.log('   cd backend && npm start');
    return false;
  }
}

async function testLogin() {
  console.log('\n2. Testing admin login...');
  try {
    const response = await fetch(`${BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: TEST_EMAIL,
        password: TEST_PASSWORD
      })
    });

    const data = await response.json();
    
    if (data.success && data.token) {
      console.log('✅ Login successful');
      console.log(`   User: ${data.user.name} (${data.user.email})`);
      console.log(`   Role: ${data.user.role}`);
      return data.token;
    } else {
      console.log('❌ Login failed:', data.message);
      return null;
    }
  } catch (error) {
    console.log('❌ Login request failed:', error.message);
    return null;
  }
}

async function testAdminAccess(token) {
  console.log('\n3. Testing admin portal access...');
  try {
    const response = await fetch(`${BASE_URL}/api/admin/submissions`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    const data = await response.json();
    
    if (data.success) {
      console.log('✅ Admin portal access successful');
      console.log(`   Found ${data.submissions.length} submissions`);
      return true;
    } else {
      console.log('❌ Admin portal access failed:', data.error);
      return false;
    }
  } catch (error) {
    console.log('❌ Admin portal request failed:', error.message);
    return false;
  }
}

async function testAdminStats(token) {
  console.log('\n4. Testing admin statistics...');
  try {
    const response = await fetch(`${BASE_URL}/api/admin/stats`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    const data = await response.json();
    
    if (data.success) {
      console.log('✅ Admin statistics retrieved successfully');
      console.log(`   Total submissions: ${data.stats.total}`);
      console.log(`   Today's submissions: ${data.stats.today}`);
      console.log(`   Urgent submissions: ${data.stats.urgent}`);
      return true;
    } else {
      console.log('❌ Admin statistics failed:', data.error);
      return false;
    }
  } catch (error) {
    console.log('❌ Admin statistics request failed:', error.message);
    return false;
  }
}

async function runTests() {
  console.log('🚀 Starting integration tests...\n');
  
  // Test 1: Health check
  const isHealthy = await testHealthCheck();
  if (!isHealthy) {
    console.log('\n❌ Integration tests failed - server not accessible');
    process.exit(1);
  }

  // Test 2: Login
  const token = await testLogin();
  if (!token) {
    console.log('\n❌ Integration tests failed - login unsuccessful');
    process.exit(1);
  }

  // Test 3: Admin access
  const adminAccess = await testAdminAccess(token);
  if (!adminAccess) {
    console.log('\n❌ Integration tests failed - admin access denied');
    process.exit(1);
  }

  // Test 4: Admin stats
  const adminStats = await testAdminStats(token);
  if (!adminStats) {
    console.log('\n❌ Integration tests failed - admin stats unavailable');
    process.exit(1);
  }

  console.log('\n🎉 All integration tests passed!');
  console.log('\n📋 Integration Summary:');
  console.log('   ✅ Server is running and healthy');
  console.log('   ✅ Authentication system is working');
  console.log('   ✅ Admin portal is accessible');
  console.log('   ✅ Database connections are working');
  console.log('\n🌐 Your unified HospiceConnect system is ready!');
  console.log('\n📖 Next steps:');
  console.log('   1. Start the frontend: npm run dev');
  console.log('   2. Open http://localhost:5173');
  console.log('   3. Login with: admin@hospiceconnect.com / Admin@123!');
  console.log('   4. Click "Go to Admin Portal" to access submissions');
}

// Run the tests
runTests().catch(error => {
  console.error('\n💥 Integration test error:', error);
  process.exit(1);
});

