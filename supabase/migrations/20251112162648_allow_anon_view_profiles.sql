/*
  # Allow anonymous users to view profiles
  
  This migration allows anonymous (non-authenticated) users to view profiles,
  which is necessary for displaying lawyer names on the public home page.
  
  Changes:
    - Drop existing "Anyone can view profiles" policy (which only allowed authenticated users)
    - Create new policy allowing both authenticated and anonymous users to view profiles
*/

-- Drop the existing restrictive policy
DROP POLICY IF EXISTS "Anyone can view profiles" ON profiles;

-- Create new policy that allows both authenticated and anonymous users to view profiles
CREATE POLICY "Public can view profiles"
  ON profiles FOR SELECT
  TO authenticated, anon
  USING (true);