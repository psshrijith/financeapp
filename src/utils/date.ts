import { MONTH_NAMES } from '@/constants/dates';

/**
 * Returns current month and year formatted as 'Month Year' (e.g. 'September 2026')
 */
export function getCurrentMonthYear(date: Date = new Date()): string {
  return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

/** "2026-12-26" in the phone's own time zone. toISOString() would use UTC and can be a day off. */
export function toIsoDate(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Saved dates are "YYYY-MM-DD", "Today" or "Yesterday". Some imported rows have no real date. */
export function parseTransactionDate(date: string, now: Date = new Date()): Date | null {
  if (date === 'Today') return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (date === 'Yesterday') return new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(date);
  return match ? new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3])) : null;
}

/** "Today", "Yesterday", "14 Dec", "14 Dec 2025" or "No date". */
export function formatDay(value: string, now: Date = new Date()): string {
  const date = parseTransactionDate(value, now);
  if (!date) return 'No date';
  const today = parseTransactionDate('Today', now)!;
  const daysAgo = Math.round((today.getTime() - date.getTime()) / 86_400_000);
  if (daysAgo === 0) return 'Today';
  if (daysAgo === 1) return 'Yesterday';
  const text = `${date.getDate()} ${MONTH_NAMES[date.getMonth()]}`;
  return date.getFullYear() === now.getFullYear() ? text : `${text} ${date.getFullYear()}`;
}
