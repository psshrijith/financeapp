import { View } from 'react-native';
import { formatMoney } from '@/utils/money';
import { TextButton } from '../ui/button';
import { Txt } from '../ui/txt';
import { BudgetMeterProps } from './types';

/** One month's spending compared with the budget. */
export function BudgetMeter({ spent, budget, isCurrentMonth, onEdit, onMoveUnspent }: BudgetMeterProps) {
  const share = budget > 0 ? (spent / budget) * 100 : 0;
  const left = budget - spent;
  const isOver = left < 0;
  const show = (amount: number) => formatMoney(amount, { whole: true });

  return (
    <View className="mb-9 rounded-3xl bg-surface p-5">
      <View className="flex-row items-start justify-between gap-3">
        <View className="flex-1">
          <Txt variant="heading">{isOver ? `${show(-left)} over budget` : `${show(left)} ${isCurrentMonth ? 'left' : 'unspent'}`}</Txt>
          <Txt variant="small" tone="muted">{`${show(spent)} of ${show(budget)}`}</Txt>
        </View>
        <TextButton label="Edit" onPress={onEdit} />
      </View>

      <View className="mt-4 h-2 overflow-hidden rounded-full bg-line" accessible accessibilityLabel={`${Math.round(share)}% of budget spent`}>
        <View className={`h-full rounded-full ${isOver ? 'bg-danger' : 'bg-spend'}`} style={{ width: `${Math.min(100, share)}%` }} />
      </View>

      {onMoveUnspent && left > 0 ? (
        <View className="mt-4 border-t border-line pt-4">
          <TextButton label="Move unspent money" onPress={onMoveUnspent} />
        </View>
      ) : null}
    </View>
  );
}
