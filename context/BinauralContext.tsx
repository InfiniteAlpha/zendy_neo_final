import React, { createContext, useContext, useState } from 'react';

const BinauralContext = createContext<any>(null);

export const useBinauralContext = () => useContext(BinauralContext);

export const BinauralProvider: React.FC<any> = ({ children }) => {
  const [state, setState] = useState({
    playbackState: 'stopped',
    currentTime: 0,
    duration: 30,
    volume: 1,
    selectedCategory: 'focus',
    sessionHistory: [],
  });

  return (
    <BinauralContext.Provider value={{ state, setState }}>
      {children}
    </BinauralContext.Provider>
  );
};