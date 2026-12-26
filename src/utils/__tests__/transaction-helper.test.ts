import { describe, it, expect } from '@jest/globals';
import {
  createNewTransaction,
  calculateCurrentMonthStats,
} from '../transaction-helper';
import { Transaction } from '@/types/finance';

describe('transaction-helper', () => {
  it('creates a new transaction with correct properties', () => {
    const tx = createNewTransaction({
      title: 'Groceries',
      amount: 1200,
      type: 'expense',
      category: 'Food',
      emoji: '🍔',
    });

    expect(tx.title).toBe('Groceries');
    expect(tx.amount).toBe(1200);
    expect(tx.type).toBe('expense');
    expect(tx.category).toBe('Food');
  });

  it('calculates zero values for empty transaction list', () => {
    const stats = calculateCurrentMonthStats([]);
    expect(stats.snapshot.income).toBe(0);
    expect(stats.snapshot.expenses).toBe(0);
    expect(stats.snapshot.totalBalance).toBe(0);
    expect(stats.categories).toHaveLength(0);
  });

  it('calculates current month totals accurately from transactions', () => {
    const curMonthKey = new Date().toISOString().slice(0, 7);
    const sampleTxs: Transaction[] = [
      {
        id: '1',
        title: 'Salary',
        amount: 50000,
        type: 'income',
        category: 'Income',
        date: `${curMonthKey}-01`,
        iconBg: '#D1FAE5',
      },
      {
        id: '2',
        title: 'Rent',
        amount: 15000,
        type: 'expense',
        category: 'Rent',
        date: `${curMonthKey}-05`,
        iconBg: '#FEF3C7',
      },
    ];

    const stats = calculateCurrentMonthStats(sampleTxs);
    expect(stats.snapshot.income).toBe(50000);
    expect(stats.snapshot.expenses).toBe(15000);
    expect(stats.snapshot.saved).toBe(35000);
    expect(stats.snapshot.savingsRate).toBe(70);
  });

  it('dates new transactions correctly after 2026', () => {
    const input = { title: 'Tea', amount: 20, type: 'expense' as const, category: 'Food', emoji: '🍔' };
    expect(createNewTransaction(input, new Date(2027, 0, 1)).date).toBe('2027-01-01');
    expect(createNewTransaction({ ...input, date: '2026-12-24' }).date).toBe('2026-12-24');
  });

  it("does not take older spending off this month's budget when there is no income", () => {
    const now = new Date(2026, 11, 26);
    const spend = (date: string, amount: number): Transaction => ({ id: date, title: '', category: 'Food', amount, date, type: 'expense', iconBg: '' });
    const list = [spend('2026-10-10', 42000), spend('2026-12-05', 1000)];
    expect(calculateCurrentMonthStats(list, 50000, now).snapshot.totalBalance).toBe(49000);

    const salary: Transaction = { ...spend('2026-10-01', 60000), type: 'income' };
    expect(calculateCurrentMonthStats([...list, salary], 50000, now).snapshot.totalBalance).toBe(17000);
  });
});
