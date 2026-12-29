import { View } from 'react-native';
import { formatMoney } from '@/utils/money';
import { spentIn } from '@/utils/period';
import { Section } from '../ui/screen';
import { Txt } from '../ui/txt';
import { SPEND_RANGES } from './constants';
import { SpentTotalsProps } from './types';

/** The week, month and year side by side, so there is nothing to switch. */
export function SpentTotals({ transactions, isHidden }: SpentTotalsProps) {
  const totals = SPEND_RANGES.map((range) => {
    const { label, amount } = spentIn(range, transactions);
    return { label, text: isHidden ? '₹••••' : formatMoney(amount, { whole: true }) };
  });
  // All three use the size that fits the longest one.
  const fontSize = Math.min(20, 140 / Math.max(...totals.map((t) => t.text.length)));

  return (
    <Section title="Spent">
      <View className="mt-1 flex-row gap-3">
        {totals.map(({ label, text }) => (
          <View key={label} className="flex-1">
            <Txt variant="figure" numberOfLines={1} adjustsFontSizeToFit style={{ fontSize }}>{text}</Txt>
            <Txt variant="small" tone="muted">{label}</Txt>
          </View>
        ))}
      </View>
    </Section>
  );
}
