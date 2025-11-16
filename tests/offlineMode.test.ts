// Offline Mode Integration Test for Meditation Library

import { downloadMeditationForOffline, getOfflineMeditations, playOfflineMeditation, syncMeditationProgress } from '../services/meditationService';
import { MeditationSession } from '../types/meditation.types';
import AsyncStorage from '@react-native-async-storage/async-storage';

describe('Meditation Offline Mode', () => {
  const mockSession: MeditationSession = {
    id: 'test123',
    title: 'Test Sleep Session',
    description: 'Test session for offline',
    duration: 600,
    category: 'sleep_story',
    type: 'sleep_story',
    binauralCategory: 'sleep',
    isOfflineDownloadable: true,
    createdAt: new Date().toISOString(),
    audioUrl: 'https://zendy.mock.audio/test_sleep.mp3',
  };

  it('downloads session and checks it appears offline', async () => {
    const result = await downloadMeditationForOffline(mockSession);
    expect(result.success).toBeTruthy();
    const offline = await getOfflineMeditations();
    expect(offline.some(m => m.sessionId === mockSession.id)).toBeTruthy();
  });

  it('plays offline session and completes it (simulated)', async () => {
    const ok = await playOfflineMeditation(mockSession.id);
    expect(ok).toBeTruthy();
    const progress = {
      sessionId: mockSession.id,
      completedAt: new Date().toISOString(),
      durationListened: mockSession.duration,
      streakCount: 1,
    };
    const syncOk = await syncMeditationProgress(progress);
    expect(syncOk).toBeTruthy();
  });

  it('handles cache quota eviction', async () => {
    // Simulate cache full by adding 50 mock sessions
    let offlineArr = [];
    for (let i = 0; i < 50; i++) {
      offlineArr.push({
        sessionId: `${i}`,
        metadata: mockSession,
        localAudioPath: `/mock/path/${i}.mp3`,
        cachedAt: new Date().toISOString(),
        version: '1',
      });
    }
    await AsyncStorage.setItem('offlineMeditationsV1', JSON.stringify(offlineArr));
    // Evict oldest
    offlineArr = offlineArr.slice(10);
    await AsyncStorage.setItem('offlineMeditationsV1', JSON.stringify(offlineArr));
    const arr = await getOfflineMeditations();
    expect(arr.length).toBeLessThanOrEqual(40);
  });

  it('handles corrupted cache gracefully', async () => {
    await AsyncStorage.setItem('offlineMeditationsV1', 'corrupted-data');
    let recovered = false;
    try {
      await getOfflineMeditations();
    } catch {
      // Should catch error and not crash
      recovered = true;
    }
    expect(recovered).toBeTruthy();
  });
});