// Supabase Edge Function: recommend_sessions
import { serve } from 'std/server';
const CATEGORIES = {
  focus: 'Focus',
  sleep: 'Sleep',
  healing: 'Healing',
  meditation: 'Meditation',
  custom: 'Custom'
};

// Mock meditation_sessions data (would query DB in production)
const MOCK_SESSIONS = [
  { id: '1', title: 'Focus Beta', category: 'focus', binauralHz: '20', duration: 1200, audio_url: 'mock.mp3' },
  { id: '2', title: 'Healing Alpha', category: 'healing', binauralHz: '10', duration: 900, audio_url: 'mock2.mp3' },
  { id: '3', title: 'Sleep Delta', category: 'sleep', binauralHz: '2', duration: 1500, audio_url: 'mock3.mp3' },
  { id: '4', title: 'Meditation Theta', category: 'meditation', binauralHz: '6', duration: 1800, audio_url: 'mock4.mp3' },
  { id: '5', title: 'Custom Mix', category: 'custom', binauralHz: '12', duration: 1100, audio_url: 'mock5.mp3' }
];

function chooseCategory({ energy, stress, mood }: { energy: number, stress: number, mood: string }) {
  if (energy > 7 && stress > 5) return CATEGORIES.focus;
  if (energy < 4 && stress < 4) return CATEGORIES.sleep;
  if (stress > 7) return Math.random() > 0.5 ? CATEGORIES.healing : CATEGORIES.meditation;
  if (mood === "tired" || mood === "sad") return CATEGORIES.sleep;
  if (mood === "energized" || mood === "happy") return CATEGORIES.focus;
  if (mood === "anxious") return CATEGORIES.healing;
  return CATEGORIES.meditation;
}

serve(async req => {
  try {
    if (req.method !== 'POST') return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405 });

    const body = await req.json();
    const { energy, stress, mood } = body;
    if (
      typeof energy !== 'number' || energy < 1 || energy > 10 ||
      typeof stress !== 'number' || stress < 1 || stress > 10 ||
      typeof mood !== 'string'
    ) {
      return new Response(JSON.stringify({ error: 'Invalid input schema' }), { status: 400 });
    }

    const category = chooseCategory({ energy, stress, mood });
    // In prod, would query meditation_sessions WHERE category=category LIMIT 3
    const sessions = MOCK_SESSIONS
      .filter(x => x.category === category.toLowerCase())
      .slice(0, 3);
    return new Response(JSON.stringify({ recommended_category: category, sessions }), { status: 200, headers: { 'Content-Type': 'application/json' } });

  } catch (err) {
    return new Response(JSON.stringify({ error: err.message || 'Server error' }), { status: 500 });
  }
});