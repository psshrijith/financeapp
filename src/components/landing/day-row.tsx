import { useEffect } from 'react';
import { Pressable, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { formatMoney } from '@/utils/money';
import { usePalette } from '../ui/theme-scope';
import { Txt } from '../ui/txt';
import { DayIcon } from './day-icon';
import { categoryName } from './transaction-row';
import { DayRowProps } from './types';

/** One day with several transactions, as a single line. Tap it to show or hide them. */
export function DayRow({ group, isOpen, isHidden = false, onToggle }: DayRowProps) {
  const palette = usePalette();
  const turn = useSharedValue(isOpen ? 1 : 0);

  useEffect(() => {
    turn.set(withTiming(isOpen ? 1 : 0, { duration: 200 }));
  }, [turn, isOpen]);

  const arrow = useAnimatedStyle(() => ({ transform: [{ rotate: `${turn.get() * 180}deg` }] }));

  const categories = [...new Set(group.items.map(categoryName))].join(', ');
  // A day with only income has no spending to show.
  const isIncomeOnly = group.items.every((t) => t.type === 'income');
  const amount = isIncomeOnly ? `+${formatMoney(group.income)}` : formatMoney(group.spent);
  const shown = isHidden ? '₹••••' : amount;

  return (
    <Pressable
      onPress={() => onToggle(group.dateLabel)}
      accessibilityRole="button"
      accessibilityLabel={`${group.dateLabel}, ${group.items.length} transactions, ${shown}`}
      accessibilityState={{ expanded: isOpen }}
      className="min-h-[62px] flex-row items-center gap-3 border-b border-line/60 py-2.5 active:opacity-60">
      <DayIcon items={group.items} />
      <View className="min-w-0 flex-1">
        <Txt variant="strong" numberOfLines={1}>{group.dateLabel}</Txt>
        <Txt variant="small" tone="muted" numberOfLines={1}>{categories}</Txt>
      </View>
      <Txt variant="strong" tone={isIncomeOnly ? 'positive' : 'ink'}>{shown}</Txt>
      <Animated.View style={arrow}>
        <Ionicons name="chevron-down" size={16} color={palette.muted} />
      </Animated.View>
    </Pressable>
  );
}
