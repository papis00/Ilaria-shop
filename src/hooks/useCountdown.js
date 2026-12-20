import { useEffect, useState } from 'react';

// Compte à rebours jusqu'à `target` (timestamp en ms). Renvoie { hours, minutes, seconds, done }.
export function useCountdown(target) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id); // sans ceci : un minuteur de plus à chaque montage
  }, []);

  const remaining = Math.max(0, target - now);
  return {
    hours: Math.floor(remaining / 3_600_000),
    minutes: Math.floor((remaining % 3_600_000) / 60_000),
    seconds: Math.floor((remaining % 60_000) / 1000),
    done: remaining === 0,
  };
}
