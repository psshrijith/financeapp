import { describe, expect, it } from '@jest/globals';
import { ACCENTS, buildPalette } from '@/constants/palette';
import { Accent, AppThemeMode } from '@/types/theme';
import { toAccent, toThemeMode } from '../theme';

/** How easy text is to read on a background. 4.5 is the accepted minimum. */
function contrast(a: string, b: string): number {
  const light = (hex: string) => {
    const [r, g, bl] = [1, 3, 5]
      .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [low, high] = [light(a), light(b)].sort((x, y) => x - y);
  return (high + 0.05) / (low + 0.05);
}

describe('toThemeMode', () => {
  it('understands themes saved by older versions', () => {
    expect(toThemeMode('dim')).toBe('light');
    expect(toThemeMode('lights-out')).toBe('black');
    expect(toThemeMode('dark')).toBe('dark');
  });
});

describe('colors', () => {
  it('falls back to Ocean for a color it does not know', () => {
    expect(toAccent('berry')).toBe('berry');
    expect(toAccent('toString')).toBe('ocean');
    expect(toAccent(null)).toBe('ocean');
  });

  it('keeps text readable in every color and theme', () => {
    for (const accent of Object.keys(ACCENTS) as Accent[]) {
      for (const mode of ['light', 'dark', 'black'] as AppThemeMode[]) {
        const p = buildPalette(mode, accent);
        const pairs = [[p.onBrand, p.brand], [p.link, p.page], [p.link, p.surface], [p.muted, p.page], [p.muted, p.raised], [p.positive, p.page], [p.danger, p.page], [p.danger, p.surface]];
        const tooLow = pairs.filter(([text, back]) => contrast(text, back) < 4.5);
        expect({ accent, mode, tooLow }).toEqual({ accent, mode, tooLow: [] });
      }
    }
  });
});
