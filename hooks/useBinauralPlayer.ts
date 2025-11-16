import { useState } from 'react';
import AudioPlayerService from '../services/audioPlayer.service';
import { AudioPlayerState } from '../types/audio.types';

const defaultState: AudioPlayerState = {
  permission: 'granted',
  playbackState: 'stopped',
  currentTime: 0,
  duration: 30,
  volume: 1.0,
};

function useBinauralPlayer(initialCategory: string) {
  const [state, setState] = useState<AudioPlayerState>(defaultState);
  const [error, setError] = useState<string | undefined>(undefined);

  const play = async (uri: string, volume: number) => {
    try {
      const playbackState = await AudioPlayerService.loadAndPlayAsync(uri, volume);
      setState(prev => ({ ...prev, playbackState }));
    } catch (e: any) {
      setError(e?.message || 'Playback error');
    }
  };

  const pause = async () => {
    try {
      const playbackState = await AudioPlayerService.pauseAsync();
      setState(prev => ({ ...prev, playbackState }));
    } catch (e: any) {
      setError(e?.message || 'Pause error');
    }
  };

  const stop = async () => {
    try {
      const playbackState = await AudioPlayerService.stopAsync();
      setState(prev => ({ ...prev, playbackState, currentTime: 0 }));
    } catch (e: any) {
      setError(e?.message || 'Stop error');
    }
  };

  const setVolume = async (vol: number) => {
    try {
      await AudioPlayerService.setVolumeAsync(vol);
      setState(prev => ({ ...prev, volume: vol }));
    } catch (e: any) {
      setError(e?.message || 'Volume error');
    }
  };

  const setSelectedCategory = (category: string) => {
    setState(prev => ({ ...prev, playbackState: 'stopped', currentTime: 0 }));
    setError(undefined);
  };

  return { state, play, pause, stop, setVolume, setSelectedCategory, error };
}
export default useBinauralPlayer;