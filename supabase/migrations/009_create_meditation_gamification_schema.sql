-- MEDITATION/GAMIFICATION TABLES WITH RLS & AUTH LINKAGE

-- Users come from auth.users

-- 1. meditation_sessions
CREATE TABLE IF NOT EXISTS meditation_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users (id),
    session_id TEXT NOT NULL,
    completed_at timestamptz NOT NULL,
    duration_listened INTEGER,
    streak_count INTEGER DEFAULT 0,
    mood TEXT,
    rating TEXT,
    notes TEXT,
    created_at timestamptz DEFAULT NOW()
);

-- 2. user_gamification
CREATE TABLE IF NOT EXISTS user_gamification (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users (id),
    total_xp INTEGER DEFAULT 0,
    total_coins INTEGER DEFAULT 0,
    level INTEGER DEFAULT 1,
    badges TEXT[],
    created_at timestamptz DEFAULT NOW()
);

-- 3. mood_journals
CREATE TABLE IF NOT EXISTS mood_journals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id),
    energy INTEGER NOT NULL,
    stress INTEGER NOT NULL,
    mood TEXT NOT NULL,
    journal_time timestamptz DEFAULT NOW()
);

-- 4. user_quests
CREATE TABLE IF NOT EXISTS user_quests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id),
    quest_id TEXT NOT NULL,
    progress_count INTEGER DEFAULT 0,
    difficulty TEXT,
    target_count INTEGER,
    completed_at timestamptz,
    created_at timestamptz DEFAULT NOW()
);

-- 5. badges
CREATE TABLE IF NOT EXISTS badges (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    badge_id TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    criteria JSONB,
    icon_url TEXT
);

-- RLS policies
ALTER TABLE meditation_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_gamification ENABLE ROW LEVEL SECURITY;
ALTER TABLE mood_journals ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_quests ENABLE ROW LEVEL SECURITY;
ALTER TABLE badges ENABLE ROW LEVEL SECURITY;

-- policy: allow user CRUD only on own rows
CREATE POLICY "Users can manage their meditation_sessions" ON meditation_sessions FOR ALL
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their gamification state" ON user_gamification FOR ALL
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their mood_journals" ON mood_journals FOR ALL
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their user_quests" ON user_quests FOR ALL
  USING (auth.uid() = user_id);

-- Badges table: read only (no personal data)
CREATE POLICY "Public can read badges" ON badges FOR SELECT USING (true);

-- End of migration.