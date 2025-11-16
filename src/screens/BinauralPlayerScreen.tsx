// Main binaural player screen for category selector, playback, intensity, timer

import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import BinauralCategoryCard from '../components/BinauralCategoryCard';
import PlaybackControls from '../components/PlaybackControls';
import IntensitySlider from '../components/IntensitySlider';
import { binauralCategories } from '../../constants/binauralCategories';
import { binauralAudioURLs } from '../../constants/audioURLs';
import { BinauralCategoryEnum } from '../../types/binaural.types';
import useBinauralPlayer from '../../hooks/useBinauralPlayer';

const categoryOrder: BinauralCategoryEnum[] = ['focus', 'sleep', 'healing', 'meditation', 'custom'];

const BinauralPlayerScreen: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<BinauralCategoryEnum>('focus');
  const {
    state,
    play,
    pause,
    stop,
    setVolume,
    setSelectedCategory,
    error,
  } = useBinauralPlayer(selectedCategory);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Binaural Beats</Text>
      <View style={styles.categoryRow}>
        {categoryOrder.map((cat) => (
          <BinauralCategoryCard
            key={cat}
            category={binauralCategories[cat]}
            selected={selectedCategory === cat}
            onSelect={() => {
              setSelectedCategory(cat);
              setSelectedCategory(cat); // sync with player hook/state
            }}
          />
        ))}
      </View>
      <PlaybackControls
        isPlaying={state.playbackState === 'playing'}
        onPlay={() => play(binauralAudioURLs[selectedCategory], state.volume)}
        onPause={pause}
        onStop={stop}
        duration={state.duration}
        currentTime={state.currentTime}
        error={error}
      />
      <IntensitySlider
        value={Math.round(state.volume * 100)}
        onValueChange={(val) => setVolume(val / 100)}
      />
      {error && <Text style={styles.error}>Error: {error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#222', padding: 12 },
  header: { color: '#FFF', fontSize: 26, fontWeight: 'bold', marginBottom: 12, alignSelf: 'center' },
  categoryRow: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 16 },
  error: { color: '#FF4444', marginTop: 8 },
});

export default BinauralPlayerScreen;