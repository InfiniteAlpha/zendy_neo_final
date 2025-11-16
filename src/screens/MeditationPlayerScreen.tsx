// MeditationPlayerScreen.tsx – Zendy Wellness App Cycle 10
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Slider, ActivityIndicator, Alert } from 'react-native';
import theme from '../theme/theme';
import { MeditationSession, OfflineMeditation } from '../../types/meditation.types';
import { AudioPlayerService } from '../../services/audioPlayer.service';
import { getOfflineMeditations, syncMeditationProgress } from '../../services/meditationService';
import { awardXP } from '../../services/gamificationService';

type Props = {
  route: {
    params: {
      session: MeditationSession;
    };
  };
  navigation: any;
};

export default function MeditationPlayerScreen(props: Props) {
  const session: MeditationSession = props.route.params.session;
  const [offline, setOffline] = useState<OfflineMeditation | null>(null);
  const [loading, setLoading] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [intensity, setIntensity] = useState(1);
  const [elapsed, setElapsed] = useState(0);
  const [complete, setComplete] = useState(false);
  const [showXpMsg, setShowXpMsg] = useState(false);

  useEffect(() => {
    // Check if session is in offline cache
    getOfflineMeditations().then(list => {
      const media = list.find(x => x.sessionId === session.id);
      setOffline(media || null);
      setLoading(false);
    });
    // Cleanup on unmount
    return () => {
      AudioPlayerService.stopAll && AudioPlayerService.stopAll();
    };
  }, []);

  const handlePlay = async () => {
    setPlaying(true);
    setShowXpMsg(false);

    try {
      const player = new AudioPlayerService();
      await player.init();
      await player.load(session.audioUrl, intensity); // If offline, use local audio
      player.onProgress = sec => setElapsed(sec);
      player.onComplete = async () => {
        setComplete(true);
        setPlaying(false);
        setShowXpMsg(true);
        // Award XP proportional to session duration
        const awarded = awardXP('mockUserId', 'meditation', Math.round(session.duration / 5));
        setTimeout(() => setShowXpMsg(false), 2500);
        // Sync progress to DB (placeholder)
        await syncMeditationProgress({
          userId: 'mockUserId',
          sessionId: session.id,
          completionDate: new Date().toISOString(),
          durationListened: session.duration,
          moodPre: '',
          moodPost: '',
        });
      };

      if (offline) await player.loadAndPlay(offline.localAudioPath, intensity);
      else await player.loadAndPlay(session.audioUrl, intensity);

    } catch (err) {
      setPlaying(false);
      Alert.alert('Error', 'Could not play meditation audio. Try again.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{session.title}</Text>
      <Text style={styles.detail}>{session.description}</Text>
      <Text style={styles.detail}>
        {`${Math.round(session.duration / 60)} min • ${session.binauralCategory} • ${session.type}`}
      </Text>
      <Text style={styles.hz}>Binaural Hz: {session.binauralHz || 'N/A'}</Text>
      <View style={styles.row}>
        <Text>Intensity:</Text>
        <Slider
          style={{ width: 180 }}
          minimumValue={0.5}
          maximumValue={1.5}
          value={intensity}
          onValueChange={setIntensity}
          step={0.05}
          minimumTrackTintColor={theme.colors.primary}
        />
        <Text>{intensity.toFixed(2)}x</Text>
      </View>
      <Text style={styles.offline}>
        {offline ? 'Offline ✓' : 'Online'}
      </Text>
      <View style={styles.timerRow}>
        <Text>Elapsed: {Math.round(elapsed)}s</Text>
        <Text>Remaining: {Math.round(session.duration - elapsed)}s</Text>
      </View>
      <TouchableOpacity style={styles.playBtn} onPress={handlePlay} disabled={playing || loading}>
        {playing ? <ActivityIndicator color="#fff" /> : <Text style={styles.playText}>{complete ? 'Replay' : 'Play'}</Text>}
      </TouchableOpacity>
      {showXpMsg && (
        <View style={styles.xpMsg}>
          <Text style={{color: '#fff'}}>Session completed! +{Math.round(session.duration/5)} XP</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background, padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 8, color: theme.colors.primary },
  detail: { fontSize: 15, color: theme.colors.textPrimary, marginVertical: 2 },
  hz: { fontSize: 14, color: theme.colors.success, marginBottom: 8 },
  row: { flexDirection: 'row', alignItems: 'center', marginVertical: 8 },
  offline: { fontSize: 14, color: theme.colors.textSecondary, marginBottom: 8 },
  timerRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  playBtn: { backgroundColor: theme.colors.primary, padding: 14, borderRadius: 10, alignItems: 'center', marginTop: 16 },
  playText: { color: '#fff', fontSize: 17, fontWeight: '500' },
  xpMsg: { backgroundColor: theme.colors.success, padding: 12, borderRadius: 12, alignItems: 'center', marginTop: 18 }
});