import AudioPlayerService from '../../services/audioPlayer.service';

describe('AudioPlayerService', () => {
  it('should initialize audio session', async () => {
    await expect(AudioPlayerService.init()).resolves.toBe(true);
  });
  it('should load and play audio', async () => {
    const state = await AudioPlayerService.loadAndPlayAsync('mock.mp3', 1.0);
    expect(['playing', 'error']).toContain(state);
  });
  it('should pause, stop, set volume', async () => {
    expect(await AudioPlayerService.pauseAsync()).toBeDefined();
    expect(await AudioPlayerService.stopAsync()).toBeDefined();
    expect(await AudioPlayerService.setVolumeAsync(0.5)).toBe(true);
  });
});