// Habit Service for Supabase backend integration
// Handles CRUD, streak calculation, real-time sync

import { supabase } from '../lib/supabase';
import { Habit, HabitCompletion } from '../types/habit';

/**
* Fetch up to 3 daily habits for a user
* @param userId string
* @returns Promise<Habit[]>
*/
import { retryWithBackoff, mapError } from '../utils/errorHandler';

export async function fetchUserHabits(userId: string): Promise<Habit[]> {
try {
return await retryWithBackoff(async () => {
const { data, error } = await supabase
.from('habits')
.select('*')
.eq('user_id', userId)
.eq('frequency', 'daily')
.order('created_at', { ascending: true })
.limit(3);

if (error) throw error;
return data as Habit[];
});
} catch (err) {
const appError = mapError(err);
console.error('Error fetching user habits:', appError.message);
throw appError;
}
}

/**
* Create a new habit for a user
* @param userId string
* @param habitData Partial<Habit>
* @returns Promise<Habit>
*/
export async function createHabit(userId: string, habitData: Partial<Habit>): Promise<Habit> {
try {
return await retryWithBackoff(async () => {
const { data, error } = await supabase
.from('habits')
.insert([{ ...habitData, user_id: userId }])
.single();

if (error) throw error;
return data as Habit;
});
} catch (err) {
const appError = mapError(err);
console.error('Error creating habit:', appError.message);
throw appError;
}
}

/**
* Mark a habit completion
* @param habitId string
* @param completionData Partial<HabitCompletion>
* @returns Promise<HabitCompletion>
*/
export async function updateHabitCompletion(habitId: string, completionData: Partial<HabitCompletion>): Promise<HabitCompletion> {
try {
return await retryWithBackoff(async () => {
const { data, error } = await supabase
.from('habit_completions')
.insert([{ ...completionData, habit_id: habitId }])
.single();

if (error) throw error;
return data as HabitCompletion;
});
} catch (err) {
const appError = mapError(err);
console.error('Error updating habit completion:', appError.message);
throw appError;
}
}

/**
* Calculate current streak for a given habit
* @param habitId string
* @returns Promise<number> (streak count)
*/
export async function calculateStreak(habitId: string): Promise<number> {
try {
return await retryWithBackoff(async () => {
// Fetch completions, group by day
const { data, error } = await supabase
.from('habit_completions')
.select('completed_at')
.eq('habit_id', habitId)
.order('completed_at', { ascending: false });

if (error) throw error;

if (!data || data.length === 0) return 0;

// Calculate streak based on consecutive days
let streak = 0;
let currDate = new Date();
for (let i = 0; i < data.length; i++) {
const completionDate = new Date(data[i].completed_at);
if (
completionDate.toDateString() === currDate.toDateString() ||
completionDate.toDateString() === new Date(currDate.setDate(currDate.getDate() - streak)).toDateString()
) {
streak++;
} else {
break;
}
}
return streak;
});
} catch (err) {
const appError = mapError(err);
console.error('Error calculating streak:', appError.message);
throw appError;
}
}

/**
* Fetch today's completions for a user
* @param userId string
* @returns Promise<HabitCompletion[]>
*/
export async function fetchTodayCompletions(userId: string): Promise<HabitCompletion[]> {
try {
return await retryWithBackoff(async () => {
const today = new Date().toISOString().split('T')[0]; // 'YYYY-MM-DD'
const { data, error } = await supabase
.from('habit_completions')
.select('*')
.eq('user_id', userId)
.gte('completed_at', today + 'T00:00:00.000Z')
.lte('completed_at', today + 'T23:59:59.999Z');

if (error) throw error;
return data as HabitCompletion[];
});
} catch (err) {
const appError = mapError(err);
console.error('Error fetching today completions:', appError.message);
throw appError;
}
}

/**
* Subscribe to real-time updates on user's habits
* @param userId string
* @param callback (payload: Habit[]) => void
* @returns Supabase subscription object
*/
export function subscribeToHabits(userId: string, callback: (habits: Habit[]) => void) {
const subscription = supabase
.from(`habits:user_id=eq.${userId}`)
.on('*', (payload) => {
fetchUserHabits(userId).then(callback);
})
.subscribe();

return subscription;
}