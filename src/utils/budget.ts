import { DailyAllowance, Transaction } from '@/types/finance';
import { parseTransactionDate } from './date';

export function dailyAllowance(budget: number, spentThisMonth: number, transactions: Transaction[], now: Date = new Date()): DailyAllowance {
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const daysLeft = daysInMonth - now.getDate() + 1;
  const today = parseTransactionDate('Today', now)!.getTime();
  const spentToday = transactions.reduce(
    (sum, t) => (t.type === 'expense' && parseTransactionDate(t.date, now)?.getTime() === today ? sum + t.amount : sum),
    0
  );
  const leftThisMonth = budget - spentThisMonth;
  // Share out what was left this morning, then take off today's spending.
  const shareForToday = (leftThisMonth + spentToday) / daysLeft;
  return { daysLeft, leftThisMonth, spentToday, leftToday: shareForToday - spentToday };
}
