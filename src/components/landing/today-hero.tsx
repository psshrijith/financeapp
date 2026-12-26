import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { getGreetingByTime } from '@/utils/greeting';
import { formatMoney } from '@/utils/money';
import { BigNumber } from '../ui/big-number';
import { usePalette } from '../ui/theme-scope';
import { Txt } from '../ui/txt';
import { TodayHeroProps } from './types';

/** Answers the question people open the app with: how much can I spend today? */
export function TodayHero({ allowance, budget, isHidden, onToggleHidden, onEditBudget }: TodayHeroProps) {
  const insets = useSafeAreaInsets();
  const palette = usePalette();
  const { daysLeft, leftThisMonth, leftToday, spentToday } = allowance;
  const show = (amount: number) => (isHidden ? '₹••••' : formatMoney(amount, { whole: true }));

  const isOverMonth = leftThisMonth < 0;
  const isOverToday = !isOverMonth && leftToday < 0;
  const label = isOverMonth ? 'Over budget this month' : isOverToday ? 'Over for today' : 'Safe to spend today';
  const amount = isOverMonth ? -leftThisMonth : Math.abs(leftToday);
  const spentShare = budget > 0 ? Math.min(1, Math.max(0, 1 - leftThisMonth / budget)) : 1;

  return (
    <View className="rounded-b-[36px] bg-brand px-5 pb-6" style={{ paddingTop: insets.top + 12 }}>
      <View className="w-full max-w-[600px] self-center">
        <View className="flex-row items-center justify-between">
          <Txt variant="strong" tone="onBrand">{getGreetingByTime()}</Txt>
          <Pressable
            onPress={onToggleHidden}
            accessibilityRole="button"
            accessibilityLabel={isHidden ? 'Show amounts' : 'Hide amounts'}
            className="h-11 w-11 items-center justify-center rounded-full bg-on-brand/10 active:opacity-70">
            <Ionicons name={isHidden ? 'eye-off' : 'eye'} size={20} color={palette.onBrand} />
          </Pressable>
        </View>

        <Txt variant="heading" tone="onBrand" className="mt-7">{label}</Txt>
        <BigNumber value={show(amount)} tone="onBrand" />

        <View className="mt-5 h-3 overflow-hidden rounded-full bg-on-brand/15" accessible accessibilityLabel={`${Math.round(spentShare * 100)}% of this month’s budget spent`}>
          <View className="h-full rounded-full bg-on-brand" style={{ width: `${spentShare * 100}%` }} />
        </View>
        <View className="mt-3 flex-row items-center justify-between gap-4">
          <Txt variant="small" tone="onBrand" className="flex-1">
            {isOverMonth
              ? `Your budget was ${show(budget)}`
              : `${show(leftThisMonth)} left for ${daysLeft} ${daysLeft === 1 ? 'day' : 'days'}${spentToday > 0 ? `, ${show(spentToday)} spent today` : ''}`}
          </Txt>
          <Pressable onPress={onEditBudget} accessibilityRole="button" hitSlop={10} className="rounded-full bg-on-brand px-4 py-2 active:opacity-80">
            <Txt variant="small" tone="brand">Edit budget</Txt>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
