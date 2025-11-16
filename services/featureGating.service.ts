/**
 * FeatureGatingService enforces freemium restrictions.
 * It queries user subscription status and feature usage
 * and caches results for 1 hour.
 */

import { supabase } from '../lib/supabase';
import StripeService from './stripe.service';

type CacheEntry = {
  timestamp: number;
  value: boolean | number;
};

const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour cache TTL

class FeatureGatingService {
  private habitLimitCache: Map<string, CacheEntry> = new Map();
  private binauralLimitCache: Map<string, CacheEntry> = new Map();
  private socialAccessCache: Map<string, CacheEntry> = new Map();
  private appleWatchCache: Map<string, CacheEntry> = new Map();

  /**
   * Checks if user can create another habit (free: max 3, premium: unlimited).
   * @param userId User ID
   */
  async checkHabitLimit(userId: string): Promise<boolean> {
    const cached = this.habitLimitCache.get(userId);
    if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
      return cached.value as boolean;
    }

    const isPremium = await this.isPremiumUser(userId);
    if (isPremium) {
      this.habitLimitCache.set(userId, { timestamp: Date.now(), value: true });
      return true;
    }

    // Free tier limit 3 habits
    const { data, error } = await supabase
      .from('habits')
      .select('id', { count: 'exact' })
      .eq('user_id', userId);

    const allowed = (error == null && data && data.length < 3);
    this.habitLimitCache.set(userId, { timestamp: Date.now(), value: allowed });
    return allowed;
  }

  /**
   * Checks if user exceeded binaural sessions limit this week (free: 5, premium: unlimited).
   * @param userId User ID
   */
  async checkBinauralLimit(userId: string): Promise<boolean> {
    const cached = this.binauralLimitCache.get(userId);
    if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
      return cached.value as boolean;
    }

    const isPremium = await this.isPremiumUser(userId);
    if (isPremium) {
      this.binauralLimitCache.set(userId, { timestamp: Date.now(), value: true });
      return true;
    }

    // Count sessions used this week from feature_usage_tracking
    const weekStart = this.getStartOfWeek(new Date());
    const { data, error } = await supabase
      .from('feature_usage_tracking')
      .select('id', { count: 'exact' })
      .eq('user_id', userId)
      .eq('feature', 'binaural_session')
      .gte('usage_timestamp', weekStart.toISOString());

    const allowed = (error == null && data && data.length < 5);
    this.binauralLimitCache.set(userId, { timestamp: Date.now(), value: allowed });
    return allowed;
  }

  /**
   * Checks if social circles are accessible (free: no, premium: yes).
   * @param userId User ID
   */
  async canAccessSocial(userId: string): Promise<boolean> {
    const cached = this.socialAccessCache.get(userId);
    if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
      return cached.value as boolean;
    }

    const isPremium = await this.isPremiumUser(userId);
    this.socialAccessCache.set(userId, { timestamp: Date.now(), value: isPremium });
    return isPremium;
  }

  /**
   * Checks if Apple Watch timer can be used (premium only).
   * @param userId User ID
   */
  async canUseAppleWatch(userId: string): Promise<boolean> {
    const cached = this.appleWatchCache.get(userId);
    if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
      return cached.value as boolean;
    }

    const isPremium = await this.isPremiumUser(userId);
    this.appleWatchCache.set(userId, { timestamp: Date.now(), value: isPremium });
    return isPremium;
  }

  /**
   * Helper to check if user is premium subscriber using StripeService.
   * @param userId User ID
   */
  private async isPremiumUser(userId: string): Promise<boolean> {
    try {
      const status = await StripeService.getSubscriptionStatus(userId);
      return status === 'active' || status === 'trialing';
    } catch (error) {
      // Default to free if error
      return false;
    }
  }

  /**
   * Helper to get start of the current week (Monday 00:00 UTC)
   * @param date Date object
   */
  private getStartOfWeek(date: Date): Date {
    const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
    const day = d.getUTCDay();
    const diff = d.getUTCDate() - day + (day === 0 ? -6 : 1); // adjust for Monday start
    return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), diff, 0, 0, 0));
  }
}

export default new FeatureGatingService();