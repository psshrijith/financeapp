import { useEffect } from 'react';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withRepeat, withTiming } from 'react-native-reanimated';
import { BUBBLES, WAVE_HEIGHT } from './constants';
import { BubbleProps } from './types';

function Bubble({ left, size, seconds, delay, depth }: BubbleProps) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.set(withDelay(delay * 1000, withRepeat(withTiming(1, { duration: seconds * 1000, easing: Easing.linear }), -1)));
  }, [progress, seconds, delay]);

  // Rises from the bottom of the water to just under the waves, fading in and out on the way.
  const rise = useAnimatedStyle(() => ({
    opacity: Math.sin(progress.get() * Math.PI) * 0.35,
    transform: [{ translateY: depth + (WAVE_HEIGHT - depth) * progress.get() }],
  }));

  return (
    <Animated.View
      style={[{ position: 'absolute', top: 0, left, width: size, height: size, borderRadius: size, backgroundColor: '#FFFFFF' }, rise]}
    />
  );
}

export function Bubbles({ depth }: { depth: number }) {
  // With almost no water left there is no room for bubbles.
  if (depth < WAVE_HEIGHT * 2) return null;
  return BUBBLES.map((bubble) => <Bubble key={bubble.left} {...bubble} depth={depth} />);
}
