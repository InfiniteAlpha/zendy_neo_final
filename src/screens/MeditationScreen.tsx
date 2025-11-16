import React from 'react';
import { SafeAreaView, Text, StyleSheet } from 'react-native';
import { theme } from '../theme/theme';

export default function MeditationScreen() {
return (
<SafeAreaView style={styles.container}>
<Text style={[theme.typography.heading, styles.text]}>Meditation Library (Stub)</Text>
</SafeAreaView>
);
}

const styles = StyleSheet.create({
container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: theme.colors.backgroundLight },
text: { ...theme.typography.heading, color: theme.colors.secondaryGreen },
});
