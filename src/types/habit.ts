export interface Habit {
  id: string;
  userId: string;
  title: string;
  description: string;
  targetCount: number;
  currentStreak: number;
  lastCompletedDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface HabitCardProps {
  habit: Habit;
  onCheckoff: (habitId: string) => void;
}