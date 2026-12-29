import { useEffect } from 'react';
import { useWindowDimensions, View } from 'react-native';
import Animated, {
  Easing, useAnimatedStyle, useSharedValue, withRepeat, withSequence, withSpring, withTiming,
} from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { Bubbles } from './bubbles';
import { WAVE_HEIGHT, WAVE_PATH } from './constants';
import { WaterProps, WaveProps } from './types';

/** One wave with solid water under it. It is twice the screen's width, so it can slide and repeat with no gap. */
function Wave({ color, opacity, seconds, startAt, swell }: WaveProps) {
  const { width } = useWindowDimensions();
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.set(withRepeat(withTiming(1, { duration: seconds * 1000, easing: Easing.linear }), -1));
  }, [progress, seconds]);

  const slide = useAnimatedStyle(() => ({ transform: [{ translateX: -width * ((progress.get() + startAt) % 1) }] }));
  const stretch = useAnimatedStyle(() => ({ transform: [{ scaleY: swell.get() }] }));

  return (
    <Animated.View style={[{ position: 'absolute', top: 0, bottom: 0, left: 0, width: width * 2, opacity }, slide]}>
      {/* Stretches upwards from the water, so a splash makes taller waves. */}
      <Animated.View style={[{ height: WAVE_HEIGHT, transformOrigin: 'bottom' }, stretch]}>
        <Svg width={width * 2} height={WAVE_HEIGHT} viewBox={`0 0 200 ${WAVE_HEIGHT}`} preserveAspectRatio="none">
          <Path d={WAVE_PATH} fill={color} />
        </Svg>
      </Animated.View>
      {/* Overlaps by 1px so no line shows between the wave and the water. */}
      <View style={{ flex: 1, marginTop: -1, backgroundColor: color }} />
    </Animated.View>
  );
}

/**
 * Water that fills its parent up to `level`, from 0 (empty) to 1 (full).
 * It splashes when the level changes, or when `splashes` goes up.
 */
export function Water({ level, height, color, splashes }: WaterProps) {
  const shown = useSharedValue(0);
  const swell = useSharedValue(1);

  useEffect(() => {
    shown.set(withTiming(level, { duration: 1400, easing: Easing.out(Easing.cubic) }));
  }, [shown, level]);

  useEffect(() => {
    swell.set(withSequence(withTiming(2.4, { duration: 220 }), withSpring(1, { damping: 5, stiffness: 40 })));
  }, [swell, level, splashes]);

  const rise = useAnimatedStyle(() => ({ transform: [{ translateY: height * (1 - shown.get()) }] }));

  return (
    <Animated.View style={[{ position: 'absolute', top: 0, left: 0, right: 0, height, pointerEvents: 'none' }, rise]}>
      <Wave color={color} opacity={0.45} seconds={11} startAt={0.4} swell={swell} />
      <Wave color={color} opacity={1} seconds={7} startAt={0} swell={swell} />
      <Bubbles depth={height * level} />
    </Animated.View>
  );
}
