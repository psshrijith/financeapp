import { describe, it, expect } from '@jest/globals';
import { parseBackup } from '../backup-parser';

const row = { id: 'x', title: 'Tea', category: 'Food', amount: 20, type: 'expense', date: '2026-12-01' };

describe('parseBackup', () => {
  it('reads a plain list or a "transactions" list, and gives every row its own id', () => {
    for (const file of [[row, row], { transactions: [row, row] }]) {
      const result = parseBackup(JSON.stringify(file));
      if (result.status !== 'ready') throw new Error('expected transactions');
      expect(result.transactions.map((t) => t.title)).toEqual(['Tea', 'Tea']);
      expect(new Set(result.transactions.map((t) => t.id)).size).toBe(2);
    }
  });

  it('skips broken rows and says how many', () => {
    const result = parseBackup(JSON.stringify([row, { ...row, amount: 'ten' }, { ...row, type: 'gift' }, null]));
    expect(result).toMatchObject({ status: 'ready', skipped: 3 });
  });

  it('explains files it cannot use', () => {
    for (const text of ['SQLite format 3', '{}', 'null', '[]']) expect(parseBackup(text).status).toBe('error');
  });
});
