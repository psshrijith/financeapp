import { View } from 'react-native';
import { formatMoney } from '@/utils/money';
import { Txt } from '../ui/txt';
import { TxtTone } from '../ui/types';
import { MonthSummaryProps } from './types';

function Figure({ label, value, tone }: { label: string; value: string; tone?: TxtTone }) {
  return (
    <View className="flex-1">
      <Txt variant="small" tone="muted">{label}</Txt>
      <Txt variant="figure" tone={tone} numberOfLines={1} adjustsFontSizeToFit>{value}</Txt>
    </View>
  );
}

export function MonthSummary({ snapshot, hasIncome, isHidden }: MonthSummaryProps) {
  const show = (amount: number) => (isHidden ? '₹••••' : formatMoney(amount, { whole: true }));
  return (
    <View className="mb-9 flex-row gap-2 rounded-3xl bg-surface p-4">
      {/* Without income there is no real balance yet, only a budget. */}
      <Figure label={hasIncome ? 'Balance' : 'Budget left'} value={show(snapshot.totalBalance)} />
      <Figure label="In" value={show(snapshot.income)} tone="positive" />
      <Figure label="Out" value={show(snapshot.expenses)} />
    </View>
  );
}
