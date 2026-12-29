import { TxtTone } from './types';

export const BUTTON_KINDS: Record<string, { box: string; tone: TxtTone }> = {
  primary: { box: 'bg-brand', tone: 'onBrand' },
  quiet: { box: 'bg-raised', tone: 'ink' },
  danger: { box: 'bg-danger/15', tone: 'danger' },
};

export const PIN_LENGTH = 4;

export const PIN_KEYS = [['1', '2', '3'], ['4', '5', '6'], ['7', '8', '9'], ['', '0', 'delete']];

export const VARIANTS = {
  display: 'font-sans-bd text-[46px] leading-[54px] tracking-tight',
  title: 'font-sans-bd text-[30px] leading-[36px] tracking-tight',
  figure: 'font-sans-bd text-[20px] leading-[26px]',
  heading: 'font-sans-bd text-[20px] leading-[26px]',
  body: 'font-sans text-[16px] leading-[22px]',
  strong: 'font-sans-md text-[16px] leading-[22px]',
  small: 'font-sans text-[14px] leading-[19px]',
  tab: 'font-sans-md text-[12px] leading-[16px]',
} as const;

export const TONES = {
  ink: 'text-ink',
  muted: 'text-muted',
  brand: 'text-brand',
  link: 'text-link',
  positive: 'text-positive',
  warn: 'text-warn',
  danger: 'text-danger',
  onBrand: 'text-on-brand',
  onSpend: 'text-on-spend',
} as const;

export const PLOT_HEIGHT = 130;

export const WEEKDAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

/** Drawn on a 24 x 24 grid. `shape` gets the soft fill when its tab is open. */
export const TAB_ICONS = {
  home: { shape: 'M4 11 12 4l8 7v7a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 18Z', detail: 'M9.5 16h5' },
  expenses: { shape: 'M11 5a8 8 0 1 0 8 8h-8Z', detail: 'M15 3.5A6.5 6.5 0 0 1 20.5 9H15Z' },
  networth: { shape: 'M16 4.5H6A2.5 2.5 0 0 0 3.5 7v10A2.5 2.5 0 0 0 6 19.5h12a2.5 2.5 0 0 0 2.5-2.5v-7A2.5 2.5 0 0 0 18 7.5H7', detail: 'M16 13.5h.01' },
  more: { shape: 'M18 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM12 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z', detail: 'M3.5 8H12M18 8h2.5M3.5 16H6M12 16h8.5' },
};

export const WAVE_HEIGHT = 22;
/** Two identical waves, each 100 wide. */
export const WAVE_PATH = 'M0 11Q25 -7 50 11T100 11T150 11T200 11V22H0Z';

/** Uneven sizes and speeds, so the bubbles never rise in step. */
export const BUBBLES = [
  { left: '12%', size: 7, seconds: 6, delay: 0 },
  { left: '34%', size: 4, seconds: 5, delay: 2.2 },
  { left: '58%', size: 9, seconds: 8, delay: 1 },
  { left: '74%', size: 5, seconds: 5.5, delay: 3.1 },
  { left: '88%', size: 7, seconds: 7, delay: 0.6 },
] as const;
