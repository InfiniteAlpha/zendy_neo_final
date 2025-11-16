/**
 * RealtimeSyncService manages Supabase realtime subscriptions for social features.
 * It supports subscriptions to circles, circle members, shared challenges,
 * group sessions, and online member presence tracking.
 */

import { supabase } from '../lib/supabase';

type RealtimeSubscription = ReturnType<typeof supabase.channel>;

export class RealtimeSyncService {
  private static subscriptions: Map<string, RealtimeSubscription> = new Map();

  /**
   * Subscribes to realtime updates on the zen_circles table for user's circles.
   * @param userId Supabase User ID
   * @param onUpdate Callback invoked with new/updated circle data
   */
  static subscribeToCircles(userId: string, onUpdate: (payload: any) => void): RealtimeSubscription {
    const channelName = `circles-user-${userId}`;
    if (this.subscriptions.has(channelName)) {
      return this.subscriptions.get(channelName)!;
    }
    const channel = supabase.channel(channelName)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'zen_circles', filter: `owner_id=eq.${userId}` },
        (payload) => {
          onUpdate(payload);
        }
      )
      .subscribe();

    this.subscriptions.set(channelName, channel);
    return channel;
  }

  /**
   * Subscribes to updates on circle_members table for members joining/leaving circle.
   * @param circleId Circle ID to track members for
   * @param onUpdate Callback invoked with member changes
   */
  static subscribeToCircleMembers(circleId: string, onUpdate: (payload: any) => void): RealtimeSubscription {
    const channelName = `circle-members-${circleId}`;
    if (this.subscriptions.has(channelName)) {
      return this.subscriptions.get(channelName)!;
    }
    const channel = supabase.channel(channelName)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'circle_members', filter: `circle_id=eq.${circleId}` },
        (payload) => {
          onUpdate(payload);
        }
      )
      .subscribe();

    this.subscriptions.set(channelName, channel);
    return channel;
  }

  /**
   * Subscribes to shared challenges for a specific circle.
   * @param circleId Circle ID to track challenges for
   * @param onUpdate Callback invoked with challenge updates
   */
  static subscribeToSharedChallenges(circleId: string, onUpdate: (payload: any) => void): RealtimeSubscription {
    const channelName = `shared-challenges-${circleId}`;
    if (this.subscriptions.has(channelName)) {
      return this.subscriptions.get(channelName)!;
    }
    const channel = supabase.channel(channelName)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'shared_challenges', filter: `circle_id=eq.${circleId}` },
        (payload) => {
          onUpdate(payload);
        }
      )
      .subscribe();

    this.subscriptions.set(channelName, channel);
    return channel;
  }

  /**
   * Subscribes to group sessions updates for a specific circle.
   * @param circleId Circle ID
   * @param onUpdate Callback with group session updates
   */
  static subscribeToGroupSessions(circleId: string, onUpdate: (payload: any) => void): RealtimeSubscription {
    const channelName = `group-sessions-${circleId}`;
    if (this.subscriptions.has(channelName)) {
      return this.subscriptions.get(channelName)!;
    }
    const channel = supabase.channel(channelName)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'group_sessions', filter: `circle_id=eq.${circleId}` },
        (payload) => {
          onUpdate(payload);
        }
      )
      .subscribe();

    this.subscriptions.set(channelName, channel);
    return channel;
  }

  /**
   * Tracks member presence online status within a circle using Supabase presence.
   * @param circleId Circle ID
   * @param userId User ID
   * @param onPresenceUpdate Callback receiving array of online user IDs
   */
  static subscribeToPresence(circleId: string, userId: string, onPresenceUpdate: (onlineUserIds: string[]) => void) {
    const channelName = `presence-circle-${circleId}`;
    if (this.subscriptions.has(channelName)) {
      return this.subscriptions.get(channelName)!;
    }
    const channel = supabase.channel(channelName).presence(`presence-${circleId}`, {
      key: userId,
      onJoin: () => {
        // Optionally notify on user join
      },
      onLeave: () => {
        // Optionally notify on user leave
      },
      onSync: () => {
        const state = channel.presenceState();
        const onlineUsers = Object.keys(state);
        onPresenceUpdate(onlineUsers);
      },
    }).subscribe();

    this.subscriptions.set(channelName, channel);
    return channel;
  }

  /**
   * Unsubscribe from a previously subscribed channel.
   * @param channel subscription to unsubscribe
   */
  static unsubscribe(channel: RealtimeSubscription) {
    const foundEntry = Array.from(this.subscriptions.entries())
      .find(([_, ch]) => ch === channel);
    if (foundEntry) {
      const [key, ch] = foundEntry;
      ch.unsubscribe();
      this.subscriptions.delete(key);
    }
  }

  /**
   * Unsubscribe all channels to prevent memory leaks.
   */
  static unsubscribeAll() {
    for (const ch of this.subscriptions.values()) {
      ch.unsubscribe();
    }
    this.subscriptions.clear();
  }
}

export default RealtimeSyncService;