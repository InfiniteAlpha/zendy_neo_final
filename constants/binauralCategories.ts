// Binaural beat categories metadata for Zendy wellness app

import { BinauralCategory, BinauralCategoryEnum } from '../types/binaural.types';

export const binauralCategories: Record<BinauralCategoryEnum, BinauralCategory> = {
  focus: {
    id: 'focus',
    name: 'Focus',
    description: 'Beta Waves (14-30Hz) for concentration and productivity.',
    minHz: 14,
    maxHz: 30,
    color: '#4A90E2',
    icon: 'flash-outline',
    example: 'Best used for work, study, or analytical tasks.',
    defaultIntensity: 80,
  },
  sleep: {
    id: 'sleep',
    name: 'Sleep',
    description: 'Delta Waves (0.5-4Hz) for deep sleep and recovery.',
    minHz: 0.5,
    maxHz: 4,
    color: '#6C8FAF',
    icon: 'moon-outline',
    example: 'Use at night before bed or for naps.',
    defaultIntensity: 50,
  },
  healing: {
    id: 'healing',
    name: 'Healing',
    description: 'Alpha Waves (8-12Hz) for relaxation and recovery.',
    minHz: 8,
    maxHz: 12,
    color: '#82B366',
    icon: 'leaf-outline',
    example: 'Great for post-workout, yoga, or stress relief.',
    defaultIntensity: 70,
  },
  meditation: {
    id: 'meditation',
    name: 'Meditation',
    description: 'Theta Waves (4-8Hz) for deep meditation and trance states.',
    minHz: 4,
    maxHz: 8,
    color: '#9E7BB7',
    icon: 'yin-yang',
    example: 'For breathwork, mindfulness, and calming practices.',
    defaultIntensity: 60,
  },
  custom: {
    id: 'custom',
    name: 'Custom Mixer',
    description: 'Mix and layer beats for your own experience.',
    minHz: 0.5,
    maxHz: 30,
    color: '#F5A623',
    icon: 'settings-outline',
    example: 'Combine rain, white noise, or select favorite frequencies.',
    defaultIntensity: 50,
  }
};