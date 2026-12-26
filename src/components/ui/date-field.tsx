import { useState } from 'react';
import { View } from 'react-native';
import { formatDay, parseTransactionDate, toIsoDate } from '@/utils/date';
import { MonthGrid } from './month-grid';
import { Chip } from './segmented';
import { Txt } from './txt';
import { DateFieldProps } from './types';

export function DateField({ value, onChange }: DateFieldProps) {
  const [isGridOpen, setIsGridOpen] = useState(false);
  const name = formatDay(value);
  const isOther = name !== 'Today' && name !== 'Yesterday';

  const pick = (date: Date) => {
    onChange(toIsoDate(date));
    setIsGridOpen(false);
  };
  const daysAgo = (days: number) => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate() - days);
  };

  return (
    <View className="gap-2">
      <Txt variant="small" tone="muted">Date</Txt>
      <View className="flex-row gap-2">
        <Chip label="Today" isSelected={name === 'Today'} onPress={() => pick(daysAgo(0))} />
        <Chip label="Yesterday" isSelected={name === 'Yesterday'} onPress={() => pick(daysAgo(1))} />
        <Chip label={isOther ? name : 'Other'} isSelected={isOther} onPress={() => setIsGridOpen(!isGridOpen)} />
      </View>
      {isGridOpen ? <MonthGrid value={parseTransactionDate(value) ?? daysAgo(0)} onPick={pick} /> : null}
    </View>
  );
}
