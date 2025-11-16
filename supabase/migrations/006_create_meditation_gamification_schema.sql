-- Meditation & Gamification Schema Migration for Zendy Wellness App MVP

-- Enums
CREATE TYPE meditation_category AS ENUM ('sleep_story', 'breathing_course', 'anxiety_sos', 'body_scan', 'hybrid_binaural');
CREATE TYPE badge_type AS ENUM ('streak', 'completion', 'xp', 'quest');

-- Meditation Sessions
CREATE TABLE IF NOT EXISTS meditation_sessions (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
    title text NOT NULL,
    description text,
    duration integer NOT NULL,
    category meditation_category NOT NULL,
    type meditation_category NOT NULL,
    binaural_category binaural_category,
    is_offline_downloadable boolean DEFAULT true,
    created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_meditation_sessions_user_id ON meditation_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_meditation_sessions_category ON meditation_sessions(category);

-- Meditation Progress
CREATE TABLE IF NOT EXISTS user_meditation_progress (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
    meditation_session_id uuid REFERENCES meditation_sessions(id) ON DELETE CASCADE,
    completed_at timestamptz DEFAULT now(),
    duration_listened integer NOT NULL,
    streak_count integer DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_user_meditation_progress_user_id ON user_meditation_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_user_meditation_progress_session_id ON user_meditation_progress(meditation_session_id);

-- User XP/Coins
CREATE TABLE IF NOT EXISTS user_xp_coins (
    user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    total_xp integer DEFAULT 0,
    total_coins integer DEFAULT 0,
    xp_history jsonb DEFAULT '[]'
);

-- User Badges
CREATE TABLE IF NOT EXISTS user_badges (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
    badge_id text NOT NULL,
    badge_type badge_type NOT NULL,
    unlocked_at timestamptz DEFAULT now(),
    badge_metadata jsonb
);

CREATE INDEX IF NOT EXISTS idx_user_badges_user_id ON user_badges(user_id);

-- User Quests
CREATE TABLE IF NOT EXISTS user_quest_progress (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
    quest_id text NOT NULL,
    progress_count integer DEFAULT 0,
    completed_at timestamptz
);

CREATE INDEX IF NOT EXISTS idx_user_quest_progress_user_id ON user_quest_progress(user_id);

-- Vibe Check History
CREATE TABLE IF NOT EXISTS vibe_check_history (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
    timestamp timestamptz DEFAULT now(),
    energy_level integer CHECK (energy_level BETWEEN 1 AND 10),
    stress_level integer CHECK (stress_level BETWEEN 1 AND 10),
    mood_emoji text,
    recommended_session_id uuid REFERENCES meditation_sessions(id)
);

CREATE INDEX IF NOT EXISTS idx_vibe_check_history_user_id ON vibe_check_history(user_id);
CREATE INDEX IF NOT EXISTS idx_vibe_check_history_timestamp ON vibe_check_history(timestamp);

-- RLS Policies: per-user access for all new tables
ALTER TABLE meditation_sessions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own meditation sessions" ON meditation_sessions USING (user_id = auth.uid());
ALTER TABLE user_meditation_progress ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own meditation progress" ON user_meditation_progress USING (user_id = auth.uid());
ALTER TABLE user_xp_coins ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own xp/coins" ON user_xp_coins USING (user_id = auth.uid());
ALTER TABLE user_badges ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own badges" ON user_badges USING (user_id = auth.uid());
ALTER TABLE user_quest_progress ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own quest progress" ON user_quest_progress USING (user_id = auth.uid());
ALTER TABLE vibe_check_history ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own vibe checks" ON vibe_check_history USING (user_id = auth.uid());

-- Performance: Ensure all critical fields are indexed
-- Migration complete