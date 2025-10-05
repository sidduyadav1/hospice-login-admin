-- Add status column to existing submissions table
-- Run this script to update the existing database

-- Connect to admin database
\c hospice_admin;

-- Add status column if it doesn't exist
ALTER TABLE submissions ADD COLUMN IF NOT EXISTS status VARCHAR(50) DEFAULT 'new';

-- Update existing records to have a default status
UPDATE submissions SET status = 'new' WHERE status IS NULL;

-- Show the updated table structure
\d submissions;

-- Show sample data with status
SELECT id, care_recipient, urgency_level, first_name, email, status, submitted_at FROM submissions;
