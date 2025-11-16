import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { BinauralCategory } from '../../types/binaural.types';

interface Props {
  category: BinauralCategory;
  selected: boolean;
  onSelect: () => void;
}
const BinauralCategoryCard: React.FC<Props> = ({ category, selected, onSelect }) => (
  <TouchableOpacity onPress={onSelect} style={[
    styles.card,
    { borderColor: selected ? category.color : '#444' }
  ]}>
    <Text style={[styles.name, { color: category.color }]}>{category.name}</Text>
    <Text style={styles.desc}>{category.description}</Text>
    <Text style={styles.example}>{category.example}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: { padding: 10, borderRadius: 8, borderWidth: 2, marginHorizontal: 4, backgroundColor: '#333', width: 110 },
  name: { fontSize: 18, fontWeight: 'bold' },
  desc: { fontSize: 13, color: '#CCC', marginBottom: 4 },
  example: { fontSize: 11, color: '#888' },
});

export default BinauralCategoryCard;