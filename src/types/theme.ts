export type AppThemeMode = 'light' | 'dark' | 'black';

export type Accent = 'ocean' | 'blue' | 'violet' | 'berry' | 'orange' | 'sky' | 'emerald' | 'gold' | 'plum' | 'graphite';

export interface AccentColors {
  label: string;
  /** Buttons and the Home header, in every theme */
  brand: string;
  /** Text you can tap, in Light */
  link: string;
  /** Charts and open tabs, in Dark and Black */
  bright: string;
  brightLink: string;
  /** Backgrounds in Light, with a hint of the color */
  page: string;
  raised: string;
  line: string;
}

export interface Palette {
  /** Screen background */
  page: string;
  /** Cards, sheets and the tab bar */
  surface: string;
  /** Controls that sit on a surface */
  raised: string;
  /** Hairlines and empty tracks */
  line: string;
  /** Main text */
  ink: string;
  /** Secondary text */
  muted: string;
  /** Main buttons, selection and the Home header */
  brand: string;
  onBrand: string;
  /** Text you can tap */
  link: string;
  /** Money coming in */
  positive: string;
  /** Money going out, in charts */
  spend: string;
  onSpend: string;
  /** Needs attention soon */
  warn: string;
  /** Over budget, debt and destructive actions */
  danger: string;
}
