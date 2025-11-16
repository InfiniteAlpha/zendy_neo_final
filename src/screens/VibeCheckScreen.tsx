# VibeCheckScreen.tsx
import React, { useState } from 'react';
import { View, Text, Slider, TouchableOpacity, StyleSheet } from 'react-native';
import { saveVibeCheck, getRecommendation } from '../services/meditationService'; // Implement these functions with Supabase
const emojiOptions = ['🙂', '😌', '😃', '😢', '😡', '😴', '🥱', '🤩', '🤯'];

const VibeCheckScreen: React.FC<{ userId: string; onResult?: (recommendation: any) => void }> = ({ userId, onResult }) => {
  const [energy, setEnergy] = useState(5);
  const [stress, setStress] = useState(5);
  const [mood, setMood] = useState('🙂');
  const [rec, setRec] = useState<any>(null);

  const handleSubmit = async () => {
    await saveVibeCheck({ userId, energy, stress, mood }); // Persists to Supabase
    const recommendation = await getRecommendation({ energy, stress, mood, userId });
    setRec(recommendation);
    if (onResult) onResult(recommendation);
  };

  return (
    <View style={styles.root}>
      <Text style={styles.title}>How's Your Vibe?</Text>
      <Text style={styles.label}>Energy: {energy}</Text>
      <Slider minimumValue={1} maximumValue={10} step={1} value={energy} onValueChange={setEnergy} style={styles.slider} />
      <Text style={styles.label}>Stress: {stress}</Text>
      <Slider minimumValue={1} maximumValue={10} step={1} value={stress} onValueChange={setStress} style={styles.slider} />
      <Text style={styles.label}>Mood:</Text>
      <View style={styles.emojiRow}>
        {emojiOptions.map(e => (
          <TouchableOpacity key={e} style={[styles.emojiBtn, mood === e && styles.emojiSelected]} onPress={() => setMood(e)}>
            <Text style={{ fontSize: 24 }}>{e}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity style={styles.goBtn} onPress={handleSubmit}>
        <Text style={styles.goText}>Get Meditation Recommendation</Text>
      </TouchableOpacity>
      {rec && (
        <View style={styles.recBox}>
          <Text>Recommended Session: {rec.title || 'N/A'}</Text>
          <Text>Description: {rec.description || ''}</Text>
        </View>
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F7FAFF', padding: 26 },
  title: { fontSize: 21, fontWeight: 'bold', marginBottom: 14, alignSelf: 'center', color: '#315B7C' },
  label: { fontSize: 15, marginTop: 19, marginBottom: 7, color: '#45668C', fontWeight: '500' },
  slider: { marginHorizontal: 10, marginBottom: 7 },
  emojiRow: { flexDirection: 'row', justifyContent: 'center', marginVertical: 12 },
  emojiBtn: { marginHorizontal: 7, padding: 7, borderRadius: 27, backgroundColor: '#E0F3FA' },
  emojiSelected: { backgroundColor: '#4A90E2' },
  goBtn: { marginTop: 19, backgroundColor: '#315B7C', padding: 13, borderRadius: 11, alignSelf: 'center' },
  goText: { color: 'white', fontWeight: '600' },
  recBox: { marginTop: 30, padding: 13, backgroundColor: '#E5F4FB', borderRadius: 8 },
});
export default VibeCheckScreen;