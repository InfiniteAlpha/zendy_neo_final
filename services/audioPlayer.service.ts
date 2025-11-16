# Expo AV audio player foundation, permission handling for iOS/Android, error handling

import { Audio } from 'expo-av';
import * as Permissions from 'expo-permissions';
import { Platform } from 'react-native';
import { AudioPermissionStatus, AudioPlaybackState } from '../types/audio.types';

export const requestAudioPermission = async (): Promise<AudioPermissionStatus> => {
  try {
    if (Platform.OS === 'ios') {
      const { status } = await Permissions.askAsync(Permissions.AUDIO_RECORDING);
      return status === 'granted' ? 'granted' : 'denied';
    } else if (Platform.OS === 'android') {
      const { status } = await Permissions.askAsync(Permissions.AUDIO_RECORDING);
      return status === 'granted' ? 'granted' : 'denied';
    }
    return 'granted'; // default for web/other
  } catch (error) {
    return 'error';
  }
};

export class AudioPlayerService {
  private sound: Audio.Sound | null = null;
  private isInitialized: boolean = false;

  async init() {
    try {
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
        staysActiveInBackground: true,
        interruptionModeIOS: Audio.INTERRUPTION_MODE_IOS_DO_NOT_MIX,
        playsInSilentModeIOS: true,
        shouldDuckAndroid: true,
        playThroughEarpieceAndroid: false,
      });
      this.isInitialized = true;
      return true;
    } catch (error) {
      throw new Error('Audio session initialization failed');
    }
  }

  async loadAndPlayAsync(
    audioUri: string,
    volume: number = 1.0
  ): Promise<AudioPlaybackState> {
    try {
      if (!this.isInitialized) await this.init();
      if (this.sound) {
        await this.sound.unloadAsync();
        this.sound = null;
      }
      const { sound } = await Audio.Sound.createAsync(
        { uri: audioUri },
        { volume, shouldPlay: true }
      );
      this.sound = sound;
      return 'playing';
    } catch (error) {
      return 'error';
    }
  }

  async pauseAsync(): Promise<AudioPlaybackState> {
    try {
      if (this.sound) await this.sound.pauseAsync();
      return 'paused';
    } catch {
      return 'error';
    }
  }

  async stopAsync(): Promise<AudioPlaybackState> {
    try {
      if (this.sound) {
        await this.sound.stopAsync();
        await this.sound.unloadAsync();
        this.sound = null;
      }
      return 'stopped';
    } catch {
      return 'error';
    }
  }

  async setVolumeAsync(volume: number): Promise<boolean> {
    try {
      if (this.sound) await this.sound.setVolumeAsync(volume, true); // non-blocking
      return true;
    } catch {
      return false;
    }
  }
}

export default new AudioPlayerService();