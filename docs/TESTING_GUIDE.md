# Habit Backend Integration Testing Guide

## Purpose
This guide documents validation scenarios for the habit tracking backend integrating Supabase, Apple HealthKit, and Expo Notifications.

---

## Test Scenarios

### 1. Supabase CRUD & Real-time
- Create habit (via app UI/API)
- Fetch user's daily habits (max 3)
- Mark habit as completed; check habit_completions entry
- Calculate streak with sequenced completions
- Real-time sync: update habit from Supabase dashboard, verify app receives unique update

### 2. Apple HealthKit Integration
- Request HealthKit permissions (steps + hydration)
    - Grant: user sees auto-logged habit completions
    - Deny: app shows actionable message, fallback disables autofill
- Manually add test steps/hydration in Health app/simulator
- App syncs and logs matching completions in Supabase
- Permission denial/failure triggers correct UI/explainer

### 3. Expo Notifications System
- Request notification permissions (trigger iOS dialog)
- Schedule reminder for custom time (test: 5sec ahead)
- Notification triggers at correct time; tap navigates to dashboard/habit
- Daily rescheduling logic works for all enabled reminders
- Permission denial/failure handled with visible message

### 4. Error Handling & Fallbacks
- Simulate network failure (airplane mode): app shows cached habits or user-friendly error
- Supabase error (simulate via wrong habit ID): handled gracefully, message surfaced
- HealthKit permission denied: prompt to enable in Settings, fallback logic disables auto-logging
- Notifications scheduling fails: show error message to user, prevent crash
- Exponential backoff confirms retries on transient failures
- Offline mode: AsyncStorage fallback for last known habits

### 5. End-to-End Flow
- User signs in, dashboard loads correct habits in real-time
- Checkoff triggers completion and updated streak instantly
- HealthKit sync auto-fills 'Steps today' and hydration logs if corresponding habits exist
- Reminders scheduled and fired, notification navigates correctly
- All errors and permissions handled with actionable explanations

---

## Manual Validation Steps
- Run app in Expo iOS simulator (or device) with valid Supabase keys
- Confirm no TypeScript or console errors appear
- Check Supabase dashboard for correct data associations and timestamps
- Test across multiple devices for consistency
- Document any bugs and fixes attempted

---

## Edge Case Handling
- Network unavailable: verify offline fallback, error message clarity
- HealthKit unavailable/denied: app disables auto-log, instructs user to enable permissions
- iOS simulator restrictions explained where relevant

---