import { DAY_NAMES, LONG_MONTH_NAMES, MONTH_NAMES } from '@/constants/dates';
import { DayGroup, Period, SpendBar, SpendRange, SpendSummary, Transaction } from '@/types/finance';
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

/** Expenses for each of the last 7 days, ending today. */
export function lastSevenDays(transactions: Transaction[], now: Date = new Date()): SpendBar[] {
  return Array.from({ length: 7 }, (_, i) => {
    const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6 + i);
    const amount = transactions.reduce(
      (sum, t) => (t.type === 'expense' && parseTransactionDate(t.date, now)?.getTime() === day.getTime() ? sum + t.amount : sum),
      0
    );
    return { label: i === 6 ? 'Today' : `${DAY_NAMES[day.getDay()]}, ${day.getDate()} ${MONTH_NAMES[day.getMonth()]}`, tick: DAY_NAMES[day.getDay()], amount };
  });
}

/** What Home shows: the last 7 days, this month by week, or this year by month. */
export function spendingFor(range: SpendRange, transactions: Transaction[], now: Date = new Date()): SpendSummary {
  const period = currentPeriod(now);
  if (range === 'week') {
    return { title: 'last 7 days', bars: lastSevenDays(transactions, now), current: 6, budgetLabel: 'daily budget', budgetShare: 1 / 30 };
  }
  if (range === 'year') {
    const year = { ...period, month: null };
    return { title: periodLabel(year), bars: buildSpendBars(transactions, year, now), current: now.getMonth(), budgetLabel: 'monthly budget', budgetShare: 1 };
  }

  const days = buildSpendBars(transactions, period, now);
  const bars: SpendBar[] = [];
  for (let start = 0; start < days.length; start += 7) {
    const week = days.slice(start, start + 7);
    const dates = week.length > 1 ? `${start + 1}–${start + week.length}` : `${start + 1}`;
    bars.push({
      label: `${dates} ${MONTH_NAMES[now.getMonth()]}`,
      tick: dates,
      amount: week.reduce((sum, day) => sum + day.amount, 0),
    });
  }
  return { title: periodLabel(period), bars, current: Math.floor((now.getDate() - 1) / 7), budgetLabel: 'weekly budget', budgetShare: 7 / 30 };
}

/** Expenses grouped by day, newest day first, rows without a date last. */
export function groupExpensesByDay(transactions: Transaction[], now: Date = new Date()): DayGroup[] {
  const groups = new Map<string, DayGroup>();
  newestFirst(transactions, now).forEach((t) => {
    if (t.type !== 'expense') return;
    const dateLabel = formatDay(t.date, now);
    const group = groups.get(dateLabel) ?? { dateLabel, total: 0, items: [] };
    group.total += t.amount;
    group.items.push(t);
    groups.set(dateLabel, group);
  });
  return [...groups.values()];
}

/** Sorted by date. Rows on the same day keep their order, and rows without a date go last. */
export function newestFirst(transactions: Transaction[], now: Date = new Date()): Transaction[] {
  return transactions
    .map((t) => ({ t, time: parseTransactionDate(t.date, now)?.getTime() ?? 0 }))
    .sort((a, b) => b.time - a.time)
    .map(({ t }) => t);
}
