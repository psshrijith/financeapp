import Animated, { FadeInDown, LinearTransition } from 'react-native-reanimated';
import { RiseProps } from './types';

/** Slides its content in. A higher `order` starts a little later. In a list, it also moves to its new place smoothly. */
export function Rise({ order = 0, children }: RiseProps) {
  return (
    <Animated.View entering={FadeInDown.duration(350).delay(order * 60)} layout={LinearTransition.duration(250)}>
      {children}
    </Animated.View>
  );
}
