import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { periodLabel, stepPeriod } from '@/utils/period';
import { WEEKDAYS } from './constants';
import { usePalette } from './theme-scope';
import { Txt } from './txt';
import { MonthGridProps } from './types';

/** A month to pick a day from. Weeks start on Monday, and days after today can't be picked. */
export function MonthGrid({ value, onPick }: MonthGridProps) {
  const palette = usePalette();
  const today = new Date();
  const [shown, setShown] = useState({ year: value.getFullYear(), month: value.getMonth() });

  const blanks = (new Date(shown.year, shown.month, 1).getDay() + 6) % 7;
  const dayCount = new Date(shown.year, shown.month + 1, 0).getDate();
  const cells = [...Array<null>(blanks).fill(null), ...Array.from({ length: dayCount }, (_, i) => new Date(shown.year, shown.month, i + 1))];
  const isLatest = shown.year === today.getFullYear() && shown.month === today.getMonth();

  const step = (by: 1 | -1) => {
    const next = stepPeriod(shown, by);
    setShown({ year: next.year!, month: next.month! });
  };

  return (
    <View className="rounded-2xl bg-page p-2">
      <View className="flex-row items-center justify-between">
        <Pressable onPress={() => step(-1)} accessibilityRole="button" accessibilityLabel="Previous month" className="h-11 w-11 items-center justify-center">
          <Ionicons name="chevron-back" size={18} color={palette.ink} />
        </Pressable>
        <Txt variant="strong">{periodLabel(shown)}</Txt>
        <Pressable
          onPress={() => step(1)}
          disabled={isLatest}
          accessibilityRole="button"
          accessibilityLabel="Next month"
          className={`h-11 w-11 items-center justify-center ${isLatest ? 'opacity-30' : ''}`}>
          <Ionicons name="chevron-forward" size={18} color={palette.ink} />
        </Pressable>
      </View>
      <View className="flex-row flex-wrap">
        {WEEKDAYS.map((name, i) => (
          <Txt key={i} variant="tab" tone="muted" className="mb-1 text-center" style={{ width: `${100 / 7}%` }}>{name}</Txt>
        ))}
        {cells.map((day, i) => {
          if (!day) return <View key={i} style={{ width: `${100 / 7}%` }} />;
          const isSelected = day.toDateString() === value.toDateString();
          const isFuture = day > today;
          return (
            <Pressable
              key={i}
              onPress={() => onPick(day)}
              disabled={isFuture}
              accessibilityRole="button"
              accessibilityLabel={`${day.getDate()} ${periodLabel(shown)}`}
              accessibilityState={{ selected: isSelected, disabled: isFuture }}
              style={{ width: `${100 / 7}%` }}
              className={`h-10 items-center justify-center rounded-xl ${isSelected ? 'bg-brand' : ''} ${isFuture ? 'opacity-30' : ''}`}>
              <Txt variant="small" tone={isSelected ? 'onBrand' : 'ink'}>{day.getDate()}</Txt>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
