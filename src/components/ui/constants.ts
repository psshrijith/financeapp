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
