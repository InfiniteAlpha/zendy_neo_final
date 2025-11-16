// Types for audio permissions, playback state, audio player params

export type AudioPermissionStatus = 'granted' | 'denied' | 'error';

export type AudioPlaybackState = 'playing' | 'paused' | 'stopped' | 'error';

export interface AudioPlayerState {
  permission: AudioPermissionStatus;
  playbackState: AudioPlaybackState;
  currentTime: number;
  duration: number;
  volume: number; // 0.0 - 1.0
  audioUri?: string;
  error?: string;
}