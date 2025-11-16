import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

interface Props {
  isPlaying: boolean;
  onPlay: () => void;
  onPause: () => void;
  onStop: () => void;
  duration: number;
  currentTime: number;
  error?: string;
}
const PlaybackControls: React.FC<Props> = ({
  isPlaying, onPlay, onPause, onStop, duration, currentTime, error
}) => {
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };
  return (
    <View style={styles.controls}>
      <TouchableOpacity onPress={onPlay} style={[styles.btn, isPlaying && styles.activeBtn]}>
        <Text style={styles.text}>{isPlaying ? 'Playing' : 'Play'}</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={onPause} style={styles.btn}>
        <Text style={styles.text}>Pause</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={onStop} style={styles.btn}>
        <Text style={styles.text}>Stop</Text>
      </TouchableOpacity>
      <Text style={styles.timer}>{formatTime(currentTime)} / {formatTime(duration)}</Text>
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  controls: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', marginBottom: 8 },
  btn: { backgroundColor: '#444', padding: 8, borderRadius: 6, marginHorizontal: 2 },
  activeBtn: { backgroundColor: '#4A90E2' },
  text: { color: '#FFF', fontWeight: 'bold' },
  timer: { marginLeft: 14, color: '#FFF' },
  error: { color: '#FF4C4C', marginLeft: 10 },
});

export default PlaybackControls;