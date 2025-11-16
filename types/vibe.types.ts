// Vibe check type interfaces

export interface VibeCheckInput {
  energy: number;    // 1-10
  stress: number;    // 1-10
  mood: string;      // emoji string
  timestamp: string; // ISO format
  sessionId?: string;
}