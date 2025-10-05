-- PostgreSQL Database Setup for HospiceConnect
-- Run this script to create the databases and tables

-- Create databases
CREATE DATABASE hospice_auth;
CREATE DATABASE hospice_admin;

-- Create user (optional - you can use existing postgres user)
-- CREATE USER hospice_user WITH PASSWORD 'hospice123';
-- GRANT ALL PRIVILEGES ON DATABASE hospice_auth TO hospice_user;
-- GRANT ALL PRIVILEGES ON DATABASE hospice_admin TO hospice_user;

-- Connect to authentication database
\c hospice_auth;

-- Create users table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(255),
    role VARCHAR(50) DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create OTP tokens table
CREATE TABLE otp_tokens (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) NOT NULL,
    otp VARCHAR(6) NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    used BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create password reset tokens table
CREATE TABLE password_reset_tokens (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) NOT NULL,
    token VARCHAR(255) NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    used BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert default admin user
INSERT INTO users (email, password_hash, name, role) VALUES 
('theajey001@gmail.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'HospiceConnect Admin', 'admin');

-- Connect to admin database
\c hospice_admin;

-- Create submissions table
CREATE TABLE submissions (
    id SERIAL PRIMARY KEY,
    care_recipient VARCHAR(255) NOT NULL,
    main_concern TEXT,
    medical_situation TEXT,
    current_care_location VARCHAR(255),
    urgency_level VARCHAR(50),
    first_name VARCHAR(255),
    phone VARCHAR(20),
    email VARCHAR(255),
    best_time VARCHAR(100),
    care_preference TEXT,
    insurance_coverage VARCHAR(255),
    special_requests TEXT,
    terms_consent BOOLEAN DEFAULT FALSE,
    status VARCHAR(50) DEFAULT 'new',
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample submissions
INSERT INTO submissions (care_recipient, main_concern, medical_situation, current_care_location, urgency_level, first_name, phone, email, best_time, care_preference, insurance_coverage, special_requests, terms_consent, status, submitted_at, updated_at) VALUES 
('John Smith', 'End-stage cancer care', 'Patient requires palliative care and pain management', 'Home', 'urgent', 'John', '555-0123', 'john.smith@email.com', 'Morning', 'In-home care preferred', 'Medicare', 'Patient prefers family involvement in care decisions', true, 'new', NOW() - INTERVAL '2 days', NOW() - INTERVAL '2 days'),
('Mary Johnson', 'Dementia care', 'Advanced Alzheimer''s disease, requires 24/7 supervision', 'Assisted Living Facility', 'moderate', 'Mary', '555-0456', 'mary.johnson@email.com', 'Afternoon', 'Specialized dementia care', 'Private Insurance', 'Family requests regular updates on care plan', true, 'referred', NOW() - INTERVAL '1 day', NOW() - INTERVAL '1 day'),
('Robert Davis', 'Heart failure management', 'Congestive heart failure, needs medication management', 'Hospital', 'low', 'Robert', '555-0789', 'robert.davis@email.com', 'Evening', 'Transition to home care', 'Medicaid', 'Patient has mobility issues, needs wheelchair access', true, 'visited', NOW(), NOW());

-- Show created tables
\c hospice_auth;
\dt

\c hospice_admin;
\dt

-- Show sample data
SELECT 'Authentication Database - Users:' as info;
\c hospice_auth;
SELECT id, email, name, role, created_at FROM users;

SELECT 'Admin Database - Submissions:' as info;
\c hospice_admin;
SELECT id, care_recipient, urgency_level, first_name, email, submitted_at FROM submissions;

