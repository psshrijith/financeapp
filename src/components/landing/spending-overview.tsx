import { useState } from 'react';
import { View } from 'react-native';
import { SpendRange } from '@/types/finance';
import { formatMoney } from '@/utils/money';
import { spendingFor } from '@/utils/period';
import { Section } from '../ui/screen';
import { Chip } from '../ui/segmented';
import { SpendChart } from '../ui/spend-chart';
import { Txt } from '../ui/txt';
import { SPEND_RANGES } from './constants';
import { SpendingOverviewProps } from './types';

/** Total spending for the week, month or year, with a bar for each part of it. */
export function SpendingOverview({ transactions, monthlyBudget, isHidden }: SpendingOverviewProps) {
  const [range, setRange] = useState<SpendRange>('week');
  const { title, bars, current, budgetLabel, budgetShare } = spendingFor(range, transactions);
  const total = bars.reduce((sum, bar) => sum + bar.amount, 0);

  return (
    <Section title="Spending">
      <View className="mb-3 mt-1 flex-row gap-2" accessibilityRole="radiogroup">
        {SPEND_RANGES.map((option) => (
          <Chip key={option.value} label={option.label} isSelected={option.value === range} onPress={() => setRange(option.value)} />
        ))}
      </View>
      <View className="gap-5 rounded-3xl bg-surface p-5">
        <View>
          <Txt variant="small" tone="muted">{`Spent, ${title}`}</Txt>
          <Txt variant="title">{isHidden ? '₹••••' : formatMoney(total, { whole: true })}</Txt>
        </View>
        {/* The key makes the chart go back to the current bar when the range changes. */}
        <SpendChart key={range} bars={bars} current={current} budget={{ label: budgetLabel, amount: monthlyBudget * budgetShare }} isHidden={isHidden} />
      </View>
    </Section>
  );
}
