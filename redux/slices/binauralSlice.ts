import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Session {
  category: string;
  duration: number;
  intensity: number;
  tier: string;
  startTime: number;
  playbackState: string;
}

interface BinauralState {
  currentSession?: Session;
  playbackState: string;
  currentTime: number;
  duration: number;
  volume: number;
  selectedCategory: string;
  sessionHistory: Session[];
}

const initialState: BinauralState = {
  playbackState: 'stopped',
  currentTime: 0,
  duration: 30,
  volume: 1,
  selectedCategory: 'focus',
  sessionHistory: []
};

export const binauralSlice = createSlice({
  name: 'binaural',
  initialState,
  reducers: {
    selectCategory(state, action: PayloadAction<string>) {
      state.selectedCategory = action.payload;
      state.playbackState = 'stopped';
      state.currentTime = 0;
    },
    startSession(state, action: PayloadAction<Session>) {
      state.currentSession = action.payload;
      state.playbackState = 'playing';
      state.currentTime = 0;
    },
    pauseSession(state) {
      state.playbackState = 'paused';
    },
    stopSession(state) {
      state.playbackState = 'stopped';
      state.currentSession = undefined;
      state.currentTime = 0;
    },
    updateTime(state, action: PayloadAction<number>) {
      state.currentTime = action.payload;
    },
    updateVolume(state, action: PayloadAction<number>) {
      state.volume = action.payload;
    },
    addSessionHistory(state, action: PayloadAction<Session>) {
      state.sessionHistory.unshift(action.payload);
      state.sessionHistory = state.sessionHistory.slice(0, 10);
    },
  }
});

export const {
  selectCategory, startSession, pauseSession, stopSession,
  updateTime, updateVolume, addSessionHistory
} = binauralSlice.actions;
export default binauralSlice.reducer;