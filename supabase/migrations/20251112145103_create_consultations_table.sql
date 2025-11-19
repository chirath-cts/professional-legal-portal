/*
  # Create Consultations and Availability Tables

  1. New Tables
    - `consultations`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references profiles)
      - `lawyer_id` (uuid, references lawyers)
      - `date` (date)
      - `time_slot` (text)
      - `status` (text) - 'pending', 'confirmed', 'completed', 'cancelled'
      - `notes` (text)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS on consultations table
    - Users can view their own consultations
    - Lawyers can view consultations assigned to them
    - Users can create consultations
    - Users and lawyers can update their own consultations
*/

-- Create consultations table
CREATE TABLE IF NOT EXISTS consultations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  lawyer_id uuid NOT NULL REFERENCES lawyers(id) ON DELETE CASCADE,
  date date NOT NULL,
  time_slot text NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
  notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE consultations ENABLE ROW LEVEL SECURITY;

-- Consultations policies
CREATE POLICY "Users can view their own consultations"
  ON consultations FOR SELECT
  TO authenticated
  USING (
    auth.uid() = user_id OR
    EXISTS (
      SELECT 1 FROM lawyers
      WHERE lawyers.id = consultations.lawyer_id
      AND lawyers.profile_id = auth.uid()
    )
  );

CREATE POLICY "Users can create consultations"
  ON consultations FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users and lawyers can update consultations"
  ON consultations FOR UPDATE
  TO authenticated
  USING (
    auth.uid() = user_id OR
    EXISTS (
      SELECT 1 FROM lawyers
      WHERE lawyers.id = consultations.lawyer_id
      AND lawyers.profile_id = auth.uid()
    )
  )
  WITH CHECK (
    auth.uid() = user_id OR
    EXISTS (
      SELECT 1 FROM lawyers
      WHERE lawyers.id = consultations.lawyer_id
      AND lawyers.profile_id = auth.uid()
    )
  );

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_consultations_user_id ON consultations(user_id);
CREATE INDEX IF NOT EXISTS idx_consultations_lawyer_id ON consultations(lawyer_id);
CREATE INDEX IF NOT EXISTS idx_consultations_date ON consultations(date);
CREATE INDEX IF NOT EXISTS idx_consultations_status ON consultations(status);