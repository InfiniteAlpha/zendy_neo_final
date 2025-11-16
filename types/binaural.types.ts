// Types for binaural beat categories and their metadata

export type BinauralCategoryEnum = 'focus' | 'sleep' | 'healing' | 'meditation' | 'custom';

export interface BinauralCategory {
  id: BinauralCategoryEnum;
  name: string;
  description: string;
  minHz: number;
  maxHz: number;
  color: string;
  icon: string;
  example: string;
  defaultIntensity?: number;
}