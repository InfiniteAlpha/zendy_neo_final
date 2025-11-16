import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { theme } from '../theme/theme';
import { HabitCardProps } from '../types/habit';
import { StreakCalendar } from './StreakCalendar';

const HabitCard: React.FC<HabitCardProps> = ({ habit, streak = 0, completionDates = [], onCheckoff }) => {
const [completed, setCompleted] = useState(false);
const [scaleAnim] = useState(new Animated.Value(1));

const handleCheckoff = () => {
setCompleted(true);
Animated.spring(scaleAnim, { toValue: 1.05, useNativeDriver: true }).start(() =>
Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true }).start()
);
onCheckoff(habit.id);
};

return (
<Animated.View style={[styles.card, { transform: [{ scale: scaleAnim }] }]}>
<View style={styles.headerRow}>
<Text style={styles.title}>{habit.title}</Text>
{/* Completion Dot */}
<View
style={[
styles.dot,
{ backgroundColor: completed ? theme.colors.primaryBlue : theme.colors.accent },
]}
/>
</View>
<Text style={styles.description}>{habit.description}</Text>
<View style={styles.row}>
  <Text style={styles.streak}>Streak: {typeof streak === "number" ? streak : 0} days</Text>
  <TouchableOpacity
    style={[
      styles.checkoffBtn,
      { backgroundColor: completed ? theme.colors.secondaryGreen : theme.colors.primaryBlue },
    ]}
    onPress={handleCheckoff}
    disabled={completed}
  >
    <Text style={{ color: '#fff', fontWeight: 'bold' }}>
      {completed ? '✓ Checked' : 'Check off'}
    </Text>
  </TouchableOpacity>
</View>
{/* Streak Calendar visual */}
<StreakCalendar dates={completionDates} />
</Animated.View>
);
};

const styles = StyleSheet.create({
card: {
backgroundColor: theme.colors.backgroundLight,
borderRadius: theme.radius.m,
padding: theme.spacing.m,
marginVertical: theme.spacing.s,
shadowColor: theme.shadows.card.shadowColor,
shadowOffset: theme.shadows.card.shadowOffset,
shadowRadius: theme.shadows.card.shadowRadius,
shadowOpacity: theme.shadows.card.shadowOpacity,
elevation: theme.shadows.card.elevation,
},
headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
title: {
fontSize: 24,
fontWeight: "bold",
color: theme.colors.primaryBlue,
},
dot: {
width: 16, height: 16,
borderRadius: 8,
marginLeft: theme.spacing.s,
borderColor: theme.colors.primaryBlue,
borderWidth: 2,
},
description: {
fontSize: 16,
fontWeight: "normal",
color: theme.colors.text,
marginVertical: theme.spacing.s,
},
row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: theme.spacing.s },
streak: { fontSize: 12, fontWeight: "normal", color: theme.colors.secondaryGreen },
checkoffBtn: {
borderRadius: theme.radius.s,
paddingVertical: theme.spacing.xs,
paddingHorizontal: theme.spacing.m,
},
});

export default HabitCard;
