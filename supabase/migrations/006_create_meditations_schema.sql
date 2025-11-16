-- Migration: Create meditation_sessions, user_meditation_progress, and gamification_xp tables

create table if not exists meditation_sessions (
    id           uuid primary key default gen_random_uuid(),
    category     text not null,             -- e.g. sleep, focus, healing, meditation, custom
    hz_range     text not null,             -- e.g. "0.5-4", "14-30"
    duration     int not null,              -- seconds
    description  text not null,
    audio_url    text not null,
    offline_file_path text,                 -- location on device for offline use
    title        text not null,
    created_at   timestamptz not null default now()
);

create table if not exists user_meditation_progress (
    user_id          uuid references auth.users (id),
    session_id       uuid references meditation_sessions (id),
    completion_date  timestamptz not null default now(),
    duration_listened int not null default 0,
    mood_pre         text,
    mood_post        text,
    primary key (user_id, session_id, completion_date)
);

create table if not exists gamification_xp (
    user_id      uuid references auth.users (id),
    activity_type text not null,            -- habit, meditation, quest
    xp_earned    int not null,
    timestamp    timestamptz not null default now(),
    primary key (user_id, timestamp, activity_type)
);