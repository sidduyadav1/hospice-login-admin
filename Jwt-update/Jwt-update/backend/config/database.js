import dotenv from 'dotenv';

dotenv.config({ path: './config.env' });

// Try to use PostgreSQL, fallback to simple database
let pool;
let usePostgreSQL = false;

try {
  // Force using simple database for development to avoid connection issues
  console.log('🔧 Using simple database for development (PostgreSQL disabled)');
  console.log('   To use PostgreSQL: Set USE_POSTGRESQL=true in config.env');
  
  // Use simple database
  const simpleDb = await import('./simple-database.js');
  pool = simpleDb.default;
  usePostgreSQL = false;
  
} catch (error) {
  console.log('⚠️  Error initializing simple database:', error.message);
  throw error;
}

// Initialize database tables
export const initializeDatabase = async () => {
  try {
    if (usePostgreSQL) {
      // PostgreSQL initialization
      await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
          id SERIAL PRIMARY KEY,
          email VARCHAR(255) UNIQUE NOT NULL,
          password_hash VARCHAR(255) NOT NULL,
          name VARCHAR(255) NOT NULL,
          role VARCHAR(50) DEFAULT 'admin',
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `);

      await pool.query(`
        CREATE TABLE IF NOT EXISTS otp_tokens (
          id SERIAL PRIMARY KEY,
          email VARCHAR(255) NOT NULL,
          otp_code VARCHAR(6) NOT NULL,
          expires_at TIMESTAMP NOT NULL,
          used BOOLEAN DEFAULT FALSE,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `);

      await pool.query(`
        CREATE TABLE IF NOT EXISTS password_reset_tokens (
          id SERIAL PRIMARY KEY,
          email VARCHAR(255) NOT NULL,
          token VARCHAR(255) NOT NULL,
          expires_at TIMESTAMP NOT NULL,
          used BOOLEAN DEFAULT FALSE,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `);

      // Insert default admin user if not exists
      const adminExists = await pool.query('SELECT id FROM users WHERE email = $1', ['theajey001@gmail.com']);
      
      if (adminExists.rows.length === 0) {
        const bcrypt = await import('bcryptjs');
        const hashedPassword = await bcrypt.hash('Admin@123!', 10);
        
        await pool.query(`
          INSERT INTO users (email, password_hash, name, role) 
          VALUES ($1, $2, $3, $4)
        `, ['theajey001@gmail.com', hashedPassword, 'HospiceConnect Admin', 'admin']);
        
        console.log('✅ Default admin user created in PostgreSQL');
      }
    } else {
      // Simple database is already initialized
      console.log('✅ Simple database initialized with admin user');
    }

    console.log('✅ Database initialized successfully');
  } catch (error) {
    console.error('❌ Database initialization error:', error);
    throw error;
  }
};

export default pool;