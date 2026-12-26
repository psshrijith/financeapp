import { ImportResult, Transaction } from '@/types/finance';

function toTransaction(row: unknown, index: number): Transaction | null {
  if (typeof row !== 'object' || row === null) return null;
  const { title, category, amount, type, date, emoji } = row as Record<string, unknown>;
  if (typeof amount !== 'number' || !Number.isFinite(amount) || amount <= 0) return null;
  if (type !== 'income' && type !== 'expense') return null;

  const name = typeof category === 'string' && category ? category : 'Other';
  return {
    // New ids, because a file can repeat them and the app needs each one to be unique.
    id: `import-${Date.now()}-${index}`,
    title: typeof title === 'string' && title ? title : name,
    category: name,
    amount,
    type,
    date: typeof date === 'string' ? date : '',
    emoji: typeof emoji === 'string' ? emoji : undefined,
    iconBg: '',
  };
}

/** Reads a JSON backup: a list of transactions, or an object with a "transactions" list. */
export function parseBackup(text: string): ImportResult {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    return { status: 'error', message: 'This isn’t a JSON file. Only JSON backups can be imported.' };
  }

  const rows = Array.isArray(data) ? data : (data as { transactions?: unknown } | null)?.transactions;
  if (!Array.isArray(rows)) return { status: 'error', message: 'This file has no list of transactions.' };

  const transactions = rows.map(toTransaction).filter((t) => t !== null);
  if (transactions.length === 0) return { status: 'error', message: 'No transactions in this file could be read.' };
  return { status: 'ready', transactions, skipped: rows.length - transactions.length };
}
