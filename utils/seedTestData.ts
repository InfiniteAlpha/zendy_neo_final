// Seed 15 test meditation sessions for QA, by category (3 per)
// Run: npx ts-node utils/seedTestData.ts
import fs from 'fs';
import path from 'path';

const categories = [
  { key: 'focus', label: 'Focus', hz: [14, 18, 30], type: 'beta' },
  { key: 'sleep', label: 'Sleep', hz: [0.5, 2, 3.8], type: 'delta' },
  { key: 'healing', label: 'Healing', hz: [8, 10, 12], type: 'alpha' },
  { key: 'meditation', label: 'Meditation', hz: [4, 6, 8], type: 'theta' },
  { key: 'custom', label: 'Custom', hz: [5, 15, 25], type: 'mixed' },
];

const sessions = [];
let id = 1;
for (const cat of categories) {
  for (let i = 0; i < 3; i++) {
    sessions.push({
      id: `TEST_${id}`,
      title: `TEST_${cat.label} session #${i+1}`,
      description: `Test session for ${cat.label} with ${cat.type} waves (${cat.hz[i]} Hz).`,
      duration: 600 + i*300, // 10-15 min
      category: cat.key,
      type: cat.type,
      binauralCategory: cat.key,
      binauralHz: cat.hz[i],
      isOfflineDownloadable: true,
      createdAt: new Date().toISOString(),
      audioUrl: `https://zendy.mock.audio/${cat.key}_${cat.type}${i+1}.mp3`
    });
    id++;
  }
}

const seedPath = path.join(__dirname, 'test_meditation_seed.json');
fs.writeFileSync(seedPath, JSON.stringify(sessions, null, 2));
console.log('✅ 15 test meditation sessions generated at', seedPath);