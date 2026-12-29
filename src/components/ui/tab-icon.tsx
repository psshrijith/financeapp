import { useEffect } from 'react';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { TAB_ICONS } from './constants';
import { usePalette } from './theme-scope';
import { TabIconProps } from './types';

/** The bottom bar icons, all drawn in one line style. The open tab gets the theme color with a soft fill and grows a little. */
export function TabIcon({ name, isActive }: TabIconProps) {
  const palette = usePalette();
  const color = isActive ? palette.spend : palette.muted;
  const { shape, detail } = TAB_ICONS[name];
  const scale = useSharedValue(1);

  useEffect(() => {
    scale.set(withSpring(isActive ? 1.12 : 1, { damping: 9, stiffness: 220 }));
  }, [scale, isActive]);

  const grow = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));

  return (
    <Animated.View style={grow}>
      <Svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <Path d={shape} fill={isActive ? color : 'none'} fillOpacity={0.2} />
        <Path d={detail} />
      </Svg>
    </Animated.View>
  );
}
