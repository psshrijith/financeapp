import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePalette } from './theme-scope';
import { Txt } from './txt';
import { MoneyRowProps } from './types';

/** One line of money: a transaction or an account. */
export function MoneyRow({ emoji, title, detail, amount, tone = 'ink', onPress }: MoneyRowProps) {
  const palette = usePalette();
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={`${title}, ${detail}, ${amount}`}
      className="min-h-[62px] flex-row items-center gap-3 border-b border-line/60 py-2.5 active:opacity-60">
      <Txt className="w-7 text-center text-[20px] leading-[26px]">{emoji}</Txt>
      <View className="min-w-0 flex-1">
        <Txt variant="strong" numberOfLines={1}>{title}</Txt>
        <Txt variant="small" tone="muted" numberOfLines={1}>{detail}</Txt>
      </View>
      <Txt variant="strong" tone={tone}>{amount}</Txt>
      {onPress ? <Ionicons name="chevron-forward" size={16} color={palette.muted} /> : null}
    </Pressable>
  );
}
