/*
  # Create Professional Service Provider Portal Schema

  1. New Tables
    - `profiles`
      - `id` (uuid, primary key, references auth.users)
      - `full_name` (text)
      - `email` (text)
      - `user_type` (text) - 'user' or 'lawyer'
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
    
    - `lawyers`
      - `id` (uuid, primary key)
      - `profile_id` (uuid, references profiles)
      - `specialization` (text)
      - `experience_years` (integer)
      - `bio` (text)
      - `rating` (numeric)
      - `total_reviews` (integer)
      - `phone` (text)
      - `location` (text)
      - `consultation_fee` (numeric)
      - `image_url` (text)
      - `languages` (text array)
      - `education` (text)
      - `bar_council_id` (text)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Profiles: Users can read all profiles, but only update their own
    - Lawyers: Anyone can read lawyer profiles, only the lawyer can update their own profile
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  email text UNIQUE NOT NULL,
  user_type text NOT NULL DEFAULT 'user' CHECK (user_type IN ('user', 'lawyer')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create lawyers table
CREATE TABLE IF NOT EXISTS lawyers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid UNIQUE REFERENCES profiles(id) ON DELETE CASCADE,
  specialization text NOT NULL,
  experience_years integer DEFAULT 0,
  bio text,
  rating numeric(3,2) DEFAULT 0.00 CHECK (rating >= 0 AND rating <= 5),
  total_reviews integer DEFAULT 0,
  phone text,
  location text,
  consultation_fee numeric(10,2),
  image_url text,
  languages text[] DEFAULT ARRAY['English'],
  education text,
  bar_council_id text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE lawyers ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Anyone can view profiles"
  ON profiles FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can insert their own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Lawyers policies
CREATE POLICY "Anyone can view lawyer profiles"
  ON lawyers FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE POLICY "Lawyers can insert their own profile"
  ON lawyers FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.id = profile_id
      AND profiles.user_type = 'lawyer'
    )
  );

CREATE POLICY "Lawyers can update their own profile"
  ON lawyers FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.id = profile_id
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.id = profile_id
    )
  );

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_profiles_user_type ON profiles(user_type);
CREATE INDEX IF NOT EXISTS idx_profiles_email ON profiles(email);
CREATE INDEX IF NOT EXISTS idx_lawyers_profile_id ON lawyers(profile_id);
CREATE INDEX IF NOT EXISTS idx_lawyers_specialization ON lawyers(specialization);
CREATE INDEX IF NOT EXISTS idx_lawyers_rating ON lawyers(rating DESC);