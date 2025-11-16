-- Migration for binaural audio session tracking and gating

-- Categories Enum
CREATE TYPE binaural_category AS ENUM ('focus', 'sleep', 'healing', 'meditation', 'custom');

-- Audio Sessions Table
CREATE TABLE IF NOT EXISTS audio_sessions (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid REFERENCES auth.users(id) NOT NULL,
    category binaural_category NOT NULL,
    duration integer NOT NULL,
    intensity integer NOT NULL CHECK (intensity BETWEEN 0 AND 100),
    tier text CHECK (tier IN ('free', 'premium')),
    timestamp timestamptz DEFAULT now(),
    completed boolean DEFAULT false,
    session_notes text,
    updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_audio_sessions_user_id ON audio_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_audio_sessions_timestamp ON audio_sessions(timestamp);

-- RLS Policy: Only user may access own sessions
ALTER TABLE audio_sessions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own sessions"
  ON audio_sessions
  USING (user_id = auth.uid());

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
   NEW.updated_at = now();
   RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_audio_sessions_updated_at BEFORE UPDATE ON audio_sessions
FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

-- Metadata Table
CREATE TABLE IF NOT EXISTS binaural_sessions_metadata (
    id serial PRIMARY KEY,
    category binaural_category NOT NULL,
    name text NOT NULL,
    description text NOT NULL,
    hz_min float NOT NULL,
    hz_max float NOT NULL,
    effects text,
    color text,
    icon text
);

-- Audit Logging Table
CREATE TABLE IF NOT EXISTS audio_sessions_audit (
    id serial PRIMARY KEY,
    session_id uuid,
    user_id uuid,
    action text,
    timestamp timestamptz DEFAULT now(),
    details jsonb
);

-- Insert audit on session changes
CREATE OR REPLACE FUNCTION log_audio_session_changes()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO audio_sessions_audit (session_id, user_id, action, details)
    VALUES (NEW.id, NEW.user_id, TG_OP, to_jsonb(NEW));
    RETURN NEW;
END;
$$ LANGUAGE 'plpgsql';

CREATE TRIGGER audit_session_changes AFTER INSERT OR UPDATE OR DELETE ON audio_sessions
FOR EACH ROW EXECUTE PROCEDURE log_audio_session_changes();