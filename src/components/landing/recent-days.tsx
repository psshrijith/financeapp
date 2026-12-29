import { View } from 'react-native';
import { useOpenDays } from '@/hooks/use-open-days';
import { recentDays } from '@/utils/period';
import { Rise } from '../ui/rise';
import { RECENT_DAYS } from './constants';
import { DayRow } from './day-row';
import { TransactionRow } from './transaction-row';
import { RecentDaysProps } from './types';

/** The latest days. A day with one transaction shows it directly, the others open on tap. */
export function RecentDays({ transactions, isHidden, onOpenTransaction }: RecentDaysProps) {
  const { isOpen, toggle } = useOpenDays();

  return recentDays(transactions, RECENT_DAYS).map((group, i) => {
    const isSingle = group.items.length === 1;
    return (
      <Rise key={group.dateLabel} order={i + 2}>
        {isSingle ? null : <DayRow group={group} isOpen={isOpen(group.dateLabel)} isHidden={isHidden} onToggle={toggle} />}
        {isSingle || isOpen(group.dateLabel) ? (
          <View className={isSingle ? '' : 'pl-4'}>
            {group.items.map((tx, n) => (
              <Rise key={tx.id} order={Math.min(n, 8)}>
                <TransactionRow transaction={tx} showDay={isSingle} isHidden={isHidden} onPress={onOpenTransaction} />
              </Rise>
            ))}
          </View>
        ) : null}
      </Rise>
    );
  });
}
