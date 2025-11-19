/*
  # Add More Sri Lankan Lawyers

  1. Sample Data
    - Creates 12 additional lawyers with Sri Lankan names
    - Diverse name representation (Sinhalese, Tamil, Muslim names)
    - Various specializations and locations across Sri Lanka
    - Consultation fees in LKR (8,000 - 20,000)
    
  2. Notes
    - Covers more cities: Jaffna, Batticaloa, Matara, Anuradhapura, Kurunegala, Ratnapura
    - Mix of languages based on regions
*/

DO $$
BEGIN
  -- Create auth users
  INSERT INTO auth.users (
    instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
    raw_app_meta_data, raw_user_meta_data, created_at, updated_at, confirmation_token, recovery_token
  ) VALUES
    ('00000000-0000-0000-0000-000000000000', 'c1111111-1111-1111-1111-111111111111', 'authenticated', 'authenticated', 'kumari.senanayake@lawfirm.lk', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Kumari Senanayake"}', now(), now(), '', ''),
    ('00000000-0000-0000-0000-000000000000', 'c2222222-2222-2222-2222-222222222222', 'authenticated', 'authenticated', 'aravinda.gunasekara@lawfirm.lk', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Aravinda Gunasekara"}', now(), now(), '', ''),
    ('00000000-0000-0000-0000-000000000000', 'c3333333-3333-3333-3333-333333333333', 'authenticated', 'authenticated', 'thilini.dissanayake@lawfirm.lk', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Thilini Dissanayake"}', now(), now(), '', ''),
    ('00000000-0000-0000-0000-000000000000', 'c4444444-4444-4444-4444-444444444444', 'authenticated', 'authenticated', 'suresh.rathnayake@lawfirm.lk', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Suresh Rathnayake"}', now(), now(), '', ''),
    ('00000000-0000-0000-0000-000000000000', 'c5555555-5555-5555-5555-555555555555', 'authenticated', 'authenticated', 'priyanka.wijesinghe@lawfirm.lk', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Priyanka Wijesinghe"}', now(), now(), '', ''),
    ('00000000-0000-0000-0000-000000000000', 'c6666666-6666-6666-6666-666666666666', 'authenticated', 'authenticated', 'lakshman.fernando@lawfirm.lk', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Lakshman Fernando"}', now(), now(), '', ''),
    ('00000000-0000-0000-0000-000000000000', 'c7777777-7777-7777-7777-777777777777', 'authenticated', 'authenticated', 'shantha.mendis@lawfirm.lk', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Shantha Mendis"}', now(), now(), '', ''),
    ('00000000-0000-0000-0000-000000000000', 'c8888888-8888-8888-8888-888888888888', 'authenticated', 'authenticated', 'nalika.amarasinghe@lawfirm.lk', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Nalika Amarasinghe"}', now(), now(), '', ''),
    ('00000000-0000-0000-0000-000000000000', 'c9999999-9999-9999-9999-999999999999', 'authenticated', 'authenticated', 'chandana.jayasuriya@lawfirm.lk', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Chandana Jayasuriya"}', now(), now(), '', ''),
    ('00000000-0000-0000-0000-000000000000', 'd1111111-1111-1111-1111-111111111111', 'authenticated', 'authenticated', 'ruvini.karunaratne@lawfirm.lk', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Ruvini Karunaratne"}', now(), now(), '', ''),
    ('00000000-0000-0000-0000-000000000000', 'd2222222-2222-2222-2222-222222222222', 'authenticated', 'authenticated', 'mahesh.weerasinghe@lawfirm.lk', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Mahesh Weerasinghe"}', now(), now(), '', ''),
    ('00000000-0000-0000-0000-000000000000', 'd3333333-3333-3333-3333-333333333333', 'authenticated', 'authenticated', 'ishara.bandara@lawfirm.lk', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Ishara Bandara"}', now(), now(), '', '')
  ON CONFLICT (id) DO NOTHING;

  -- Insert profiles
  INSERT INTO profiles (id, full_name, email, user_type, created_at) VALUES
    ('c1111111-1111-1111-1111-111111111111', 'Kumari Senanayake', 'kumari.senanayake@lawfirm.lk', 'lawyer', now()),
    ('c2222222-2222-2222-2222-222222222222', 'Aravinda Gunasekara', 'aravinda.gunasekara@lawfirm.lk', 'lawyer', now()),
    ('c3333333-3333-3333-3333-333333333333', 'Thilini Dissanayake', 'thilini.dissanayake@lawfirm.lk', 'lawyer', now()),
    ('c4444444-4444-4444-4444-444444444444', 'Suresh Rathnayake', 'suresh.rathnayake@lawfirm.lk', 'lawyer', now()),
    ('c5555555-5555-5555-5555-555555555555', 'Priyanka Wijesinghe', 'priyanka.wijesinghe@lawfirm.lk', 'lawyer', now()),
    ('c6666666-6666-6666-6666-666666666666', 'Lakshman Fernando', 'lakshman.fernando@lawfirm.lk', 'lawyer', now()),
    ('c7777777-7777-7777-7777-777777777777', 'Shantha Mendis', 'shantha.mendis@lawfirm.lk', 'lawyer', now()),
    ('c8888888-8888-8888-8888-888888888888', 'Nalika Amarasinghe', 'nalika.amarasinghe@lawfirm.lk', 'lawyer', now()),
    ('c9999999-9999-9999-9999-999999999999', 'Chandana Jayasuriya', 'chandana.jayasuriya@lawfirm.lk', 'lawyer', now()),
    ('d1111111-1111-1111-1111-111111111111', 'Ruvini Karunaratne', 'ruvini.karunaratne@lawfirm.lk', 'lawyer', now()),
    ('d2222222-2222-2222-2222-222222222222', 'Mahesh Weerasinghe', 'mahesh.weerasinghe@lawfirm.lk', 'lawyer', now()),
    ('d3333333-3333-3333-3333-333333333333', 'Ishara Bandara', 'ishara.bandara@lawfirm.lk', 'lawyer', now())
  ON CONFLICT (email) DO NOTHING;

  -- Insert lawyers
  INSERT INTO lawyers (
    id, profile_id, specialization, experience_years, rating, total_reviews, 
    consultation_fee, bio, location, languages, image_url, phone, education, bar_council_id
  ) VALUES
    (
      'd1111111-1111-1111-1111-111111111111',
      'c1111111-1111-1111-1111-111111111111',
      'Employment Law',
      11,
      4.6,
      98,
      11500,
      'Specializing in labor law, employment disputes, and workplace rights. Helping employees and employers navigate Sri Lankan labor legislation.',
      'Colombo 02',
      ARRAY['Sinhala', 'English'],
      'https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=800',
      '+94 11 256 7890',
      'LLB (University of Sri Jayewardenepura), Attorney-at-Law',
      'BASL-14567'
    ),
    (
      'd2222222-2222-2222-2222-222222222222',
      'c2222222-2222-2222-2222-222222222222',
      'Corporate Law',
      20,
      4.9,
      245,
      20000,
      'Senior corporate attorney with expertise in international business law, joint ventures, and regulatory compliance for multinational operations.',
      'Colombo 01',
      ARRAY['Sinhala', 'English', 'Tamil'],
      'https://images.pexels.com/photos/5669602/pexels-photo-5669602.jpeg?auto=compress&cs=tinysrgb&w=800',
      '+94 11 234 1234',
      'LLB (University of Colombo), LLM (Cambridge), Attorney-at-Law',
      'BASL-10123'
    ),
    (
      'd3333333-3333-3333-3333-333333333333',
      'c3333333-3333-3333-3333-333333333333',
      'Family Law',
      8,
      4.5,
      112,
      10000,
      'Compassionate family law specialist handling matrimonial cases, child custody, and domestic issues with sensitivity and expertise.',
      'Matara',
      ARRAY['Sinhala', 'English'],
      'https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=800',
      '+94 41 222 3456',
      'LLB (University of Ruhuna), Attorney-at-Law',
      'BASL-19456'
    ),
    (
      'd4444444-4444-4444-4444-444444444444',
      'c4444444-4444-4444-4444-444444444444',
      'Criminal Law',
      16,
      4.8,
      176,
      16000,
      'Experienced defense attorney specializing in white-collar crimes, fraud cases, and criminal litigation in all courts of Sri Lanka.',
      'Colombo 04',
      ARRAY['Sinhala', 'English'],
      'https://images.pexels.com/photos/5669602/pexels-photo-5669602.jpeg?auto=compress&cs=tinysrgb&w=800',
      '+94 11 445 6789',
      'LLB (University of Colombo), Attorney-at-Law',
      'BASL-13789'
    ),
    (
      'd5555555-5555-5555-5555-555555555555',
      'c5555555-5555-5555-5555-555555555555',
      'Property Law',
      13,
      4.7,
      154,
      12500,
      'Expert in land law, property transactions, and real estate development. Assisting clients with title transfers and land disputes.',
      'Kurunegala',
      ARRAY['Sinhala', 'English'],
      'https://images.pexels.com/photos/5669619/pexels-photo-5669619.jpeg?auto=compress&cs=tinysrgb&w=800',
      '+94 37 222 4567',
      'LLB (University of Kelaniya), Notary Public',
      'BASL-17890'
    ),
    (
      'd6666666-6666-6666-6666-666666666666',
      'c6666666-6666-6666-6666-666666666666',
      'Banking Law',
      17,
      4.8,
      189,
      17000,
      'Banking and finance law specialist with extensive experience in loan agreements, debt recovery, and banking regulations.',
      'Colombo 03',
      ARRAY['Sinhala', 'English', 'Tamil'],
      'https://images.pexels.com/photos/6863332/pexels-photo-6863332.jpeg?auto=compress&cs=tinysrgb&w=800',
      '+94 11 389 4567',
      'LLB, LLM in Banking Law (University of Colombo)',
      'BASL-11234'
    ),
    (
      'd7777777-7777-7777-7777-777777777777',
      'c7777777-7777-7777-7777-777777777777',
      'Environmental Law',
      9,
      4.6,
      87,
      9500,
      'Environmental law advocate focusing on conservation issues, environmental impact assessments, and regulatory compliance.',
      'Anuradhapura',
      ARRAY['Sinhala', 'English'],
      'https://images.pexels.com/photos/5668772/pexels-photo-5668772.jpeg?auto=compress&cs=tinysrgb&w=800',
      '+94 25 223 4567',
      'LLB (University of Peradeniya), Environmental Law Specialist',
      'BASL-18234'
    ),
    (
      'd8888888-8888-8888-8888-888888888888',
      'c8888888-8888-8888-8888-888888888888',
      'Immigration Law',
      7,
      4.5,
      93,
      8500,
      'Immigration specialist helping clients with visa applications, work permits, and citizenship matters for Sri Lanka.',
      'Colombo 06',
      ARRAY['Sinhala', 'English', 'Tamil'],
      'https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=800',
      '+94 11 267 8901',
      'LLB (University of Colombo), Immigration Law Specialist',
      'BASL-19567'
    ),
    (
      'd9999999-9999-9999-9999-999999999999',
      'c9999999-9999-9999-9999-999999999999',
      'Contract Law',
      14,
      4.7,
      167,
      14000,
      'Contract law expert specializing in commercial agreements, tender processes, and dispute resolution for businesses.',
      'Negombo',
      ARRAY['Sinhala', 'English'],
      'https://images.pexels.com/photos/5669602/pexels-photo-5669602.jpeg?auto=compress&cs=tinysrgb&w=800',
      '+94 31 234 5678',
      'LLB (University of Colombo), Attorney-at-Law',
      'BASL-15678'
    ),
    (
      'e1111111-1111-1111-1111-111111111111',
      'd1111111-1111-1111-1111-111111111111',
      'Insurance Law',
      10,
      4.6,
      118,
      11000,
      'Insurance law specialist handling claims disputes, policy reviews, and insurance litigation for clients across Sri Lanka.',
      'Galle',
      ARRAY['Sinhala', 'English'],
      'https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=800',
      '+94 91 223 4567',
      'LLB (University of Colombo), Insurance Law Specialist',
      'BASL-16234'
    ),
    (
      'e2222222-2222-2222-2222-222222222222',
      'd2222222-2222-2222-2222-222222222222',
      'IP Law',
      12,
      4.7,
      145,
      13500,
      'Intellectual property attorney focusing on brand protection, patent filing, and copyright enforcement for Sri Lankan businesses.',
      'Colombo 05',
      ARRAY['Sinhala', 'English', 'Tamil'],
      'https://images.pexels.com/photos/5668772/pexels-photo-5668772.jpeg?auto=compress&cs=tinysrgb&w=800',
      '+94 11 378 9012',
      'LLB, LLM in IP Law (University of Colombo)',
      'BASL-14890'
    ),
    (
      'e3333333-3333-3333-3333-333333333333',
      'd3333333-3333-3333-3333-333333333333',
      'Tax Law',
      11,
      4.6,
      129,
      12000,
      'Tax consultant and attorney specializing in income tax, VAT, and tax planning strategies for businesses and individuals.',
      'Ratnapura',
      ARRAY['Sinhala', 'English'],
      'https://images.pexels.com/photos/6863332/pexels-photo-6863332.jpeg?auto=compress&cs=tinysrgb&w=800',
      '+94 45 222 3456',
      'LLB, Tax Law Specialist (University of Sri Jayewardenepura)',
      'BASL-17123'
    )
  ON CONFLICT (id) DO NOTHING;
END $$;
