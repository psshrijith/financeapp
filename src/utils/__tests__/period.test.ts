import { describe, expect, it } from '@jest/globals';
import { Transaction } from '@/types/finance';
import { formatDay, toIsoDate } from '../date';
import { availableYears, buildSpendBars, filterByPeriod, groupExpensesByDay, lastSevenDays, newestFirst, periodLabel, spendingFor, stepPeriod } from '../period';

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
    expect(groupExpensesByDay([tx('c', '1'), tx('b', '2025-12-01'), tx('a', '2026-12-01')], now).map((g) => g.dateLabel)).toEqual([
      '1 Dec', '1 Dec 2025', 'No date',
    ]);
  });

  it('covers the last 7 days across a month boundary', () => {
    const days = lastSevenDays([tx('a', '2026-11-29', 40), tx('b', 'Today', 79), tx('c', '2026-11-20', 9)], new Date(2026, 11, 2));
    expect(days.map((d) => d.amount)).toEqual([0, 0, 0, 40, 0, 0, 79]);
    expect(days[3].label).toBe('Sun, 29 Nov');
    expect(days[6].label).toBe('Today');
  });

  it('sums the month by week and the year by month', () => {
    const month = spendingFor('month', list, now);
    expect(month.bars.map((b) => b.tick)).toEqual(['1–7', '8–14', '15–21', '22–28', '29–31']);
    expect(month.bars.map((b) => b.amount)).toEqual([100, 0, 0, 25, 0]);
    expect(month.current).toBe(3);

    const year = spendingFor('year', list, now);
    expect(year.title).toBe('2026');
    expect(year.bars[11].amount).toBe(125);
    expect(year.current).toBe(11);
  });

  it('writes dates in local time', () => {
    expect(toIsoDate(new Date(2027, 0, 1, 0, 30))).toBe('2027-01-01');
  });

  it('sorts by date and keeps the order within a day', () => {
    const rows = [tx('old', '2026-12-01'), tx('undated', '1'), tx('b', '2026-12-20'), tx('a', '2026-12-20')];
    expect(newestFirst(rows, now).map((t) => t.id)).toEqual(['b', 'a', 'old', 'undated']);
  });
});
