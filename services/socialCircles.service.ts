/**
 * socialCircles.service.ts
 * Service to manage Zen Circles social features with Supabase backend.
 */

import { supabase } from '../lib/supabase';
// Define types for inputs and outputs (could be extended or imported from types folder)
interface Circle {
  id: string;
  name: string;
  description?: string;
  created_by: string;
  created_at: string;
}

interface SharedChallenge {
  id: string;
  circle_id: string;
  title: string;
  description: string;
  start_date: string;
  end_date: string;
}

interface GroupSession {
  id: string;
  circle_id: string;
  title: string;
  description: string;
  start_time: string;
  end_time: string;
}

class SocialCirclesService {
  /**
   * Create a new circle.
   * @param name Circle name
   * @param description Circle description (optional)
   * @param userId Creator user ID
   * @returns Created circle or error
   */
  async createCircle(name: string, description: string, userId: string): Promise<Circle | Error> {
    try {
      const { data, error } = await supabase
        .from('zen_circles')
        .insert([{ name, description, created_by: userId }])
        .select()
        .single();
      if (error) throw error;
      return data as Circle;
    } catch (err: any) {
      console.error('Failed to create circle:', err.message);
      return new Error(err.message);
    }
  }

  /**
   * Invite members by emails to a circle (mock implementation for invitation logic).
   * @param circleId Circle ID
   * @param emails List of email addresses to invite
   * @returns Success or error
   */
  async inviteMembers(circleId: string, emails: string[]): Promise<boolean | Error> {
    try {
      // For simulation, we insert invitations or notify via another system.
      // Here we simply log and assume success.
      console.log(`Inviting emails to circle ${circleId}:`, emails);
      // In real scenario, call notification or email service here.
      return true;
    } catch (err: any) {
      console.error('Failed to invite members:', err.message);
      return new Error(err.message);
    }
  }

  /**
   * Join a circle by a user.
   * @param circleId Circle ID
   * @param userId User ID who wants to join
   * @returns Membership record or error
   */
  async joinCircle(circleId: string, userId: string): Promise<any | Error> {
    try {
      const { data, error } = await supabase
        .from('circle_members')
        .insert([{ circle_id: circleId, user_id: userId }])
        .select()
        .single();
      if (error) throw error;
      return data;
    } catch (err: any) {
      console.error('Failed to join circle:', err.message);
      return new Error(err.message);
    }
  }

  /**
   * Get all circles a user belongs to.
   * @param userId User ID
   * @returns List of circles or error
   */
  async getCircles(userId: string): Promise<Circle[] | Error> {
    try {
      const { data, error } = await supabase
        .from('zen_circles')
        .select(
          `
          *,
          circle_members!inner(user_id)
        `
        )
        .eq('circle_members.user_id', userId);
      if (error) throw error;
      return data as Circle[];
    } catch (err: any) {
      console.error('Failed to fetch circles:', err.message);
      return new Error(err.message);
    }
  }

  /**
   * Get detailed information about a circle.
   * @param circleId Circle ID
   * @returns Circle details or error
   */
  async getCircleDetails(circleId: string): Promise<any | Error> {
    try {
      const { data, error } = await supabase
        .from('zen_circles')
        .select(
          `
          *,
          circle_members (user_id, joined_at),
          shared_challenges (id, title, description, start_date, end_date),
          group_sessions (id, title, description, start_time, end_time),
          circle_achievements (id, title, description, achieved_at)
        `
        )
        .eq('id', circleId)
        .single();
      if (error) throw error;
      return data;
    } catch (err: any) {
      console.error('Failed to get circle details:', err.message);
      return new Error(err.message);
    }
  }

  /**
   * Create a shared challenge in a circle.
   * @param circleId Circle ID
   * @param challenge Challenge object (title, description, start_date, end_date)
   * @returns Created challenge or error
   */
  async createSharedChallenge(circleId: string, challenge: Partial<SharedChallenge>): Promise<SharedChallenge | Error> {
    try {
      // challenge should contain title, description, start_date, end_date
      const { title, description, start_date, end_date } = challenge;
      const { data, error } = await supabase
        .from('shared_challenges')
        .insert([{ circle_id: circleId, title, description, start_date, end_date }])
        .select()
        .single();
      if (error) throw error;
      return data as SharedChallenge;
    } catch (err: any) {
      console.error('Failed to create shared challenge:', err.message);
      return new Error(err.message);
    }
  }

  /**
   * Track shared streak for a user and habit in a circle.
   * @param circleId Circle ID
   * @param userId User ID
   * @param habitId Habit ID
   * @returns Success or error
   */
  async trackSharedStreak(circleId: string, userId: string, habitId: string): Promise<boolean | Error> {
    try {
      // Here you would implement the logic to track streak increments or updates.
      // This could be done by inserting/updating a table or calling stored procedure.
      console.log(`Tracking streak for user ${userId}, habit ${habitId} in circle ${circleId}`);
      // For demo, assume success
      return true;
    } catch (err: any) {
      console.error('Failed to track shared streak:', err.message);
      return new Error(err.message);
    }
  }

  /**
   * Join a group session for a user.
   * @param circleId Circle ID
   * @param sessionId Group session ID
   * @param userId User ID
   * @returns Participant record or error
   */
  async joinGroupSession(circleId: string, sessionId: string, userId: string): Promise<any | Error> {
    try {
      const { data, error } = await supabase
        .from('group_session_participants')
        .insert([{ circle_id: circleId, session_id: sessionId, user_id: userId }])
        .select()
        .single();
      if (error) throw error;
      return data;
    } catch (err: any) {
      console.error('Failed to join group session:', err.message);
      return new Error(err.message);
    }
  }
}

export const socialCirclesService = new SocialCirclesService();