// VibeCheckModal.tsx – Zendy Wellness App, Meditation Vibe Check
import React, { useState } from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, Slider, Dimensions } from 'react-native';
import theme from '../theme/theme';
import { VibeCheckData } from '../../types/vibe.types';

const screenHeight = Dimensions.get('window').height;

// Mood emojis and string key
const moodChoices = [
  { key: 'happy', emoji: '😊' },
  { key: 'sad', emoji: '😢' },
  { key: 'anxious', emoji: '😰' },
  { key: 'calm', emoji: '😌' },
  { key: 'energized', emoji: '⚡️' },
  { key: 'tired', emoji: '😴' }
];

type Props = {
  visible: boolean;
  onClose: () => void;
  onSubmit: (data: VibeCheckData) => void;
};

export default function VibeCheckModal({ visible, onClose, onSubmit }: Props) {
  const [energy, setEnergy] = useState(5);
  const [stress, setStress] = useState(5);
  const [mood, setMood] = useState(moodChoices[0].key);

  function handleSubmit() {
    const vibeData: VibeCheckData = { energy, stress, mood };
    console.log('VibeCheck Submitted:', vibeData);
    onSubmit(vibeData); // Initially just pass to parent, wire Supabase save later
    onClose();
  }

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.modalContent}>
          <Text style={styles.header}>Vibe Check</Text>
          <View style={styles.row}>
            <Text>Energy: {energy}</Text>
            <Slider
              style={{ width: 160 }}
              minimumValue={1}
              maximumValue={10}
              step={1}
              value={energy}
              onValueChange={setEnergy}
              minimumTrackTintColor={theme.colors.primary}
            />
          </View>
          <View style={styles.row}>
            <Text>Stress: {stress}</Text>
            <Slider
              style={{ width: 160 }}
              minimumValue={1}
              maximumValue={10}
              step={1}
              value={stress}
              onValueChange={setStress}
              minimumTrackTintColor={theme.colors.secondary}
            />
          </View>
          <View style={{marginTop:20}}>
            <Text style={styles.label}>Mood:</Text>
            <View style={styles.emojiRow}>
              {moodChoices.map(choice => (
                <TouchableOpacity
                  key={choice.key}
                  style={[
                    styles.emojiBtn,
                    mood === choice.key && styles.selectedEmoji
                  ]}
                  onPress={() => setMood(choice.key)}
                >
                  <Text style={styles.emoji}>{choice.emoji}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
              <Text style={{color:theme.colors.textSecondary}}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
              <Text style={{color:'#fff'}}>Submit</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex:1, justifyContent:'center', alignItems:'center', backgroundColor:'rgba(0,0,0,0.35)' },
  modalContent: { width:'90%', height:screenHeight*0.80, backgroundColor:theme.colors.card, borderRadius:18, padding:28, justifyContent:'center', elevation:4 },
  header: { fontSize:24, fontWeight:'bold', color:theme.colors.primary, marginBottom:24, textAlign:'center' },
  row: { flexDirection:'row', alignItems:'center', justifyContent:'space-between', marginBottom:18 },
  label: { fontSize:17, color:theme.colors.textPrimary, fontWeight:'500', marginBottom:8 },
  emojiRow: { flexDirection:'row', justifyContent:'space-between', marginTop:6, marginBottom:18 },
  emojiBtn: { padding:14, backgroundColor:theme.colors.background, borderRadius:50, marginHorizontal:7 },
  selectedEmoji: { backgroundColor:theme.colors.primaryLight },
  emoji: { fontSize:28 },
  actionRow: { flexDirection:'row', justifyContent:'space-between', marginTop:24 },
  cancelBtn: { padding:12, backgroundColor:theme.colors.secondary, borderRadius:10, minWidth:80, alignItems:'center' },
  submitBtn: { padding:12, backgroundColor:theme.colors.primary, borderRadius:10, minWidth:80, alignItems:'center' }
});