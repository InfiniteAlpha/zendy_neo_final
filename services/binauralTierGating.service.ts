// Service for tier and quota enforcement using Supabase

import { supabase } from './binauralSession.service';

export async function getWeeklySessionCount(user_id: string, tier: string): Promise<number> {
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
  const { count, error } = await supabase
    .from('audio_sessions')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', user_id)
    .eq('tier', tier)
    .gte('timestamp', sevenDaysAgo);
  if (error) throw error;
  return count || 0;
}

export async function canPlayFreeTierSession(user_id: string): Promise<{ allowed: boolean, remaining: number }> {
  const count = await getWeeklySessionCount(user_id, 'free');
  return {
    allowed: count < 5,
    remaining: Math.max(0, 5 - count)
  };
}