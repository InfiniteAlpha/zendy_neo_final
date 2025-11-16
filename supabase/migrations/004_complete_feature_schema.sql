-- Add meditations, binaural_sessions, user_progress, gamification, social_circles, stripe_subscriptions, vibe_checks, habit_reminders

CREATE TABLE IF NOT EXISTS meditations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  category text,
  audio_url text,
  created_at timestamp with time zone DEFAULT now()
);

CREATE TABLE IF NOT EXISTS binaural_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text,
  description text,
  hz_min float,
  hz_max float,
  category text,
  audio_url text,
  created_at timestamp with time zone DEFAULT now()
);

CREATE TABLE IF NOT EXISTS user_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  habit_id uuid REFERENCES habits(id),
  date date,
  completed boolean DEFAULT false,
  streak_count integer DEFAULT 0,
  created_at timestamp with time zone DEFAULT now()
);

CREATE TABLE IF NOT EXISTS gamification (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  xp integer DEFAULT 0,
  coins integer DEFAULT 0,
  badges jsonb DEFAULT '[]',
  quests jsonb DEFAULT '[]',
  created_at timestamp with time zone DEFAULT now()
);

CREATE TABLE IF NOT EXISTS social_circles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text,
  members jsonb DEFAULT '[]',
  created_at timestamp with time zone DEFAULT now()
);

CREATE TABLE IF NOT EXISTS stripe_subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  stripe_id text,
  status text,
  start_date timestamp with time zone,
  end_date timestamp with time zone,
  created_at timestamp with time zone DEFAULT now()
);

CREATE TABLE IF NOT EXISTS vibe_checks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  energy int,
  stress int,
  mood text,
  emoji text,
  checked_at timestamp with time zone DEFAULT now()
);

CREATE TABLE IF NOT EXISTS habit_reminders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  habit_id uuid REFERENCES habits(id),
  reminder_time text NOT NULL,
  notification_type text,
  enabled boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now()
);

-- RLS Policies (example skeleton, further granular policies needed per table/user_id)
ALTER TABLE meditations ENABLE ROW LEVEL SECURITY;
ALTER TABLE binaural_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE gamification ENABLE ROW LEVEL SECURITY;
ALTER TABLE social_circles ENABLE ROW LEVEL SECURITY;
ALTER TABLE stripe_subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE vibe_checks ENABLE ROW LEVEL SECURITY;
ALTER TABLE habit_reminders ENABLE ROW LEVEL SECURITY;