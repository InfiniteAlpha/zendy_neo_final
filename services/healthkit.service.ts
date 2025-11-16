/**
 * HealthKit Integration Service for Zendy Habit Tracking
 * Uses expo-health for permissions and data queries.
 */

import * as Health from 'expo-health';
import { fetchUserHabits, updateHabitCompletion } from './habit.service';
import { Habit } from '../types/habit';

/**
 * Request permissions for HealthKit step and hydration data.
 * @returns Promise<boolean> - true if granted, false if not.
 */
export async function requestHealthKitPermissions(): Promise<boolean> {
  try {
    const { granted, error } = await Health.requestPermissionAsync([
      Health.PermissionSteps,
      Health.PermissionWater,
    ]);
    if (error) throw error;
    return !!granted;
  } catch (err) {
    console.error('Error requesting HealthKit permissions:', err);
    return false;
  }
}

/**
 * Fetch step count data for user from HealthKit.
 * @param startDate Date
 * @param endDate Date
 * @returns Promise<number> - Total steps in range
 */
export async function fetchStepsData(startDate: Date, endDate: Date): Promise<number> {
  try {
    const { value, error } = await Health.getDailyStepCountAsync({ startDate, endDate });
    if (error) throw error;
    return value || 0;
  } catch (err) {
    console.error('Error fetching steps data from HealthKit:', err);
    throw err;
  }
}

/**
 * Fetch hydration data (water intake) for user from HealthKit.
 * @param startDate Date
 * @param endDate Date
 * @returns Promise<number> - Total water intake in ml
 */
export async function fetchHydrationData(startDate: Date, endDate: Date): Promise<number> {
  try {
    const { value, error } = await Health.getWaterConsumedAsync({ startDate, endDate });
    if (error) throw error;
    return value || 0;
  } catch (err) {
    console.error('Error fetching hydration data from HealthKit:', err);
    throw err;
  }
}

/**
 * Runs daily: matches "Steps today" and "Hydrate" habits and auto-logs completion based on HealthKit
 * @param userId string
 * @returns Promise<void>
 */
export async function autoLogHabitsFromHealthKit(userId: string): Promise<void> {
  try {
    const granted = await requestHealthKitPermissions();
    if (!granted) {
      console.warn('HealthKit permissions not granted');
      return;
    }

    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    // Fetch matching habits
    const habits = await fetchUserHabits(userId);
    for (const habit of habits) {
      if (habit.unit?.toLowerCase().includes('step')) {
        // Log steps
        const stepCount = await fetchStepsData(today, tomorrow);
        await updateHabitCompletion(habit.id, { user_id: userId, value: stepCount, notes: 'Auto-logged via HealthKit' });
      }
      if (habit.unit?.toLowerCase().includes('ml') || habit.unit?.toLowerCase().includes('water')) {
        // Log hydration
        const waterIntake = await fetchHydrationData(today, tomorrow);
        await updateHabitCompletion(habit.id, { user_id: userId, value: waterIntake, notes: 'Auto-logged via HealthKit' });
      }
    }
  } catch (err) {
    console.error('Error auto-logging HealthKit habits:', err);
  }
}