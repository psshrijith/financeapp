import { Pressable } from 'react-native';
import { BUTTON_KINDS } from './constants';
import { Txt } from './txt';
import { ButtonProps } from './types';

export function Button({ label, onPress, kind = 'primary' }: ButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      className={`min-h-[52px] items-center justify-center rounded-2xl px-5 active:opacity-80 ${BUTTON_KINDS[kind].box}`}>
      <Txt variant="strong" tone={BUTTON_KINDS[kind].tone}>{label}</Txt>
    </Pressable>
  );
}

/** A text-only action, for the end of a heading or a row. */
export function TextButton({ label, onPress }: { label: string; onPress?: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" hitSlop={12} className="active:opacity-60">
      <Txt variant="strong" tone="link">{label}</Txt>
    </Pressable>
  );
}
