// Gamification XP/Badge/Quest config for Zendy

export const XP_VALUES = {
  habit: 10,
  meditation_short: 20,
  meditation_medium: 30,
  meditation_long: 50,
  quest_complete: 75,
  bonus: 25,
};

export const BADGE_DEFS = [
  { badgeId: '7d_streak', name: '7-Day Streak', description: 'Complete habits 7 days in a row', badgeType: 'streak' },
  { badgeId: '10_meditations', name: 'Meditation Master', description: 'Complete 10 meditations', badgeType: 'completion' },
  { badgeId: '500_xp', name: 'Zen Tree Full Bloom', description: 'Earn 500 XP', badgeType: 'xp' },
];

export const QUEST_DEFS = [
  { questId: 'weekly_habits', name: 'Weekly Warrior', description: 'Complete 15 habits in a week', targetCount: 15, difficulty: 'easy' },
  { questId: 'meditation_consistent', name: 'Mindful Maven', description: 'Meditate 7 days in a row', targetCount: 7, difficulty: 'medium' },
];