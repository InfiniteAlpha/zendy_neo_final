# AvatarCustomizationScreen.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import ZenTreeAvatar from '../components/ZenTreeAvatar';
import { useSelector } from 'react-redux'; // Or context, based on app setup

const colorOptions = ['#228B22', '#62BA65', '#4A90E2', '#8FD3F4', '#FFC300'];
const leafTypes = ['rounded', 'spiky', 'oval']; // Can be expanded

const AvatarCustomizationScreen: React.FC = () => {
  const gamification = useSelector((state: any) => state.gamification); // replace as needed
  const [treeColor, setTreeColor] = useState(colorOptions[0]);
  const [leafType, setLeafType] = useState(leafTypes[0]);
  const [showModal, setShowModal] = useState(false);

  return (
    <View style={styles.root}>
      <Text style={styles.title}>Customize Your Zen Tree Avatar</Text>
      <ZenTreeAvatar xp={gamification.totalXP} level={gamification.level} color={treeColor} leafType={leafType} />
      <Text style={styles.subtitle}>Tree Color</Text>
      <View style={styles.optionsRow}>
        {colorOptions.map(c => (
          <TouchableOpacity key={c} style={[styles.colorBtn, { backgroundColor: c }, treeColor === c && styles.selectedBtn]} onPress={() => setTreeColor(c)} />
        ))}
      </View>
      <Text style={styles.subtitle}>Leaf Type</Text>
      <View style={styles.optionsRow}>
        {leafTypes.map(t => (
          <TouchableOpacity key={t} style={[styles.typeBtn, leafType === t && styles.selectedBtn]} onPress={() => setLeafType(t)}>
            <Text>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity style={styles.saveBtn} onPress={() => setShowModal(true)}>
        <Text style={styles.saveText}>Save Customization</Text>
      </TouchableOpacity>
      <Modal visible={showModal} transparent animationType="slide">
        <View style={styles.modalBackdrop}><View style={styles.modalBox}>
          <Text>Saved! Your avatar will update with XP progress and customizations.</Text>
          <TouchableOpacity onPress={() => setShowModal(false)} style={styles.closeBtn}><Text>Close</Text></TouchableOpacity>
        </View></View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, padding: 24, backgroundColor: '#F7FAFF' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 16, alignSelf: 'center', color: '#275B7C' },
  subtitle: { fontSize: 15, marginTop: 20, marginBottom: 8, fontWeight: '600', color: '#45668C' },
  optionsRow: { flexDirection: 'row', justifyContent: 'center', marginBottom: 8 },
  colorBtn: { width: 33, height: 33, borderRadius: 17, marginHorizontal: 8, borderWidth: 2, borderColor: '#ddd' },
  selectedBtn: { borderColor: '#4A90E2', borderWidth: 3 },
  typeBtn: { backgroundColor: '#E5F4FB', padding: 8, borderRadius: 8, marginHorizontal: 8 },
  saveBtn: { marginTop: 28, backgroundColor: '#62BA65', padding: 14, borderRadius: 12, alignSelf: 'center' },
  saveText: { color: 'white', fontWeight: 'bold' },
  modalBackdrop: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(50,50,50,0.14)' },
  modalBox: { padding: 22, backgroundColor: 'white', borderRadius: 8, minWidth: 220 },
  closeBtn: { marginTop: 15, alignSelf: 'center' },
});
export default AvatarCustomizationScreen;