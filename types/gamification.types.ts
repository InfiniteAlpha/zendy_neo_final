// Gamification Types: XP, coins, badges, quests, events

export type ActivityType = 'habit' | 'meditation' | 'quest' | 'bonus';

export interface XPTransaction {
  activity: ActivityType;
  amount: number;
  timestamp: string;
  label?: string;
}

export interface UserGamificationState {
  userId: string;
  totalXP: number;
  totalCoins: number;
  xpHistory: XPTransaction[];
  level: number;
  currentBadgeIds: string[];
  currentQuests: UserQuestProgress[];
}

export interface Badge {
  badgeId: string;
  name: string;
  description: string;
  badgeType: string;
  unlockedAt?: string;
}

export interface UserBadge {
  userId: string;
  badgeId: string;
  unlockedAt: string;
  badgeMetadata?: any;
}

export interface Quest {
  questId: string;
  name: string;
  description: string;
  targetCount: number;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface UserQuestProgress {
  userId: string;
  questId: string;
  progressCount: number;
  completedAt?: string;
}