// Service for interacting with Supabase audio_sessions and audit

import { createClient } from '@supabase/supabase-js';
import { AudioSession } from '../types/database';

const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseKey = process.env.SUPABASE_KEY || '';
export const supabase = createClient(supabaseUrl, supabaseKey);

export async function logAudioSession(session: Partial<AudioSession>) {
  const { data, error } = await supabase
    .from('audio_sessions')
    .insert([session]);
  if (error) throw error;
  return data;
}

export async function getUserSessions(user_id: string) {
  const { data, error } = await supabase
    .from('audio_sessions')
    .select('*')
    .eq('user_id', user_id)
    .order('timestamp', { ascending: false });
  if (error) throw error;
  return data;
}