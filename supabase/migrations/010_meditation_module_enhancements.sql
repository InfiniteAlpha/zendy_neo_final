# Migration: Add missing meditation tables and fields for Zendy meditation library module

-- 1. Add columns to meditation_sessions
ALTER TABLE meditation_sessions
ADD COLUMN IF NOT EXISTS type TEXT,  -- e.g., sleep_story, guided_course, sos, binaural
ADD COLUMN IF NOT EXISTS binaural_hz TEXT, -- Hz value (for mobile display/use)
ADD COLUMN IF NOT EXISTS offline_available BOOLEAN DEFAULT FALSE;

-- 2. Extend mood_journals table, rename to mood_logs (OR create new with links)
CREATE TABLE IF NOT EXISTS mood_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id),
    meditation_id UUID REFERENCES meditation_sessions(id),
    pre_mood TEXT,
    post_mood TEXT,
    energy_level INTEGER,
    stress_level INTEGER,
    notes TEXT,
    log_time timestamptz DEFAULT NOW()
);

-- 3. Create favorites table for quick access
CREATE TABLE IF NOT EXISTS favorites (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id),
    meditation_id UUID REFERENCES meditation_sessions(id),
    added_at timestamptz DEFAULT NOW()
);

-- RLS Policies (for new tables)
ALTER TABLE mood_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage their mood_logs" ON mood_logs FOR ALL
USING (auth.uid() = user_id);

ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage their favorites" ON favorites FOR ALL
USING (auth.uid() = user_id);