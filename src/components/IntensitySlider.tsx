import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Slider from '@react-native-community/slider'; // or Expo's built-in slider

interface Props {
  value: number;
  onValueChange: (v: number) => void;
}
const IntensitySlider: React.FC<Props> = ({ value, onValueChange }) => (
  <View style={styles.container}>
    <Text style={styles.label}>Intensity</Text>
    <Slider
      style={{ width: 150, height: 40 }}
      minimumValue={0}
      maximumValue={100}
      step={1}
      value={value}
      onValueChange={onValueChange}
      minimumTrackTintColor="#4A90E2"
      maximumTrackTintColor="#333"
      thumbTintColor="#FFF"
    />
    <Text style={styles.percent}>{value}%</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { alignItems: 'center', marginVertical: 8 },
  label: { color: '#EEE', fontWeight: 'bold', marginBottom: 4 },
  percent: { color: '#CCC', fontSize: 13, marginTop: 2 },
});

export default IntensitySlider;