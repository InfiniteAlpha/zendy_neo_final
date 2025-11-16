// Meditation Library Service for Zendy Wellness App
// Handles Supabase fetching, offline cache (AsyncStorage/FileSystem), progress sync

import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from 'expo-file-system';
import { MeditationSession, OfflineMeditation, SessionProgress, MeditationDownloadResult } from '../types/meditation.types';
import { AudioPlayerService } from './audioPlayer.service';
// import { supabase } from '../lib/supabase'; // Uncomment when integrating Supabase

const OFFLINE_MEDITATION_KEY = 'offlineMeditationsV1';

export async function fetchMeditationSessions(category: string, limit = 10, offset = 0): Promise<MeditationSession[]> {
  // TODO: Integrate Supabase query
  // Example mock
  return [
    {
      id: '1',
      title: 'Sleep Story: Starry Night',
      description: 'Narrated sleep journey...',
      duration: 1200,
      category: 'sleep_story',
      type: 'sleep_story',
      binauralCategory: 'sleep',
      isOfflineDownloadable: true,
      createdAt: new Date().toISOString(),
      audioUrl: 'https://zendy.mock.audio/sleep_starry_night.mp3',
    },
    {
      id: '2',
      title: 'Breathing Course: 4-7-8',
      description: 'Guided breathing technique...',
      duration: 900,
      category: 'breathing_course',
      type: 'breathing_course',
      binauralCategory: 'focus',
      isOfflineDownloadable: true,
      createdAt: new Date().toISOString(),
      audioUrl: 'https://zendy.mock.audio/breathing_478.mp3',
    },
  ];
}

// Downloads audio to FileSystem and caches metadata in AsyncStorage
export async function downloadMeditationForOffline(session: MeditationSession): Promise<MeditationDownloadResult> {
  try {
    const fileUri = FileSystem.documentDirectory + `meditations/${session.id}.mp3`;
    const { uri } = await FileSystem.downloadAsync(session.audioUrl, fileUri);

    const offlineMeditation: OfflineMeditation = {
      sessionId: session.id,
      metadata: session,
      localAudioPath: uri,
      cachedAt: new Date().toISOString(),
      version: '1',
    };

    // Save metadata to AsyncStorage
    const prev = await AsyncStorage.getItem(OFFLINE_MEDITATION_KEY);
    let offlineArr: OfflineMeditation[] = prev ? JSON.parse(prev) : [];
    offlineArr = offlineArr.filter(item => item.sessionId !== session.id);
    offlineArr.push(offlineMeditation);

    await AsyncStorage.setItem(OFFLINE_MEDITATION_KEY, JSON.stringify(offlineArr));

    return { success: true, offlineMeditation };
  } catch (e) {
    return { success: false, error: e.message || 'Failed to cache meditation' };
  }
}

export async function getOfflineMeditations(): Promise<OfflineMeditation[]> {
  const val = await AsyncStorage.getItem(OFFLINE_MEDITATION_KEY);
  return val ? JSON.parse(val) : [];
}

export async function playOfflineMeditation(sessionId: string): Promise<boolean> {
  try {
    const offlineArr = await getOfflineMeditations();
    const meditation = offlineArr.find(item => item.sessionId === sessionId);
    if (!meditation) throw new Error('Offline meditation not found');
    const player = new AudioPlayerService();
    await player.init();
    await player.loadAndPlay(meditation.localAudioPath);
    return true;
  } catch (e) {
    console.error('playOfflineMeditation error:', e);
    return false;
  }
}

// Sync progress with Supabase when online (placeholder)
export async function syncMeditationProgress(progress: SessionProgress): Promise<boolean> {
  try {
    // TODO: Implement Supabase push
    // const { error } = await supabase.from('user_meditation_progress').insert(progress);
    // if (error) throw error;
    return true;
  } catch (e) {
    console.error('syncMeditationProgress error:', e);
    return false;
  }
}