// GamificationService for Zendy Meditation Module
import { UserGamificationState, XPTransaction, ActivityType, Badge, UserQuestProgress } from '../types/gamification.types';

const LEVEL_XP_STEP = 100;
let gamificationState: UserGamificationState = {
  userId: 'mockUserId',
  totalXP: 0,
  totalCoins: 0,
  xpHistory: [],
  level: 1,
  currentBadgeIds: [],
  currentQuests: []
};
const eventListeners: ((state: UserGamificationState, event: string) => void)[] = [];

function addXP(amount: number, activity: ActivityType) {
  if (amount < 0) throw new Error('XP cannot be negative');
  gamificationState.totalXP += amount;
  gamificationState.xpHistory.push({ activity, amount, timestamp: new Date().toISOString(), label: activity });
  if (activity === 'habit') gamificationState.totalCoins += Math.floor(amount/2);
  else if (activity === 'meditation') gamificationState.totalCoins += Math.floor(amount/3);
  const prevLevel = gamificationState.level;
  gamificationState.level = getLevel(gamificationState.totalXP);
  if (gamificationState.level > prevLevel) broadcastEvent('level_up');
  // Badge unlocks
  checkBadgeUnlocks(activity);
  broadcastEvent('xp_added');
  return gamificationState.level;
}

function addCoins(amount: number) {
  if (amount < 0) throw new Error('Coins cannot be negative');
  gamificationState.totalCoins += amount;
  broadcastEvent('coins_added');
}

function getLevel(xp: number) {
  return Math.floor(xp / LEVEL_XP_STEP) + 1;
}

function getLevelProgress(xp: number) {
  const level = getLevel(xp);
  const nextLevelXp = level * LEVEL_XP_STEP;
  return { level, xpToNext: nextLevelXp - xp, nextLevelXp };
}

function checkBadgeUnlocks(activity: ActivityType) {
  // Example: unlock once for 7 habits, for 10 meditations, for 500 total XP.
  if (activity === 'habit') {
    const habitCount = gamificationState.xpHistory.filter(tx => tx.activity === 'habit').length;
    if (habitCount == 7 && !gamificationState.currentBadgeIds.includes('7d_streak')) {
      gamificationState.currentBadgeIds.push('7d_streak'); broadcastEvent('badge_unlock');
    }
  }
  if (activity === 'meditation') {
    const medCount = gamificationState.xpHistory.filter(tx => tx.activity === 'meditation').length;
    if (medCount == 10 && !gamificationState.currentBadgeIds.includes('10_meditations')) {
      gamificationState.currentBadgeIds.push('10_meditations'); broadcastEvent('badge_unlock');
    }
  }
  if (gamificationState.totalXP >= 500 && !gamificationState.currentBadgeIds.includes('500_xp')) {
    gamificationState.currentBadgeIds.push('500_xp'); broadcastEvent('badge_unlock');
  }
}

function subscribeGamificationEvents(listener: (state: UserGamificationState, event: string) => void) {
  eventListeners.push(listener);
}

function broadcastEvent(event: string) {
  eventListeners.forEach(cb => cb(gamificationState, event));
}

// Example usage/test:
function testGamificationService() {
  addXP(50, 'habit'); addXP(30, 'meditation'); addXP(10, 'habit');
  addCoins(5); addXP(100, 'meditation');
  console.log('Current level:', getLevel(gamificationState.totalXP));
  console.log('Coins:', gamificationState.totalCoins);
  console.log('Progress:', getLevelProgress(gamificationState.totalXP));
  console.log('Badges:', gamificationState.currentBadgeIds);
}
testGamificationService();

export {
  addXP,
  addCoins,
  getLevel,
  getLevelProgress,
  subscribeGamificationEvents,
  gamificationState,
  LEVEL_XP_STEP
};