import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

console.log('🚀 Setting up HospiceConnect Backend...\n');

// Check if PostgreSQL is running
console.log('📊 Checking PostgreSQL connection...');
try {
  // This will be handled by the database connection in the main server
  console.log('✅ PostgreSQL check will be performed when server starts\n');
} catch (error) {
  console.log('⚠️  PostgreSQL connection will be tested when server starts\n');
}

// Create .env file if it doesn't exist
const envPath = './config.env';
if (!fs.existsSync(envPath)) {
  console.log('📝 Creating environment configuration...');
  const envContent = `# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=hospice_connect
DB_USER=postgres
DB_PASSWORD=your_password_here

# JWT Configuration
JWT_SECRET=hospice-connect-admin-secret-key-2024

# Email Configuration (using Gmail SMTP)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=theajey001@gmail.com
EMAIL_PASS=your_app_password_here

# Server Configuration
PORT=3001
NODE_ENV=development`;

  fs.writeFileSync(envPath, envContent);
  console.log('✅ Environment file created: config.env');
  console.log('⚠️  Please update the database password and email app password in config.env\n');
} else {
  console.log('✅ Environment file already exists\n');
}

console.log('📦 Installing dependencies...');
try {
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Dependencies installed successfully\n');
} catch (error) {
  console.error('❌ Failed to install dependencies:', error.message);
  process.exit(1);
}

console.log('🎉 Setup completed successfully!');
console.log('\n📋 Next steps:');
console.log('1. Update config.env with your PostgreSQL password');
console.log('2. Set up Gmail App Password for email service');
console.log('3. Create PostgreSQL database: CREATE DATABASE hospice_connect;');
console.log('4. Start the server: npm run dev');
console.log('\n🔧 Configuration needed:');
console.log('- Database password in config.env');
console.log('- Gmail App Password in config.env (for sending OTP emails)');
console.log('\n📧 Email setup:');
console.log('- Enable 2-factor authentication on Gmail');
console.log('- Generate App Password: https://myaccount.google.com/apppasswords');
console.log('- Use the App Password in EMAIL_PASS field');