// Hook for UI gating logic for free tier

import { useState, useEffect } from 'react';
import { canPlayFreeTierSession } from '../services/binauralTierGating.service';

export default function useFreemiumGating(user_id: string) {
  const [allowed, setAllowed] = useState(true);
  const [remaining, setRemaining] = useState(5);

  useEffect(() => {
    async function check() {
      const result = await canPlayFreeTierSession(user_id);
      setAllowed(result.allowed);
      setRemaining(result.remaining);
    }
    check();
  }, [user_id]);

  return { allowed, remaining };
}