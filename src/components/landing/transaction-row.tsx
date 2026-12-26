import { BACKUP_CATEGORIES } from '@/constants/categories';
import { Transaction } from '@/types/finance';
import { formatDay } from '@/utils/date';
import { formatMoney } from '@/utils/money';
import { MoneyRow } from '../ui/money-row';
import { TransactionRowProps } from './types';

/** Older rows were saved as "Food · Today". Only the first part is the category. */
export function categoryName(tx: Transaction): string {
  return tx.category.split(' · ')[0] || 'Other';
}

export function emojiFor(tx: Transaction): string {
  if (tx.emoji) return tx.emoji;
  if (tx.type === 'income') return '💰';
  return BACKUP_CATEGORIES.find((c) => c.name === categoryName(tx))?.emoji ?? '📦';
}

export function signedAmount(tx: Transaction): string {
  return tx.type === 'income' ? `+${formatMoney(tx.amount)}` : formatMoney(tx.amount);
}

export function TransactionRow({ transaction, showDay = false, isHidden = false, onPress }: TransactionRowProps) {
  const name = categoryName(transaction);
  return (
    <MoneyRow
      emoji={emojiFor(transaction)}
      title={transaction.title}
      detail={showDay ? `${name}, ${formatDay(transaction.date)}` : name}
      amount={isHidden ? '₹••••' : signedAmount(transaction)}
      tone={transaction.type === 'income' ? 'positive' : 'ink'}
      onPress={() => onPress(transaction)}
    />
  );
}
