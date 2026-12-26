import { SpendingCategory, Transaction, TransactionInput } from '@/types/finance';
import { toIsoDate } from './date';
import { currentPeriod, filterByPeriod } from './period';

export function createNewTransaction(input: Omit<TransactionInput, 'date'> & { date?: string }, now: Date = new Date()): Transaction {
  return {
    ...input,
    id: Date.now().toString(),
    date: input.date ?? toIsoDate(now),
    iconBg: input.type === 'income' ? '#D1FAE5' : '#FEF3C7',
  };
}

const sum = (transactions: Transaction[], type: Transaction['type']) =>
  transactions.reduce((total, t) => (t.type === type ? total + t.amount : total), 0);

function categoriesThisMonth(transactions: Transaction[], spent: number, monthlyBudget: number): SpendingCategory[] {
  const totals = new Map<string, SpendingCategory>();
  transactions.forEach((t) => {
    if (t.type !== 'expense') return;
    const name = t.category.split(' · ')[0] || 'Other';
    const total = totals.get(name) ?? { id: name, name, emoji: t.emoji || '📦', amount: 0, ofBudget: monthlyBudget, percentage: 0 };
    total.amount += t.amount;
    total.percentage = Math.round((total.amount / spent) * 100);
    totals.set(name, total);
  });
  return [...totals.values()].sort((a, b) => b.amount - a.amount);
}

export function calculateCurrentMonthStats(transactions: Transaction[], monthlyBudget: number = 0, now: Date = new Date()) {
  const thisMonth = filterByPeriod(transactions, currentPeriod(now), now);
  const income = sum(thisMonth, 'income');
  const expenses = sum(thisMonth, 'expense');
  const allIncome = sum(transactions, 'income');

  // Until some income is added, the best guess at what you have is this month's unspent budget.
  // Older spending must not count against it, because each month has its own budget.
  const totalBalance = Math.round(allIncome > 0 ? allIncome - sum(transactions, 'expense') : monthlyBudget - expenses);

  const available = income || monthlyBudget;
  const saved = Math.max(0, available - expenses);

  return {
    snapshot: {
      totalBalance,
      monthlyChange: saved,
      income,
      expenses,
      saved,
      savingsRate: available > 0 ? Math.round((saved / available) * 100) : 0,
    },
    categories: categoriesThisMonth(thisMonth, expenses, monthlyBudget),
  };
}
