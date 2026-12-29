import { LONG_MONTH_NAMES, MONTH_NAMES } from '@/constants/dates';
import { DayGroup, Period, SpendBar, SpendRange, Transaction } from '@/types/finance';
import { formatDay, parseTransactionDate } from './date';

export function currentPeriod(now: Date = new Date()): Period {
  return { year: now.getFullYear(), month: now.getMonth() };
}

export function isSamePeriod(a: Period, b: Period): boolean {
  return a.year === b.year && a.month === b.month;
}

/** Moves one month or one year, depending on what the period covers. */
export function stepPeriod(period: Period, step: 1 | -1): Period {
  if (period.year === null) return period;
  if (period.month === null) return { year: period.year + step, month: null };
  const moved = new Date(period.year, period.month + step, 1);
  return { year: moved.getFullYear(), month: moved.getMonth() };
}

export function periodLabel(period: Period): string {
  if (period.year === null) return 'All time';
  if (period.month === null) return String(period.year);
  return `${LONG_MONTH_NAMES[period.month]} ${period.year}`;
}

/** Rows without a real date only count towards "All time". */
export function filterByPeriod(transactions: Transaction[], period: Period, now: Date = new Date()): Transaction[] {
  if (period.year === null) return transactions;
  return transactions.filter((t) => {
    const date = parseTransactionDate(t.date, now);
    if (!date || date.getFullYear() !== period.year) return false;
    return period.month === null || date.getMonth() === period.month;
  });
}

/** Every year from the oldest transaction to now, newest first. */
export function availableYears(transactions: Transaction[], now: Date = new Date()): number[] {
  let first = now.getFullYear();
  let last = first;
  transactions.forEach((t) => {
    const year = parseTransactionDate(t.date, now)?.getFullYear();
    if (year === undefined) return;
    first = Math.min(first, year);
    last = Math.max(last, year);
  });
  return Array.from({ length: last - first + 1 }, (_, i) => last - i);
}

/** Expenses per day for a month, per month for a year, or per year for all time. */
export function buildSpendBars(transactions: Transaction[], period: Period, now: Date = new Date()): SpendBar[] {
  const { year, month } = period;
  let bars: SpendBar[];
  let indexOf: (date: Date) => number;

  if (year !== null && month !== null) {
    const days = new Date(year, month + 1, 0).getDate();
    bars = Array.from({ length: days }, (_, i) => ({ label: `${i + 1} ${MONTH_NAMES[month]}`, tick: String(i + 1), amount: 0 }));
    indexOf = (date) => date.getDate() - 1;
  } else if (year !== null) {
    bars = MONTH_NAMES.map((name) => ({ label: `${name} ${year}`, tick: name[0], amount: 0 }));
    indexOf = (date) => date.getMonth();
  } else {
    const years = availableYears(transactions, now).reverse();
    bars = years.map((y) => ({ label: String(y), tick: String(y), amount: 0 }));
    indexOf = (date) => date.getFullYear() - years[0];
  }

  filterByPeriod(transactions, period, now).forEach((t) => {
    const date = parseTransactionDate(t.date, now);
    if (t.type === 'expense' && date) bars[indexOf(date)].amount += t.amount;
  });
  return bars;
}

/** Total expenses for the last 7 days, this month or this year. */
export function spentIn(range: SpendRange, transactions: Transaction[], now: Date = new Date()): { label: string; amount: number } {
  const { year, month } = currentPeriod(now);
  const weekStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6);
  const inRange = {
    week: () => transactions.filter((t) => (parseTransactionDate(t.date, now) ?? 0) >= weekStart),
    month: () => filterByPeriod(transactions, { year, month }, now),
    year: () => filterByPeriod(transactions, { year, month: null }, now),
  }[range]();
  const label = { week: 'Last 7 days', month: LONG_MONTH_NAMES[now.getMonth()], year: String(year) }[range];
  return { label, amount: inRange.reduce((sum, t) => (t.type === 'expense' ? sum + t.amount : sum), 0) };
}

/** Grouped by day, newest day first, rows without a date last. */
export function groupByDay(transactions: Transaction[], now: Date = new Date()): DayGroup[] {
  const groups = new Map<string, DayGroup>();
  newestFirst(transactions, now).forEach((t) => {
    const dateLabel = formatDay(t.date, now);
    const group = groups.get(dateLabel) ?? { dateLabel, spent: 0, income: 0, items: [] };
    if (t.type === 'income') group.income += t.amount;
    else group.spent += t.amount;
    group.items.push(t);
    groups.set(dateLabel, group);
  });
  return [...groups.values()];
}

/** The latest days that have transactions. Leaves out rows without a date, because they can't be recent. */
export function recentDays(transactions: Transaction[], count: number, now: Date = new Date()): DayGroup[] {
  return groupByDay(transactions.filter((t) => parseTransactionDate(t.date, now)), now).slice(0, count);
}

/** Sorted by date. Rows on the same day keep their order, and rows without a date go last. */
export function newestFirst(transactions: Transaction[], now: Date = new Date()): Transaction[] {
  return transactions
    .map((t) => ({ t, time: parseTransactionDate(t.date, now)?.getTime() ?? 0 }))
    .sort((a, b) => b.time - a.time)
    .map(({ t }) => t);
}
