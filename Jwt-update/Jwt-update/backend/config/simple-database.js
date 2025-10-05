// Simple in-memory database for testing without PostgreSQL
// This is a temporary solution until PostgreSQL is properly installed

let users = [];
let otpTokens = [];
let passwordResetTokens = [];
let submissions = [];

// Initialize with default admin user
const initializeSimpleDatabase = () => {
  // Check if admin user already exists
  const adminExists = users.find(user => user.email === 'theajey001@gmail.com');
  
  if (!adminExists) {
    // Add default admin user (password: Admin@123!)
    users.push({
      id: 1,
      email: 'theajey001@gmail.com',
      password_hash: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // Admin@123!
      name: 'HospiceConnect Admin',
      role: 'admin',
      created_at: new Date(),
      updated_at: new Date()
    });
    console.log('✅ Default admin user created: theajey001@gmail.com');
  }
  
  // Add sample submissions for testing
  if (submissions.length === 0) {
    submissions.push(
      {
        id: 1,
        care_recipient: 'John Smith',
        main_concern: 'End-stage cancer care',
        medical_situation: 'Patient requires palliative care and pain management',
        current_care_location: 'Home',
        urgency_level: 'urgent',
        first_name: 'John',
        phone: '555-0123',
        email: 'john.smith@email.com',
        best_time: 'Morning',
        care_preference: 'In-home care preferred',
        insurance_coverage: 'Medicare',
        special_requests: 'Patient prefers family involvement in care decisions',
        terms_consent: true,
        submitted_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
        updated_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
      },
      {
        id: 2,
        care_recipient: 'Mary Johnson',
        main_concern: 'Dementia care',
        medical_situation: 'Advanced Alzheimer\'s disease, requires 24/7 supervision',
        current_care_location: 'Assisted Living Facility',
        urgency_level: 'moderate',
        first_name: 'Mary',
        phone: '555-0456',
        email: 'mary.johnson@email.com',
        best_time: 'Afternoon',
        care_preference: 'Specialized dementia care',
        insurance_coverage: 'Private Insurance',
        special_requests: 'Family requests regular updates on care plan',
        terms_consent: true,
        submitted_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
        updated_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
      },
      {
        id: 3,
        care_recipient: 'Robert Davis',
        main_concern: 'Heart failure management',
        medical_situation: 'Congestive heart failure, needs medication management',
        current_care_location: 'Hospital',
        urgency_level: 'low',
        first_name: 'Robert',
        phone: '555-0789',
        email: 'robert.davis@email.com',
        best_time: 'Evening',
        care_preference: 'Transition to home care',
        insurance_coverage: 'Medicaid',
        special_requests: 'Patient has mobility issues, needs wheelchair access',
        terms_consent: true,
        submitted_at: new Date(), // Today
        updated_at: new Date()
      }
    );
    console.log('✅ Sample submissions added to database');
  }
  
  console.log('✅ Simple database initialized');
};

// Database operations
const db = {
  // Users
  async query(sql, params = []) {
    // Simulate database query based on SQL
    if (sql.includes('SELECT') && sql.includes('users') && sql.includes('email')) {
      const email = params[0];
      const user = users.find(u => u.email === email);
      return { rows: user ? [user] : [] };
    }
    
    if (sql.includes('INSERT') && sql.includes('users')) {
      const newUser = {
        id: users.length + 1,
        email: params[0],
        password_hash: params[1],
        name: params[2],
        role: params[3] || 'admin',
        created_at: new Date(),
        updated_at: new Date()
      };
      users.push(newUser);
      return { rows: [{ id: newUser.id }] };
    }
    
    if (sql.includes('UPDATE') && sql.includes('users') && sql.includes('password_hash')) {
      const email = params[1];
      const user = users.find(u => u.email === email);
      if (user) {
        user.password_hash = params[0];
        user.updated_at = new Date();
        console.log('🔍 Simple DB: Updated password for user:', email);
        return { rowCount: 1 };
      }
      console.log('❌ Simple DB: User not found for password update:', email);
      return { rowCount: 0 };
    }
    
    // OTP Tokens
    if (sql.includes('INSERT') && sql.includes('otp_tokens')) {
      const newOTP = {
        id: otpTokens.length + 1,
        email: params[0],
        otp_code: params[1],
        expires_at: params[2],
        used: false,
        created_at: new Date()
      };
      otpTokens.push(newOTP);
      return { rows: [{ id: newOTP.id }] };
    }
    
    if (sql.includes('SELECT') && sql.includes('otp_tokens') && sql.includes('email') && sql.includes('otp_code')) {
      const email = params[0];
      const otpCode = params[1];
      const otp = otpTokens.find(o => o.email === email && o.otp_code === otpCode && !o.used);
      return { rows: otp ? [otp] : [] };
    }
    
    if (sql.includes('UPDATE') && sql.includes('otp_tokens') && sql.includes('used')) {
      const id = params[0];
      const otp = otpTokens.find(o => o.id === id);
      if (otp) {
        otp.used = true;
        return { rowCount: 1 };
      }
      return { rowCount: 0 };
    }
    
    if (sql.includes('UPDATE') && sql.includes('otp_tokens') && sql.includes('email')) {
      const email = params[0];
      otpTokens.forEach(otp => {
        if (otp.email === email) otp.used = true;
      });
      return { rowCount: 1 };
    }
    
    // Password Reset Tokens
    if (sql.includes('INSERT') && sql.includes('password_reset_tokens')) {
      const newToken = {
        id: passwordResetTokens.length + 1,
        email: params[0],
        token: params[1],
        expires_at: params[2],
        used: false,
        created_at: new Date()
      };
      passwordResetTokens.push(newToken);
      return { rows: [{ id: newToken.id }] };
    }
    
    if (sql.includes('SELECT') && sql.includes('password_reset_tokens') && sql.includes('token')) {
      const token = params[0];
      const resetToken = passwordResetTokens.find(t => t.token === token && !t.used);
      return { rows: resetToken ? [resetToken] : [] };
    }
    
    if (sql.includes('UPDATE') && sql.includes('password_reset_tokens') && sql.includes('used')) {
      const token = params[0];
      const resetToken = passwordResetTokens.find(t => t.token === token);
      if (resetToken) {
        resetToken.used = true;
        return { rowCount: 1 };
      }
      return { rowCount: 0 };
    }
    
    if (sql.includes('UPDATE') && sql.includes('password_reset_tokens') && sql.includes('email')) {
      const email = params[0];
      passwordResetTokens.forEach(token => {
        if (token.email === email) token.used = true;
      });
      return { rowCount: 1 };
    }
    
    // Submissions queries
    if (sql.includes('SELECT') && sql.includes('submissions') && sql.includes('ORDER BY')) {
      // Return all submissions sorted by submitted_at DESC
      const sortedSubmissions = [...submissions].sort((a, b) => new Date(b.submitted_at) - new Date(a.submitted_at));
      return { rows: sortedSubmissions };
    }
    
    if (sql.includes('INSERT') && sql.includes('submissions')) {
      const newSubmission = {
        id: submissions.length + 1,
        care_recipient: params[0],
        main_concern: params[1],
        medical_situation: params[2],
        current_care_location: params[3],
        urgency_level: params[4],
        first_name: params[5],
        phone: params[6],
        email: params[7],
        best_time: params[8],
        care_preference: params[9],
        insurance_coverage: params[10],
        special_requests: params[11],
        terms_consent: params[12],
        submitted_at: new Date(),
        updated_at: new Date()
      };
      submissions.push(newSubmission);
      return { rows: [{ id: newSubmission.id }] };
    }
    
    if (sql.includes('UPDATE') && sql.includes('submissions') && sql.includes('phone') && sql.includes('email')) {
      const phone = params[0];
      const email = params[1];
      const id = params[2];
      const submission = submissions.find(s => s.id === parseInt(id));
      if (submission) {
        submission.phone = phone;
        submission.email = email;
        submission.updated_at = new Date();
        return { rowCount: 1, rows: [submission] };
      }
      return { rowCount: 0 };
    }
    
    if (sql.includes('DELETE') && sql.includes('submissions')) {
      const id = params[0];
      const index = submissions.findIndex(s => s.id === parseInt(id));
      if (index !== -1) {
        submissions.splice(index, 1);
        return { rowCount: 1 };
      }
      return { rowCount: 0 };
    }
    
    return { rows: [], rowCount: 0 };
  }
};

// Initialize database
initializeSimpleDatabase();

export default db;

