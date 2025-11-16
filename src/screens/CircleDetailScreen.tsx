import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import socialCirclesService from '../../services/socialCircles.service';

type Member = {
  id: string;
  username: string;
  avatar_url?: string;
};

type Challenge = {
  id: string;
  name: string;
  description?: string;
  progressPercent: number;
};

type PropsRoute = RouteProp<{ params: { circleId: string } }, 'params'>;

const CircleDetailScreen: React.FC = () => {
  const route = useRoute<PropsRoute>();
  const { circleId } = route.params;

  const [circleName, setCircleName] = useState('');
  const [circleDescription, setCircleDescription] = useState('');
  const [members, setMembers] = useState<Member[]>([]);
  const [sharedChallenges, setSharedChallenges] = useState<Challenge[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCircleDetails = useCallback(async () => {
    setLoading(true);
    try {
      const details = await socialCirclesService.getCircleDetails(circleId);
      setCircleName(details.name);
      setCircleDescription(details.description || '');
      setMembers(details.members || []);
      setSharedChallenges(details.sharedChallenges || []);
      setError(null);
    } catch (err: any) {
      setError('Failed to load circle details.');
    } finally {
      setLoading(false);
    }
  }, [circleId]);

  useEffect(() => {
    fetchCircleDetails();
  }, [fetchCircleDetails]);

  function onInviteMoreMembers() {
    Alert.alert('Invite Members', `Share invite link or QR code for circle ${circleName}.`);
    // Actual implementation would open a modal with sharing options
  }

  const renderMember = ({ item }: { item: Member }) => (
    <View style={styles.memberItem}>
      {item.avatar_url ? (
        <Image source={{ uri: item.avatar_url }} style={styles.avatar} />
      ) : (
        <View style={[styles.avatar, styles.avatarPlaceholder]}>
          <Text style={styles.avatarPlaceholderText}>{item.username[0].toUpperCase()}</Text>
        </View>
      )}
      <Text style={styles.memberUsername}>{item.username}</Text>
    </View>
  );

  const renderChallenge = ({ item }: { item: Challenge }) => (
    <View style={styles.challengeItem}>
      <Text style={styles.challengeName}>{item.name}</Text>
      <Text style={styles.challengeDescription}>{item.description || 'No description'}</Text>
      <View style={styles.progressBarContainer}>
        <View style={[styles.progressBar, { width: `${item.progressPercent}%` }]} />
      </View>
      <Text style={styles.progressPercent}>{item.progressPercent}% complete</Text>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#00aaff" />
        <Text>Loading circle details...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity onPress={fetchCircleDetails} style={styles.retryButton}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{circleName}</Text>
      <Text style={styles.description}>{circleDescription}</Text>
      <Text style={styles.sectionTitle}>Members</Text>
      <FlatList
        data={members}
        keyExtractor={(item) => item.id}
        renderItem={renderMember}
        horizontal
        style={styles.membersList}
        showsHorizontalScrollIndicator={false}
      />
      <Text style={styles.sectionTitle}>Shared Challenges</Text>
      <FlatList
        data={sharedChallenges}
        keyExtractor={(item) => item.id}
        renderItem={renderChallenge}
      />
      <TouchableOpacity style={styles.inviteButton} onPress={onInviteMoreMembers}>
        <Text style={styles.inviteButtonText}>Invite More Members</Text>
      </TouchableOpacity>
    </View>
  );
};

import { Image } from 'react-native';

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f0f8ff' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  errorText: { color: 'red', marginBottom: 12 },
  retryButton: { backgroundColor: '#00aaff', padding: 10, borderRadius: 6 },
  retryText: { color: '#fff', fontWeight: 'bold' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 4 },
  description: { fontSize: 16, marginBottom: 12, color: '#444' },
  sectionTitle: { fontSize: 20, fontWeight: '600', marginTop: 16, marginBottom: 8 },
  membersList: { marginBottom: 20 },
  memberItem: { marginRight: 10, alignItems: 'center' },
  avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#eee' },
  avatarPlaceholder: { justifyContent: 'center', alignItems: 'center', backgroundColor: '#bbb' },
  avatarPlaceholderText: { fontSize: 24, color: '#fff', fontWeight: 'bold' },
  memberUsername: { marginTop: 4, fontSize: 14 },
  challengeItem: { backgroundColor: '#fff', padding: 12, borderRadius: 8, marginBottom: 12, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
  challengeName: { fontWeight: 'bold', fontSize: 18, marginBottom: 4 },
  challengeDescription: { fontSize: 14, marginBottom: 8, color: '#555' },
  progressBarContainer: { height: 8, backgroundColor: '#ddd', borderRadius: 4, overflow: 'hidden', marginBottom: 4 },
  progressBar: { height: '100%', backgroundColor: '#00aaff' },
  progressPercent: { fontSize: 12, color: '#444' },
  inviteButton: { marginTop: 20, backgroundColor: '#00aaff', paddingVertical: 14, borderRadius: 6, alignItems: 'center' },
  inviteButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});

export default CircleDetailScreen;