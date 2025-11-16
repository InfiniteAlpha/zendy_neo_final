// Meditation types for Zendy library and caching

export type MeditationCategory = 'sleep_story' | 'breathing_course' | 'anxiety_sos' | 'body_scan' | 'hybrid_binaural';

export interface MeditationSession {
  id: string;
  title: string;
  description: string;
  duration: number; // seconds
  category: MeditationCategory;
  type: MeditationCategory;
  binauralCategory?: string;
  isOfflineDownloadable: boolean;
  createdAt: string;
  audioUrl: string;
}

export interface OfflineMeditation {
  sessionId: string;
  metadata: MeditationSession;
  localAudioPath: string;
  cachedAt: string;
  version?: string;
}

export interface SessionProgress {
  sessionId: string;
  completedAt: string;
  durationListened: number;
  streakCount: number;
}

export interface MeditationDownloadResult {
  success: boolean;
  error?: string;
  offlineMeditation?: OfflineMeditation;
}