import React, { createContext, useContext } from 'react';
import { View, ViewProps } from 'react-native';
import { vars } from 'nativewind';
import { PALETTES } from '@/constants/palette';
import { AppThemeMode, Palette } from '@/types/theme';

const ThemeModeContext = createContext<AppThemeMode>('light');

/** Tailwind reads "31 34 40" so that it can add opacity, as in bg-brand/20. */
function toChannels(hex: string): string {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(' ');
}

function toVars(p: Palette) {
  return vars({
    '--page': toChannels(p.page),
    '--surface': toChannels(p.surface),
    '--raised': toChannels(p.raised),
    '--line': toChannels(p.line),
    '--ink': toChannels(p.ink),
    '--muted': toChannels(p.muted),
    '--brand': toChannels(p.brand),
    '--on-brand': toChannels(p.onBrand),
    '--link': toChannels(p.link),
    '--positive': toChannels(p.positive),
    '--spend': toChannels(p.spend),
    '--on-spend': toChannels(p.onSpend),
    '--warn': toChannels(p.warn),
    '--danger': toChannels(p.danger),
  });
}

const THEME_VARS = { light: toVars(PALETTES.light), dark: toVars(PALETTES.dark), black: toVars(PALETTES.black) };

export function ThemeModeProvider({ mode, children }: { mode: AppThemeMode; children: React.ReactNode }) {
  return <ThemeModeContext.Provider value={mode}>{children}</ThemeModeContext.Provider>;
}

/** Raw colors, for things that can't take a className, such as icons and switches. */
export function usePalette(): Palette {
  return PALETTES[useContext(ThemeModeContext)];
}

/**
 * Gives everything inside it the current theme's colors.
 * Each Modal needs its own, because on web a Modal is drawn outside the main tree.
 */
export function ThemeScope({ style, ...props }: ViewProps) {
  const mode = useContext(ThemeModeContext);
  return <View {...props} style={[{ flex: 1 }, THEME_VARS[mode], style]} />;
}
