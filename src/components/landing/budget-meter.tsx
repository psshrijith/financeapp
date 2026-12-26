import { View } from 'react-native';
import { formatMoney } from '@/utils/money';
import { TextButton } from '../ui/button';
import { Txt } from '../ui/txt';
import { BudgetMeterProps } from './types';

/** One month's budget. For the current month it also compares spending with the days gone by. */
export function BudgetMeter({ spent, budget, isCurrentMonth, onEdit, onMoveUnspent }: BudgetMeterProps) {
  const today = new Date();
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const daysLeft = daysInMonth - today.getDate() + 1;
  const monthShare = today.getDate() / daysInMonth;

  const spentShare = budget > 0 ? spent / budget : 0;
  const left = budget - spent;
  const isOver = left < 0;
  const isAhead = !isOver && isCurrentMonth && spentShare > monthShare;
  const show = (amount: number) => formatMoney(amount, { whole: true });

  const perDay = `${show(left / daysLeft)} a day for ${daysLeft} ${daysLeft === 1 ? 'day' : 'days'}`;
  const note = isOver ? 'Past the monthly limit' : !isCurrentMonth ? 'Finished under budget' : isAhead ? `Ahead of pace. ${perDay}` : perDay;

  return (
    <View className="mb-9 rounded-3xl bg-surface p-5">
      <View className="flex-row items-start justify-between gap-3">
        <View className="flex-1">
          <Txt variant="heading">{isOver ? `${show(-left)} over budget` : `${show(left)} ${isCurrentMonth ? 'left' : 'unspent'}`}</Txt>
          <Txt variant="small" tone={isOver ? 'danger' : isAhead ? 'warn' : 'muted'}>{note}</Txt>
        </View>
        <TextButton label="Edit" onPress={onEdit} />
      </View>

      <View className="mt-5 h-4 justify-center" accessible accessibilityLabel={`${Math.round(spentShare * 100)}% of budget spent`}>
        <View className="h-2.5 overflow-hidden rounded-full bg-line">
          <View
            className={`h-full rounded-full ${isOver ? 'bg-danger' : isAhead ? 'bg-warn' : 'bg-ink'}`}
            style={{ width: `${Math.min(100, spentShare * 100)}%` }}
          />
        </View>
        {isCurrentMonth ? <View className="absolute h-4 w-1 rounded-full bg-spend" style={{ left: `${Math.min(99, monthShare * 100)}%` }} /> : null}
      </View>

      <View className="mt-2 flex-row justify-between">
        <Txt variant="small" tone="muted">{`${show(spent)} of ${show(budget)}`}</Txt>
        {isCurrentMonth ? <Txt variant="small" tone="muted">Line marks today</Txt> : null}
      </View>

      {onMoveUnspent && left > 0 ? (
        <View className="mt-4 border-t border-line pt-4">
          <TextButton label="Move unspent money" onPress={onMoveUnspent} />
        </View>
      ) : null}
    </View>
  );
}
