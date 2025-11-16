import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import socialCirclesService from '../../services/socialCircles.service';
import RealtimeSyncService from '../../services/realtimeSync.service';

const DashboardScreen: React.FC = () => {
  const [userId, setUserId] = React.useState<string>('current-user-id-placeholder'); // Replace with auth user id
  const [circles, setCircles] = React.useState<any[]>([]);
  const [activeAchievements, setActiveAchievements] = React.useState<string[]>([]);
  const [groupStreak, setGroupStreak] = React.useState<number | null>(null);

  useEffect(() => {
    async function fetchUserCircles() {
      try {
        const userCircles = await socialCirclesService.getCircles(userId);
        setCircles(userCircles);

        // Fetch achievements for each circle (aggregate)
        let achievements: string[] = [];
        for (const circle of userCircles) {
          const details = await socialCirclesService.getCircleDetails(circle.id);
          if (details.achievements && details.achievements.length > 0) {
            achievements = achievements.concat(details.achievements.map((a: any) => a.name));
          }
        }
        setActiveAchievements(achievements);

        // Calculate combined group streak (simplified example)
        const streak = userCircles.reduce((acc, c) => acc + (c.group_streak_count || 0), 0);
        setGroupStreak(streak);
      } catch (error) {
        console.warn('Failed to fetch circle achievements:', error);
      }
    }

    fetchUserCircles();

    // Setup realtime subscription for user circles achievements
    const subscription = RealtimeSyncService.subscribeToCircles(userId, (payload) => {
      Alert.alert('Circle Achievement Unlocked!', 'A circle you participate in just reached a milestone!');
      // Optionally update achievements state here
    });

    return () => {
      RealtimeSyncService.unsubscribe(subscription);
    };
  }, [userId]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      {activeAchievements.length > 0 && (
        <View style={styles.achievementBanner}>
          <Text style={styles.achievementText}>Circle Achievements Unlocked:</Text>
          {activeAchievements.map((achievement, index) => (
            <Text key={index} style={styles.achievementName}>- {achievement}</Text>
          ))}
        </View>
      )}
      {groupStreak !== null && (
        <Text style={styles.groupStreak}>
          Group Streak Progress: {groupStreak} completions
        </Text>
      )}
      {/* Existing dashboard content would go here */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f0f8ff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 12 },
  achievementBanner: {
    backgroundColor: '#00aaff',
    padding: 14,
    borderRadius: 8,
    marginBottom: 12,
  },
  achievementText: {
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 6,
  },
  achievementName: {
    color: '#d0f0ff',
    fontSize: 14,
  },
  groupStreak: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0077cc',
    marginBottom: 20,
  },
});

export default DashboardScreen;