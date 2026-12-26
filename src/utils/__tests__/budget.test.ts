import { describe, expect, it } from '@jest/globals';
import { Transaction } from '@/types/finance';
import { toThemeMode } from '@/utils/theme';
import { dailyAllowance } from '../budget';

const now = new Date(2026, 11, 22); // 10 days left, counting today
const tx = (date: string, amount: number, type: Transaction['type'] = 'expense'): Transaction => ({
  id: date, date, amount, type, title: '', category: 'Food', iconBg: '',
});

describe('budget', () => {
  it('shares what is left over the remaining days', () => {
    expect(dailyAllowance(10000, 0, [], now)).toEqual({ daysLeft: 10, leftThisMonth: 10000, spentToday: 0, leftToday: 1000 });
  });

  it("takes today's spending off today's share only", () => {
    const result = dailyAllowance(10000, 300, [tx('2026-12-22', 300), tx('2026-12-22', 999, 'income')], now);
    expect(result.leftToday).toBe(700);
    expect(result.leftThisMonth).toBe(9700);
  });

  it("goes negative once today's share is used", () => {
    expect(dailyAllowance(10000, 1500, [tx('Today', 1500)], now).leftToday).toBe(-500);
  });

  it('understands themes saved by older versions', () => {
    expect(toThemeMode('dim')).toBe('light');
    expect(toThemeMode('lights-out')).toBe('black');
    expect(toThemeMode('dark')).toBe('dark');
  });
});
