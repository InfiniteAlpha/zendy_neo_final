-- Migration: Create tables for habit tracking system

-- habits table
CREATE TABLE IF NOT EXISTS habits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text,
  target_value numeric,
  unit text,
  category text,
  frequency text,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- habit_completions table
CREATE TABLE IF NOT EXISTS habit_completions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  habit_id uuid NOT NULL REFERENCES habits(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  completed_at timestamp with time zone DEFAULT now(),
  streak_count integer DEFAULT 1,
  notes text
);

-- habit_reminders table
CREATE TABLE IF NOT EXISTS habit_reminders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  habit_id uuid NOT NULL REFERENCES habits(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  reminder_time time NOT NULL,
  enabled boolean DEFAULT true,
  notification_type text,
  created_at timestamp with time zone DEFAULT now()
);

-- RLS for habits table
ALTER TABLE habits ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage their own habits"
  ON habits
  FOR ALL
  USING (user_id = auth.uid());

-- RLS for habit_completions table
ALTER TABLE habit_completions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage their own habit completions"
  ON habit_completions
  FOR ALL
  USING (user_id = auth.uid());

-- RLS for habit_reminders table
ALTER TABLE habit_reminders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage their own habit reminders"
  ON habit_reminders
  FOR ALL
  USING (user_id = auth.uid());

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_habits_user_id ON habits(user_id);
CREATE INDEX IF NOT EXISTS idx_habit_completions_habit_id ON habit_completions(habit_id);
CREATE INDEX IF NOT EXISTS idx_habit_completions_user_id ON habit_completions(user_id);
CREATE INDEX IF NOT EXISTS idx_habit_reminders_habit_id ON habit_reminders(habit_id);
CREATE INDEX IF NOT EXISTS idx_habit_reminders_user_id ON habit_reminders(user_id);