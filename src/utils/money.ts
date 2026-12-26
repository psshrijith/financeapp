/** Formats rupees with Indian grouping. Whole amounts have no decimals: ₹1,24,500 */
export function formatMoney(amount: number, options: { whole?: boolean } = {}): string {
  const value = options.whole ? Math.round(amount) : Math.round(amount * 100) / 100;
  const digits = Number.isInteger(value) ? 0 : 2;
  const text = Math.abs(value).toLocaleString('en-IN', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
  return `${value < 0 ? '−' : ''}₹${text}`;
}

/** Reads a typed amount such as "1,250.50". Returns 0 when it isn't a number. */
export function parseAmount(text: string): number {
  return parseFloat(text.replace(/[^0-9.]/g, '')) || 0;
}
