import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import socialCirclesService from '../../services/socialCircles.service';
import RealtimeSyncService from '../../services/realtimeSync.service';

type Circle = {
  id: string;
  name: string;
  description?: string;
  member_count: number;
  active_challenge?: string;
};

const ZenCirclesScreen: React.FC = () => {
  const navigation = useNavigation();
  const [circles, setCircles] = useState<Circle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch user circles on mount
  const fetchCircles = useCallback(async () => {
    setLoading(true);
    try {
      // TODO: replace with actual userId from auth context or props
      const userId = 'current-user-id-placeholder';
      const fetchedCircles = await socialCirclesService.getCircles(userId);
      setCircles(fetchedCircles);
      setError(null);
    } catch (err: any) {
      setError('Failed to load circles. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCircles();

    // Setup realtime subscription for user's circles
    // TODO: replace 'current-user-id-placeholder' with real userId
    const userId = 'current-user-id-placeholder';
    const subscription = RealtimeSyncService.subscribeToCircles(userId, (payload) => {
      const updatedCircle = payload.new || payload.old;
      setCircles((prevCircles) => {
        const filtered = prevCircles.filter(c => c.id !== updatedCircle.id);
        return [...filtered, updatedCircle];
      });
    });

    return () => {
      RealtimeSyncService.unsubscribe(subscription);
    };
  }, [fetchCircles]);

  function onCirclePress(circleId: string) {
    navigation.navigate('CircleDetailScreen', { circleId });
  }

  function onCreateCircle() {
    navigation.navigate('CreateCircleScreen');
  }

  function onInvitePress(circleId: string) {
    Alert.alert("Invite Members", `Invite your friends to circle ${circleId} via email or QR code sharing.`);
    // Actual invite modal implementation would be more complex
  }

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#00aaff" />
        <Text>Loading your circles...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity onPress={fetchCircles} style={styles.retryButton}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (circles.length === 0) {
    return (
      <View style={styles.centered}>
        <Text>You are not a member of any Zen Circles yet.</Text>
        <TouchableOpacity onPress={onCreateCircle} style={styles.createButton}>
          <Text style={styles.createButtonText}>Create Your First Circle</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const renderCircle = ({ item }: { item: Circle }) => (
    <TouchableOpacity style={styles.card} onPress={() => onCirclePress(item.id)}>
      <View style={styles.cardHeader}>
        <Text style={styles.circleName}>{item.name}</Text>
        <TouchableOpacity onPress={() => onInvitePress(item.id)} style={styles.inviteButton}>
          <Text style={styles.inviteText}>Invite</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.circleDescription}>{item.description || 'No description yet'}</Text>
      <Text style={styles.memberCount}>{item.member_count} member{item.member_count !== 1 ? 's' : ''}</Text>
      {item.active_challenge && <Text style={styles.activeChallenge}>Active Challenge: {item.active_challenge}</Text>}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={circles}
        keyExtractor={(item) => item.id}
        renderItem={renderCircle}
        contentContainerStyle={styles.listContainer}
      />
      <TouchableOpacity style={styles.createButtonFloating} onPress={onCreateCircle}>
        <Text style={styles.createButtonTextFloating}>Create New Circle</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 12, paddingTop: 16, backgroundColor: '#f0f8ff' },
  listContainer: { paddingBottom: 80 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  errorText: { color: 'red', marginBottom: 12 },
  retryButton: { backgroundColor: '#00aaff', padding: 10, borderRadius: 6 },
  retryText: { color: '#fff', fontWeight: 'bold' },
  createButton: { marginTop: 20, backgroundColor: '#00aaff', paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8 },
  createButtonText: { color: '#fff', fontWeight: 'bold' },
  card: { backgroundColor: '#fff', borderRadius: 8, padding: 16, marginBottom: 12, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 5, elevation: 3 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  circleName: { fontWeight: 'bold', fontSize: 18 },
  inviteButton: { backgroundColor: '#00aaff', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 6 },
  inviteText: { color: '#fff' },
  circleDescription: { marginTop: 8, color: '#555' },
  memberCount: { marginTop: 6, color: '#888', fontStyle: 'italic' },
  activeChallenge: { marginTop: 6, color: '#0077cc', fontWeight: '600' },
  createButtonFloating: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#00aaff',
    borderRadius: 30,
    paddingVertical: 14,
    paddingHorizontal: 18,
    elevation: 5,
  },
  createButtonTextFloating: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default ZenCirclesScreen;