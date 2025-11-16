// Simple selectors for binaural Redux state

export const getPlaybackState = (state) => state.binaural.playbackState;
export const getCurrentSession = (state) => state.binaural.currentSession;
export const getSessionHistory = (state) => state.binaural.sessionHistory;