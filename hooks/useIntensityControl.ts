import { useCallback } from 'react';

// Debounce wrapper for slider value changes (e.g., setVolume)
export default function useIntensityControl(onChange: (value: number) => void) {
  let lastTimeout: NodeJS.Timeout | null = null;
  const debounced = useCallback((value: number) => {
    if (lastTimeout) clearTimeout(lastTimeout);
    lastTimeout = setTimeout(() => onChange(value), 100);
  }, [onChange]);
  return debounced;
}