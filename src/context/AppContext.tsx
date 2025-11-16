import React, { createContext } from 'react';
import { Habit } from '../types/habit';

export interface AppContextType {
  user: { id: string; name: string } | null;
  habits: Habit[];
  themeMode: 'light' | 'dark';
}
export const defaultAppContext: AppContextType = {
  user: { id: 'mockuser', name: 'Demo User' },
  habits: [],
  themeMode: 'light',
};

export const AppContext = createContext<AppContextType>(defaultAppContext);