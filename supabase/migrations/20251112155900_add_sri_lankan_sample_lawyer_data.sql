/*
  # Add Sri Lankan Sample Lawyer Data

  1. Sample Data
    - Creates 6 sample profiles with Sri Lankan names
    - Creates 6 sample lawyers with Sri Lankan locations and LKR pricing
    - Includes major Sri Lankan cities: Colombo, Kandy, Galle, Negombo
    - Consultation fees in Sri Lankan Rupees (LKR 10,000 - 18,000)
    - Languages include Sinhala, English, and Tamil
    
  2. Notes
    - Uses test email addresses with .lk domain
    - All lawyers are set as verified
    - Includes various legal specializations
*/

-- Insert sample profiles with Sri Lankan names (requires auth.users first)
DO $$
DECLARE
  user_id_1 uuid;
  user_id_2 uuid;
  user_id_3 uuid;
  user_id_4 uuid;
  user_id_5 uuid;
  user_id_6 uuid;
BEGIN
  -- Create auth users using Supabase's auth.users table
  INSERT INTO auth.users (
    instance_id,
    id,
    aud,
    role,
    email,
    encrypted_password,
    email_confirmed_at,
    raw_app_meta_data,
    raw_user_meta_data,
    created_at,
    updated_at,
    confirmation_token,
    recovery_token
  ) VALUES
    ('00000000-0000-0000-0000-000000000000', 'a1111111-1111-1111-1111-111111111111', 'authenticated', 'authenticated', 'nimal.perera@lawfirm.lk', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Nimal Perera"}', now(), now(), '', ''),
    ('00000000-0000-0000-0000-000000000000', 'a2222222-2222-2222-2222-222222222222', 'authenticated', 'authenticated', 'chamila.fernando@lawfirm.lk', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Chamila Fernando"}', now(), now(), '', ''),
    ('00000000-0000-0000-0000-000000000000', 'a3333333-3333-3333-3333-333333333333', 'authenticated', 'authenticated', 'anura.silva@lawfirm.lk', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Anura Silva"}', now(), now(), '', ''),
    ('00000000-0000-0000-0000-000000000000', 'a4444444-4444-4444-4444-444444444444', 'authenticated', 'authenticated', 'dilini.jayawardena@lawfirm.lk', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Dilini Jayawardena"}', now(), now(), '', ''),
    ('00000000-0000-0000-0000-000000000000', 'a5555555-5555-5555-5555-555555555555', 'authenticated', 'authenticated', 'rohan.wickramasinghe@lawfirm.lk', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Rohan Wickramasinghe"}', now(), now(), '', ''),
    ('00000000-0000-0000-0000-000000000000', 'a6666666-6666-6666-6666-666666666666', 'authenticated', 'authenticated', 'sanduni.rajapaksa@lawfirm.lk', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Sanduni Rajapaksa"}', now(), now(), '', '')
  ON CONFLICT (id) DO NOTHING;

  -- Insert profiles
  INSERT INTO profiles (id, full_name, email, user_type, created_at) VALUES
    ('a1111111-1111-1111-1111-111111111111', 'Nimal Perera', 'nimal.perera@lawfirm.lk', 'lawyer', now()),
    ('a2222222-2222-2222-2222-222222222222', 'Chamila Fernando', 'chamila.fernando@lawfirm.lk', 'lawyer', now()),
    ('a3333333-3333-3333-3333-333333333333', 'Anura Silva', 'anura.silva@lawfirm.lk', 'lawyer', now()),
    ('a4444444-4444-4444-4444-444444444444', 'Dilini Jayawardena', 'dilini.jayawardena@lawfirm.lk', 'lawyer', now()),
    ('a5555555-5555-5555-5555-555555555555', 'Rohan Wickramasinghe', 'rohan.wickramasinghe@lawfirm.lk', 'lawyer', now()),
    ('a6666666-6666-6666-6666-666666666666', 'Sanduni Rajapaksa', 'sanduni.rajapaksa@lawfirm.lk', 'lawyer', now())
  ON CONFLICT (email) DO NOTHING;

  -- Insert Sri Lankan lawyers
  INSERT INTO lawyers (
    id, profile_id, specialization, experience_years, rating, total_reviews, 
    consultation_fee, bio, location, languages, image_url, phone, education, bar_council_id
  ) VALUES
    (
      'b1111111-1111-1111-1111-111111111111',
      'a1111111-1111-1111-1111-111111111111',
      'Corporate Law',
      15,
      4.9,
      156,
      15000,
      'Specializing in corporate law, mergers & acquisitions, and company registration. Served as legal advisor for major Sri Lankan corporations.',
      'Colombo 07',
      ARRAY['Sinhala', 'English', 'Tamil'],
      'https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=800',
      '+94 11 234 5678',
      'LLB (University of Colombo), LLM (University of London)',
      'BASL-15234'
    ),
    (
      'b2222222-2222-2222-2222-222222222222',
      'a2222222-2222-2222-2222-222222222222',
      'Family Law',
      12,
      4.8,
      203,
      12000,
      'Expert in family law matters including divorce, custody, and maintenance. Compassionate approach to sensitive family issues.',
      'Kandy',
      ARRAY['Sinhala', 'English'],
      'https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=800',
      '+94 81 223 4567',
      'LLB (University of Peradeniya), Attorney-at-Law',
      'BASL-18765'
    ),
    (
      'b3333333-3333-3333-3333-333333333333',
      'a3333333-3333-3333-3333-333333333333',
      'Criminal Law',
      18,
      4.9,
      187,
      18000,
      'Senior criminal defense attorney with extensive experience in High Court and Supreme Court. Strong track record in criminal litigation.',
      'Colombo 03',
      ARRAY['Sinhala', 'English', 'Tamil'],
      'https://images.pexels.com/photos/5669602/pexels-photo-5669602.jpeg?auto=compress&cs=tinysrgb&w=800',
      '+94 11 567 8901',
      'LLB (University of Colombo), Attorney-at-Law',
      'BASL-12456'
    ),
    (
      'b4444444-4444-4444-4444-444444444444',
      'a4444444-4444-4444-4444-444444444444',
      'Property Law',
      10,
      4.7,
      142,
      10000,
      'Specialized in property disputes, land registration, and real estate transactions. Helping clients navigate Sri Lankan property laws.',
      'Galle',
      ARRAY['Sinhala', 'English'],
      'https://images.pexels.com/photos/5669619/pexels-photo-5669619.jpeg?auto=compress&cs=tinysrgb&w=800',
      '+94 91 234 5678',
      'LLB (University of Colombo), Notary Public',
      'BASL-19823'
    ),
    (
      'b5555555-5555-5555-5555-555555555555',
      'a5555555-5555-5555-5555-555555555555',
      'Tax Law',
      14,
      4.8,
      168,
      13000,
      'Expert in Sri Lankan tax law, VAT, and revenue compliance. Advising businesses on tax planning and audits.',
      'Colombo 05',
      ARRAY['Sinhala', 'English', 'Tamil'],
      'https://images.pexels.com/photos/6863332/pexels-photo-6863332.jpeg?auto=compress&cs=tinysrgb&w=800',
      '+94 11 345 6789',
      'LLB, LLM in Tax Law (University of Colombo)',
      'BASL-16789'
    ),
    (
      'b6666666-6666-6666-6666-666666666666',
      'a6666666-6666-6666-6666-666666666666',
      'IP Law',
      9,
      4.7,
      124,
      11000,
      'Intellectual property specialist focusing on trademarks, patents, and copyright protection for Sri Lankan businesses.',
      'Negombo',
      ARRAY['Sinhala', 'English'],
      'https://images.pexels.com/photos/5668772/pexels-photo-5668772.jpeg?auto=compress&cs=tinysrgb&w=800',
      '+94 31 223 4567',
      'LLB (University of Colombo), LLM in IP Law',
      'BASL-17234'
    )
  ON CONFLICT (id) DO UPDATE SET
    specialization = EXCLUDED.specialization,
    experience_years = EXCLUDED.experience_years,
    rating = EXCLUDED.rating,
    total_reviews = EXCLUDED.total_reviews,
    consultation_fee = EXCLUDED.consultation_fee,
    bio = EXCLUDED.bio,
    location = EXCLUDED.location,
    languages = EXCLUDED.languages,
    image_url = EXCLUDED.image_url,
    phone = EXCLUDED.phone,
    education = EXCLUDED.education,
    bar_council_id = EXCLUDED.bar_council_id,
    updated_at = now();
END $$;
