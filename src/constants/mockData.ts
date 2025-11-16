import { Habit } from '../types/habit';

export const mockHabits: Habit[] = [
  {
    id: 'habit1',
    userId: 'mockuser',
    title: '10-min Walk',
    description: 'Take a brisk 10 minute walk today',
    targetCount: 1,
    currentStreak: 5,
    lastCompletedDate: '2023-11-07',
    createdAt: '2023-10-01',
    updatedAt: '2023-11-07',
  },
  {
    id: 'habit2',
    userId: 'mockuser',
    title: 'Hydrate Twice',
    description: 'Drink at least two full glasses of water today',
    targetCount: 2,
    currentStreak: 8,
    lastCompletedDate: '2023-11-07',
    createdAt: '2023-10-01',
    updatedAt: '2023-11-07',
  },
  {
    id: 'habit3',
    userId: 'mockuser',
    title: 'Journal',
    description: 'Write one journal entry',
    targetCount: 1,
    currentStreak: 2,
    lastCompletedDate: '2023-11-07',
    createdAt: '2023-10-02',
    updatedAt: '2023-11-07',
  },
];