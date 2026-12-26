import { StyleSheet, Text } from 'react-native';
import { TONES, VARIANTS } from './constants';
import { TxtProps } from './types';

/** All text in the app goes through here, so type sizes and colors stay consistent. */
export function Txt({ variant = 'body', tone = 'ink', className = '', style, ...props }: TxtProps) {
  return (
    <Text
      {...props}
      className={`${VARIANTS[variant]} ${TONES[tone]} ${className}`}
      // Must be one object, not an array: on web, NativeWind kept old class names on array styles.
      style={StyleSheet.flatten([{ fontVariant: ['tabular-nums'] }, style])}
    />
  );
}
