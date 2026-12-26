import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MONTH_NAMES } from '@/constants/dates';
import { Period } from '@/types/finance';
import { periodLabel, stepPeriod } from '@/utils/period';
import { Button } from '../ui/button';
import { Chip } from '../ui/segmented';
import { Sheet } from '../ui/sheet';
import { usePalette } from '../ui/theme-scope';
import { Txt } from '../ui/txt';
import { PeriodSelectorProps } from './types';

function PeriodPicker({ period, years, onPick }: { period: Period; years: number[]; onPick: (period: Period) => void }) {
  const [year, setYear] = useState(period.year ?? years[0]);

  return (
    <View className="gap-5">
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -20 }} contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}>
        {years.map((y) => (
          <Chip key={y} label={String(y)} isSelected={y === year} onPress={() => setYear(y)} />
        ))}
      </ScrollView>

      <View className="gap-2">
        {[0, 4, 8].map((start) => (
          <View key={start} className="flex-row gap-2">
            {MONTH_NAMES.slice(start, start + 4).map((name, i) => {
              const isSelected = period.year === year && period.month === start + i;
              return (
                <Pressable
                  key={name}
                  onPress={() => onPick({ year, month: start + i })}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isSelected }}
                  className={`min-h-[48px] flex-1 items-center justify-center rounded-2xl active:opacity-80 ${isSelected ? 'bg-brand' : 'bg-raised'}`}>
                  <Txt variant="strong" tone={isSelected ? 'onBrand' : 'ink'}>{name}</Txt>
                </Pressable>
              );
            })}
          </View>
        ))}
      </View>

      <View className="flex-row gap-3">
        <View className="flex-1"><Button kind="quiet" label={`All of ${year}`} onPress={() => onPick({ year, month: null })} /></View>
        <View className="flex-1"><Button kind="quiet" label="All time" onPress={() => onPick({ year: null, month: null })} /></View>
      </View>
    </View>
  );
}

function Arrow({ direction, isDisabled, onPress }: { direction: 'back' | 'forward'; isDisabled: boolean; onPress: () => void }) {
  const palette = usePalette();
  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={direction === 'back' ? 'Previous period' : 'Next period'}
      accessibilityState={{ disabled: isDisabled }}
      className={`h-12 w-12 items-center justify-center active:opacity-60 ${isDisabled ? 'opacity-30' : ''}`}>
      <Ionicons name={`chevron-${direction}`} size={20} color={palette.ink} />
    </Pressable>
  );
}

export function PeriodSelector({ period, years, onChange }: PeriodSelectorProps) {
  const palette = usePalette();
  const [isOpen, setIsOpen] = useState(false);

  /** The arrows stop at the first and last year that have data. */
  const canStep = (step: 1 | -1) => {
    const { year } = stepPeriod(period, step);
    return period.year !== null && year !== null && year <= years[0] && year >= years[years.length - 1];
  };

  return (
    <View className="mb-5 flex-row items-center justify-between rounded-full bg-surface">
      <Arrow direction="back" isDisabled={!canStep(-1)} onPress={() => onChange(stepPeriod(period, -1))} />
      <Pressable
        onPress={() => setIsOpen(true)}
        accessibilityRole="button"
        accessibilityLabel={`${periodLabel(period)}. Change period`}
        className="h-12 flex-1 flex-row items-center justify-center gap-1.5 active:opacity-60">
        <Txt variant="strong">{periodLabel(period)}</Txt>
        <Ionicons name="chevron-down" size={14} color={palette.muted} />
      </Pressable>
      <Arrow direction="forward" isDisabled={!canStep(1)} onPress={() => onChange(stepPeriod(period, 1))} />

      <Sheet visible={isOpen} title="Choose a period" onClose={() => setIsOpen(false)}>
        <PeriodPicker period={period} years={years} onPick={(p) => { onChange(p); setIsOpen(false); }} />
      </Sheet>
    </View>
  );
}
