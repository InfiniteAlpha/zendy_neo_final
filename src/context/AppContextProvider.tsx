import React, { useState } from 'react';
import { AppContext, defaultAppContext } from './AppContext';
import { mockHabits } from '../constants/mockData';

export const AppContextProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [habits, setHabits] = useState(mockHabits);
  return (
    <AppContext.Provider value={{
      ...defaultAppContext,
      habits,
    }}>
      {children}
    </AppContext.Provider>
  );
};