// Types for Supabase audio sessions and metadata

export type BinauralCategory = 'focus' | 'sleep' | 'healing' | 'meditation' | 'custom';

export interface AudioSession {
  id: string;
  user_id: string;
  category: BinauralCategory;
  duration: number;
  intensity: number;
  tier: 'free' | 'premium';
  timestamp: string;
  completed: boolean;
  session_notes?: string;
  updated_at: string;
}

export interface SessionMetadata {
  id: number;
  category: BinauralCategory;
  name: string;
  description: string;
  hz_min: number;
  hz_max: number;
  effects?: string;
  color?: string;
  icon?: string;
}

export interface AudioSessionAudit {
  id: number;
  session_id: string;
  user_id: string;
  action: string;
  timestamp: string;
  details: any;
}