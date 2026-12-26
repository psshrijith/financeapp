import { describe, expect, it } from '@jest/globals';
import { formatMoney, parseAmount } from '../money';

describe('money', () => {
  it('uses Indian grouping and only shows decimals when needed', () => {
    expect(formatMoney(124500)).toBe('₹1,24,500');
    expect(formatMoney(99.5)).toBe('₹99.50');
    expect(formatMoney(99.5, { whole: true })).toBe('₹100');
  });

  it('puts the minus sign before the rupee sign', () => {
    expect(formatMoney(-450)).toBe('−₹450');
  });

  it('reads typed amounts', () => {
    expect(parseAmount('₹1,250.50')).toBe(1250.5);
    expect(parseAmount('abc')).toBe(0);
  });
});
