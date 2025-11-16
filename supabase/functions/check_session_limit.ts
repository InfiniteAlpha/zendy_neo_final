// Supabase edge function for gating session creation (pseudo-typescript for serverless function)

const { user, tier } = event.body;
const sessions = await db
  .from('audio_sessions')
  .select('*')
  .eq('user_id', user)
  .eq('tier', 'free')
  .gte('timestamp', new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString());

if (sessions.length >= 5 && tier === 'free') {
  return {
    status: 403,
    body: { error: 'Free tier limit reached. Upgrade to premium for unlimited sessions.' }
  };
}
return { status: 200, body: { allowed: true, remaining: Math.max(0, 5-sessions.length) } };