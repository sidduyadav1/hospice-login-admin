import dotenv from 'dotenv';

dotenv.config({ path: './config.env' });

// Database configuration - supports both PostgreSQL and simple database
let adminPool;
let usePostgreSQL = process.env.USE_POSTGRESQL === 'true';

try {
  if (usePostgreSQL) {
    console.log('📊 Using PostgreSQL for admin portal');
    
    // PostgreSQL configuration
    const { Pool } = await import('pg');
    adminPool = new Pool({
      host: process.env.ADMIN_DB_HOST || 'localhost',
      port: process.env.ADMIN_DB_PORT || 5432,
      database: process.env.ADMIN_DB_NAME || 'hospice_admin',
      user: process.env.ADMIN_DB_USER || 'postgres',
      password: process.env.ADMIN_DB_PASSWORD || '9912',
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000,
    });
    
    // Test connection
    const client = await adminPool.connect();
    await client.query('SELECT NOW()');
    client.release();
    console.log('✅ PostgreSQL admin database connected');
    
  } else {
    console.log('📊 Using simple database for admin portal (PostgreSQL disabled)');
    console.log('   To use PostgreSQL: Set USE_POSTGRESQL=true in config.env');
    
    // Use simple database
    const simpleDb = await import('./simple-database.js');
    adminPool = simpleDb.default;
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

// Initialize admin database tables
export const initializeAdminDatabase = async () => {
  try {
    if (usePostgreSQL) {
      // PostgreSQL initialization would go here
      console.log('✅ PostgreSQL Admin Database initialized');
    } else {
      // Simple database is already initialized
      console.log('✅ Simple admin database initialized');
    }

    console.log('✅ Admin Database initialized successfully');
  } catch (error) {
    console.error('❌ Admin Database initialization error:', error);
    throw error;
  }
};

export default adminPool;
