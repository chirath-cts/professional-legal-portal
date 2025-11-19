/*
  # Add User Role and Create Admin User
  
  This migration adds role management to the profiles table and creates an admin user
  for testing purposes.
  
  1. Changes
    - Add `user_role` column to profiles table with values: 'admin', 'lawyer', 'user'
    - Update existing profiles to have default 'user' role
    - Update lawyer profiles to have 'lawyer' role
  
  2. Notes
    - The admin user credentials will be created separately via Supabase auth
    - Email: admin@legalportal.lk
    - This migration prepares the schema for role-based access control
*/

-- Add user_role column to profiles table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'user_role'
  ) THEN
    ALTER TABLE profiles ADD COLUMN user_role text NOT NULL DEFAULT 'user' CHECK (user_role IN ('admin', 'lawyer', 'user'));
  END IF;
END $$;

-- Update existing user_type column to user_role for lawyers
UPDATE profiles
SET user_role = 'lawyer'
WHERE user_type = 'lawyer' AND user_role = 'user';

-- Create index for user_role
CREATE INDEX IF NOT EXISTS idx_profiles_user_role ON profiles(user_role);