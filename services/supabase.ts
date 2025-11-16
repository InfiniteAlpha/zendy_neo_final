# Supabase client setup for Zendy Wellness App
import { createClient } from '@supabase/supabase-js';

// Public project URL, no secret key for local/dev usage
const supabaseUrl = 'https://cffzgqlcqihvuihkgpcr.supabase.co';
const supabaseAnonKey = '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);