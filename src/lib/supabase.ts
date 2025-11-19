import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  user_type: 'user' | 'lawyer';
  created_at: string;
  updated_at: string;
}

export interface Lawyer {
  id: string;
  profile_id: string;
  specialization: string;
  experience_years: number;
  bio: string;
  rating: number;
  total_reviews: number;
  phone: string;
  location: string;
  consultation_fee: number;
  image_url: string;
  languages: string[];
  education: string;
  bar_council_id: string;
  created_at: string;
  updated_at: string;
  profiles?: Profile;
}
