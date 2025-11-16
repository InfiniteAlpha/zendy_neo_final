// Notifications Service for Expo Notifications in React Native Zendy app

import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { HabitReminder } from '../types/habit';
import { supabase } from '../lib/supabase';

/**
 * Request notification permissions from the user.
 * @returns Promise<boolean>
 */
export async function requestNotificationPermissions(): Promise<boolean> {
  try {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== 'granted') {
      throw new Error('Notification permissions not granted');
    }
    return true;
  } catch (error) {
    console.error('Error requesting notification permissions:', error);
    return false;
  }
}

/**
 * Schedule a habit reminder notification for a specific time.
 * @param habitId string
 * @param reminderTime string (HH:mm, 24hr)
 * @param message string
 * @returns Promise<void>
 */
export async function scheduleHabitReminder(habitId: string, reminderTime: string, message: string): Promise<void> {
  try {
    const [hour, minute] = reminderTime.split(':').map(Number);
    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Habit Reminder',
        body: message,
        data: { habitId },
      },
      trigger: {
        hour,
        minute,
        repeats: true,
      },
    });
  } catch (error) {
    console.error('Error scheduling habit reminder:', error);
    throw error;
  }
}

/**
 * Save or update reminder settings for a habit in Supabase.
 * @param userId string
 * @param habitId string
 * @param reminder HabitReminder
 * @returns Promise<void>
 */
export async function saveHabitReminder(userId: string, habitId: string, reminder: Partial<HabitReminder>): Promise<void> {
  try {
    // Upsert (insert or update)
    const { error } = await supabase
      .from('habit_reminders')
      .upsert([{ ...reminder, user_id: userId, habit_id: habitId }]);
    if (error) throw error;
  } catch (error) {
    console.error('Error saving habit reminder:', error);
    throw error;
  }
}

/**
 * Read all reminders for a user from Supabase.
 * @param userId string
 * @returns Promise<HabitReminder[]>
 */
export async function fetchUserReminders(userId: string): Promise<HabitReminder[]> {
  try {
    const { data, error } = await supabase
      .from('habit_reminders')
      .select('*')
      .eq('user_id', userId)
      .eq('enabled', true);

    if (error) throw error;
    return data as HabitReminder[];
  } catch (error) {
    console.error('Error fetching user reminders:', error);
    throw error;
  }
}

/**
 * Schedules all enabled daily reminders for a user (should be run on app load/background).
 * @param userId string
 * @returns Promise<void>
 */
export async function scheduleDailyReminders(userId: string): Promise<void> {
  try {
    const reminders = await fetchUserReminders(userId);
    await Promise.all(
      reminders.map(r =>
        scheduleHabitReminder(
          r.habit_id,
          r.reminder_time,
          `Time for your habit: ${r.notification_type || ''}`
        )
      )
    );
  } catch (error) {
    console.error('Error scheduling daily reminders:', error);
  }
}

/**
 * Handle notification responses (tap) to navigate to dashboard or specific habit.
 * @param navigation NavigationProp
 */
export function setNotificationResponseHandler(navigation: any) {
  Notifications.addNotificationResponseReceivedListener(response => {
    const habitId = response.notification.request.content.data.habitId;
    if (habitId) {
      // Navigate to the dashboard or habit detail (customize if needed)
      navigation.navigate('Dashboard', { focusHabit: habitId });
    } else {
      navigation.navigate('Dashboard');
    }
  });
}

// Expo notification configuration (call once on app startup)
export function configureNotificationHandler() {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}