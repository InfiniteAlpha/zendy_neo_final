// ZenTreeAvatar.tsx – Zendy Gamification avatar for meditation cycle
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import theme from '../theme/theme';

type Props = {
  level: number;
  nextLevelXP: number;
  premiumLocked?: boolean;
};

export default function ZenTreeAvatar({ level, nextLevelXP, premiumLocked }: Props) {
  // Animate leaves based on level (1-5 leaves), green color.
  const leaves = Math.min(level, 10);
  return (
    <View style={styles.root}>
      <View style={styles.treeBase}>
        <Text style={{fontSize:50}}>🌲</Text>
      </View>
      <View style={styles.leavesRow}>
        {Array.from({length: leaves}).map((_, i) => (
          <Text key={i} style={styles.leaf}>🍃</Text>
        ))}
      </View>
      <Text style={styles.levelText}>Level {level} • Next: {nextLevelXP} XP</Text>
      {premiumLocked && (<View style={styles.locked}><Text>Premium Feature 🔒</Text></View>)}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { width:210, height:210, borderRadius:16, backgroundColor:theme.colors.background, alignItems:'center', marginBottom:10, elevation:2, justifyContent:'center', position:'relative' },
  treeBase: { alignItems:'center', marginTop:12 },
  leavesRow: { flexDirection:'row', justifyContent:'center', marginTop:4, flexWrap:'wrap' },
  leaf: { fontSize:32, margin:2 },
  levelText: { color:theme.colors.textPrimary, fontSize:17, fontWeight:'500', textAlign:'center', marginTop:10 },
  locked: { position:'absolute', top:0, left:0, width:'100%', height:'100%', backgroundColor:'rgba(100,100,150,0.25)', justifyContent:'center', alignItems:'center', borderRadius:16 }
});