// GamificationDisplay.tsx – XP Bar, coins, ZenTreeAvatar visual/progress
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ZenTreeAvatar from './ZenTreeAvatar';
import { gamificationState } from '../../services/gamificationService'; // Assume exported gamificationState object

export default function GamificationDisplay() {
  const [state, setState] = useState(gamificationState);

  useEffect(() => {
    // If your service has events, subscribe (stub)
  }, []);

  const nextLevelXP = ((state?.level ?? 1) * 100);

  return (
    <View style={styles.container}>
      <ZenTreeAvatar level={state.level} nextLevelXP={nextLevelXP} premiumLocked={false} />
      <View style={styles.xpRow}>
        <Text>XP: {state.totalXP} / {nextLevelXP}</Text>
        <Text>Coins: {state.totalCoins}</Text>
      </View>
      <View style={[styles.progressRing, {borderColor: '#60b47e'}]}>
        <Text>{Math.round((state.totalXP/nextLevelXP)*100)}%</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding:10, marginBottom:8, alignItems:'center' },
  xpRow: { flexDirection:'row', justifyContent:'space-between', width:180 },
  progressRing: { width:60, height:60, borderRadius:30, borderWidth:6, alignItems:'center', justifyContent:'center', marginTop:6 }
});