import { describe, expect, it } from '@jest/globals';
import { Transaction } from '@/types/finance';
import { formatDay, toIsoDate } from '../date';
import { availableYears, buildSpendBars, filterByPeriod, groupByDay, newestFirst, periodLabel, recentDays, spentIn, stepPeriod } from '../period';

const now = new Date(2026, 11, 26);
const tx = (id: string, date: string, amount = 100, type: Transaction['type'] = 'expense'): Transaction => ({
  id, date, amount, type, title: id, category: 'Food · Today', iconBg: '',
});

describe('period', () => {
  const list = [tx('a', '2026-12-01'), tx('b', '2025-12-01', 50), tx('c', '1'), tx('d', 'Today', 25), tx('e', '2026-12-26', 900, 'income')];

  it('does not show one year inside another', () => {
    expect(filterByPeriod(list, { year: 2025, month: 11 }, now).map((t) => t.id)).toEqual(['b']);
    expect(filterByPeriod(list, { year: 2026, month: 11 }, now).map((t) => t.id)).toEqual(['a', 'd', 'e']);
  });

  it('keeps undated rows in all time only', () => {
    expect(filterByPeriod(list, { year: null, month: null }, now)).toHaveLength(5);
    expect(filterByPeriod(list, { year: 2026, month: null }, now).map((t) => t.id)).not.toContain('c');
  });

  it('steps across a year boundary', () => {
    expect(stepPeriod({ year: 2026, month: 11 }, 1)).toEqual({ year: 2027, month: 0 });
    expect(stepPeriod({ year: 2026, month: 0 }, -1)).toEqual({ year: 2025, month: 11 });
    expect(periodLabel({ year: 2025, month: 11 })).toBe('December 2025');
  });

  it('builds one bar per day and leaves income out', () => {
    const bars = buildSpendBars(list, { year: 2026, month: 11 }, now);
    expect(bars).toHaveLength(31);
    expect(bars[0].amount).toBe(100);
    expect(bars[25].amount).toBe(25);
  });

  it('builds one bar per year for all time', () => {
    expect(buildSpendBars(list, { year: null, month: null }, now).map((b) => b.amount)).toEqual([50, 125]);
    expect(availableYears(list, now)).toEqual([2026, 2025]);
  });

  it('names days and puts undated rows last', () => {
    expect(formatDay('2026-12-25', now)).toBe('Yesterday');
    expect(formatDay('2025-12-01', now)).toBe('1 Dec 2025');
    expect(groupByDay([tx('c', '1'), tx('b', '2025-12-01'), tx('a', '2026-12-01')], now).map((g) => g.dateLabel)).toEqual([
      '1 Dec', '1 Dec 2025', 'No date',
    ]);
  });

  it('adds up expenses for the last 7 days, this month and this year', () => {
    const rows = [tx('a', 'Today', 79), tx('b', '2026-11-26', 40), tx('c', '2026-11-25', 9), tx('d', '2025-12-02', 500), tx('e', '1', 700), tx('f', 'Today', 900, 'income')];
    const day = new Date(2026, 11, 2);
    expect(spentIn('week', rows, day)).toEqual({ label: 'Last 7 days', amount: 119 });
    expect(spentIn('month', rows, day)).toEqual({ label: 'December', amount: 79 });
    expect(spentIn('year', rows, day)).toEqual({ label: '2026', amount: 128 });
  });

  it('writes dates in local time', () => {
    expect(toIsoDate(new Date(2027, 0, 1, 0, 30))).toBe('2027-01-01');
  });

  it('adds up spending and income for each day', () => {
    const rows = [tx('a', 'Yesterday', 40), tx('b', '2026-12-25', 60), tx('c', '2026-12-25', 900, 'income'), tx('d', '1')];
    const [day] = recentDays(rows, 5, now);
    expect(recentDays(rows, 5, now)).toHaveLength(1);
    expect(day).toMatchObject({ dateLabel: 'Yesterday', spent: 100, income: 900 });
    expect(day.items.map((t) => t.id)).toEqual(['a', 'b', 'c']);
  });

  it('sorts by date and keeps the order within a day', () => {
    const rows = [tx('old', '2026-12-01'), tx('undated', '1'), tx('b', '2026-12-20'), tx('a', '2026-12-20')];
    expect(newestFirst(rows, now).map((t) => t.id)).toEqual(['b', 'a', 'old', 'undated']);
  });
});
