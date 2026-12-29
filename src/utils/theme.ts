import { ACCENTS } from '@/constants/palette';
import { Accent, AppThemeMode } from '@/types/theme';

/** Older versions saved "dim" (the old default) or "lights-out". */
export function toThemeMode(saved: string | null | undefined): AppThemeMode {
  if (saved === 'lights-out') return 'black';
  return saved === 'dark' || saved === 'black' ? saved : 'light';
}

export function toAccent(saved: string | null | undefined): Accent {
  return saved && Object.hasOwn(ACCENTS, saved) ? (saved as Accent) : 'ocean';
}
