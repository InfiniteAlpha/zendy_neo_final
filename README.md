# Zendy Wellness App Foundation Layer Documentation

## Architecture Overview
- **UI/Components:** `/src/screens/DashboardScreen.tsx`, `/src/components/HabitCard.tsx`, `/src/components/StreakCalendar.tsx`
- **Services:** `/services/auth.service.ts`, `/services/habit.service.ts`, `/services/notifications.service.ts`, `/services/healthkit.service.ts`
- **Database & Backend:** Supabase; migrations in `/supabase/migrations/`
- **Utils:** ErrorHandler `/utils/errorHandler.ts`, QA Seeder `/utils/seedTestData.ts`

## Dashboard Component Structure
- **DashboardScreen.tsx:** Fetches, displays, and manages user habits, real-time subscriptions, and streak calculations.
- **HabitCard.tsx:** Per-habit UI with one-tap checkoff, streak counter, and integrated streak calendar visual.
- **StreakCalendar.tsx:** Dots/boxes for last 30 days, filled for completed, empty for missed.

## Authentication Flow
- **Auth Service:** `/services/auth.service.ts` 
  - Supports email/password signup/login/logout and Google OAuth.
  - Secure token storage via Expo SecureStore.
  - Session management via Supabase's `getSession`, `onAuthStateChange`.

## Database Schema
- All tables, fields, constraints covered in `/supabase/migrations/003_create_habits_tables.sql` and `/supabase/migrations/004_complete_feature_schema.sql`.
- RLS enabled for user isolation.
- Tables include: habits, meditations, binaural_sessions, user_progress, gamification, social_circles, stripe_subscriptions, vibe_checks, habit_reminders.

## Notifications
- **notifications.service.ts:** Expo local notifications; per-habit reminders, permissions, and navigation integration.

## Apple HealthKit Integration
- **healthkit.service.ts:** Permissions, data fetch for steps/water, auto-log logic, Suppabase sync.

## Setup Guide
1. Clone repo, run `yarn install` or `npm install`
2. Configure `.env` with Supabase credentials
3. Apply migrations in `/supabase/migrations/`
4. Run `expo start` in project root
5. (QA) Seed test data by calling `seedTestData(userId)` from `/utils/seedTestData.ts`
6. Verify features in Expo/iOS simulator

## Testing Guide
- Use `/utils/seedTestData.ts` to seed QA/test users, habits, meditations, binaural tracks, etc.
- Validate habit checkoff, streak calendar, notification triggers, HealthKit permissions, and error recovery.

## Deployment Notes
- For iOS App Store: Use Capacitor export, ensure Apple HealthKit entitlements in `/ios` are set.

## Diagrams
- See `/docs/ER_DIAGRAM.txt` for schema relationships.