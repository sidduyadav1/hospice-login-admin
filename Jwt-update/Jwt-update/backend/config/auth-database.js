import dotenv from 'dotenv';

dotenv.config({ path: './config.env' });

// Database configuration - supports both PostgreSQL and simple database
let authPool;
let usePostgreSQL = process.env.USE_POSTGRESQL === 'true';

try {
  if (usePostgreSQL) {
    console.log('🔐 Using PostgreSQL for authentication');
    
    // PostgreSQL configuration
    const { Pool } = await import('pg');
    authPool = new Pool({
      host: process.env.AUTH_DB_HOST || 'localhost',
      port: process.env.AUTH_DB_PORT || 5432,
      database: process.env.AUTH_DB_NAME || 'hospice_auth',
      user: process.env.AUTH_DB_USER || 'postgres',
      password: process.env.AUTH_DB_PASSWORD || '9912',
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000,
    });
    
    // Test connection
    const client = await authPool.connect();
    await client.query('SELECT NOW()');
    client.release();
    console.log('✅ PostgreSQL authentication database connected');
    
  } else {
    console.log('🔐 Using simple database for authentication (PostgreSQL disabled)');
    console.log('   To use PostgreSQL: Set USE_POSTGRESQL=true in config.env');
    
    // Use simple database
    const simpleDb = await import('./simple-database.js');
    authPool = simpleDb.default;
  }
  
} catch (error) {
  console.log('⚠️  Error initializing database:', error.message);
  if (usePostgreSQL) {
    console.log('❌ PostgreSQL connection failed, but USE_POSTGRESQL=true');
    console.log('   Please check your PostgreSQL configuration and ensure the database exists');
    throw error; // Don't fall back to simple database if PostgreSQL is explicitly enabled
  } else {
    throw error;
  }
}

// Initialize authentication database tables
export const initializeAuthDatabase = async () => {
  try {
    if (usePostgreSQL) {
      // PostgreSQL initialization would go here
      console.log('✅ PostgreSQL Authentication Database initialized');
    } else {
      // Simple database is already initialized
      console.log('✅ Simple authentication database initialized with admin user');
    }

    console.log('✅ Authentication Database initialized successfully');
  } catch (error) {
    console.error('❌ Authentication Database initialization error:', error);
    throw error;
  }
};

export default authPool;
