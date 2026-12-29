import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'react-native-reanimated';

/** Counts from the number on screen to `target` instead of jumping. */
export function useCountingNumber(target: number, duration = 1100): number {
  const isMotionReduced = useReducedMotion();
  const [shown, setShown] = useState(0);
  const latest = useRef(0);

  useEffect(() => {
    if (isMotionReduced) return;
    const from = latest.current;
    const startedAt = Date.now();
    let frame = 0;

    const step = () => {
      const progress = Math.min(1, (Date.now() - startedAt) / duration);
      const eased = 1 - (1 - progress) ** 3;
      latest.current = progress === 1 ? target : Math.round(from + (target - from) * eased);
      setShown(latest.current);
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, duration, isMotionReduced]);

  return isMotionReduced ? target : shown;
}
