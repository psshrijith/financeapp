import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useCountingNumber } from '@/hooks/use-counting-number';
import { formatMoney } from '@/utils/money';
import { BigNumber } from '../ui/big-number';
import { usePalette } from '../ui/theme-scope';
import { Txt } from '../ui/txt';
import { Water } from '../ui/water';
import { TANK_HEIGHT } from './constants';
import { OpeningQuote } from './opening-quote';
import { BudgetTankProps } from './types';

/** This month's budget as a tank of water. It starts full and drains as you spend. Tap it to splash. */
export function BudgetTank({ spent, budget, balance, isHidden, onToggleHidden, onEditBudget }: BudgetTankProps) {
  const insets = useSafeAreaInsets();
  const palette = usePalette();
  const [splashes, setSplashes] = useState(0);
  const height = TANK_HEIGHT + insets.top;
  const left = budget - spent;
  const counting = useCountingNumber(left);
  const isOver = left < 0;
  const show = (amount: number) => (isHidden ? '₹••••' : formatMoney(amount, { whole: true }));
  // A full tank stops below the top edge, so the wave can still be seen.
  const level = budget > 0 ? Math.max(0, left / budget) * 0.86 : 0;

  return (
    // Not a button for screen readers: the splash is only for fun, and the real buttons are inside.
    <Pressable accessible={false} focusable={false} onPress={() => setSplashes(splashes + 1)} className="overflow-hidden rounded-b-[36px] bg-brand" style={{ height }}>
      {/* The empty part of the tank is the same blue, only darker. */}
      <View className="absolute inset-0 bg-black/45" />
      <Water level={level} height={height} color={palette.brand} splashes={splashes} />

      <View className="w-full max-w-[640px] flex-1 self-center px-5 pb-7" style={{ paddingTop: insets.top + 12 }}>
        <View className="h-11 flex-row items-center justify-between">
          <Txt tone="onBrand">{balance === null ? '' : `Balance ${show(balance)}`}</Txt>
          <Pressable
            onPress={onToggleHidden}
            accessibilityRole="button"
            accessibilityLabel={isHidden ? 'Show amounts' : 'Hide amounts'}
            className="h-11 w-11 items-center justify-center rounded-full active:opacity-70">
            <Ionicons name={isHidden ? 'eye-off-outline' : 'eye-outline'} size={22} color={palette.onBrand} />
          </Pressable>
        </View>

        <View className="mt-2"><OpeningQuote /></View>

        <View className="flex-1 justify-end">
          <Txt variant="heading" tone="onBrand">{isOver ? 'Over budget by' : 'Left this month'}</Txt>
          <BigNumber value={show(Math.abs(counting))} fitTo={show(Math.abs(left))} tone="onBrand" />
          <Pressable
            onPress={onEditBudget}
            accessibilityRole="button"
            accessibilityLabel="Edit monthly budget"
            hitSlop={12}
            className="mt-1 flex-row items-center gap-2 self-start active:opacity-70">
            <Txt tone="onBrand">{`of ${show(budget)} budget`}</Txt>
            <Ionicons name="pencil" size={14} color={palette.onBrand} />
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}
