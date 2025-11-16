// Sync Service: offline-to-online queue and Supabase sync logic

import { syncMeditationProgress } from '../services/meditationService';
import AsyncStorage from '@react-native-async-storage/async-storage';

const PENDING_SYNC_KEY = 'meditationSyncQueueV1';

export async function queueMeditationSync(progress: any) {
  let queue = [];
  try {
    const val = await AsyncStorage.getItem(PENDING_SYNC_KEY);
    queue = val ? JSON.parse(val) : [];
  } catch {}
  queue.push(progress);
  await AsyncStorage.setItem(PENDING_SYNC_KEY, JSON.stringify(queue));
}

export async function processMeditationSyncQueue() {
  try {
    const val = await AsyncStorage.getItem(PENDING_SYNC_KEY);
    let queue: any[] = val ? JSON.parse(val) : [];
    for (const item of queue) {
      const ok = await syncMeditationProgress(item);
      if (ok) queue = queue.filter(q => q !== item);
      else break; // stop on first failure, try again later
    }
    await AsyncStorage.setItem(PENDING_SYNC_KEY, JSON.stringify(queue));
  } catch (err) {
    // Log, retry on next pass
  }
}