import FeatureGatingService from '../services/featureGating.service';

async function runTests() {
  const freeUserId = 'test-free-user-id';
  const premiumUserId = 'test-premium-user-id';

  // Free user tests
  console.log('Testing free tier user restrictions...');
  const canCreateHabitFree = await FeatureGatingService.checkHabitLimit(freeUserId);
  console.log(`Can create habit (free user): ${canCreateHabitFree} (expect false if 3 habits reached)`);

  const canBinauralFree = await FeatureGatingService.checkBinauralLimit(freeUserId);
  console.log(`Can start binaural session (free user): ${canBinauralFree} (expect false if 5 sessions/week reached)`);

  const socialAccessFree = await FeatureGatingService.canAccessSocial(freeUserId);
  console.log(`Can access social (free user): ${socialAccessFree} (expect false)`);

  const appleWatchFree = await FeatureGatingService.canUseAppleWatch(freeUserId);
  console.log(`Can use Apple Watch (free user): ${appleWatchFree} (expect false)`);

  // Premium user tests
  console.log('Testing premium tier user unrestricted access...');
  const canCreateHabitPremium = await FeatureGatingService.checkHabitLimit(premiumUserId);
  console.log(`Can create habit (premium user): ${canCreateHabitPremium} (expect true)`);

  const canBinauralPremium = await FeatureGatingService.checkBinauralLimit(premiumUserId);
  console.log(`Can start binaural session (premium user): ${canBinauralPremium} (expect true)`);

  const socialAccessPremium = await FeatureGatingService.canAccessSocial(premiumUserId);
  console.log(`Can access social (premium user): ${socialAccessPremium} (expect true)`);

  const appleWatchPremium = await FeatureGatingService.canUseAppleWatch(premiumUserId);
  console.log(`Can use Apple Watch (premium user): ${appleWatchPremium} (expect true)`);

  // Exit
  process.exit(0);
}

runTests();