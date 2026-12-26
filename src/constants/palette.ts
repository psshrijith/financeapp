import { AppThemeMode, Palette } from '@/types/theme';

const ELECTRIC_BLUE = '#3D4EFF';

const darkInks = {
  ink: '#F4F5FA', muted: '#9BA1B5', brand: ELECTRIC_BLUE, onBrand: '#FFFFFF', link: '#97A3FF',
  positive: '#3DD598', spend: '#7C8AFF', onSpend: '#0A0B10', warn: '#F0B04A', danger: '#FF7D75',
};

/**
 * The only place theme colors are defined. Everything is a cool neutral except
 * one electric blue, so the color always points at what matters.
 */
export const PALETTES: Record<AppThemeMode, Palette> = {
  light: {
    page: '#F4F5FA', surface: '#FFFFFF', raised: '#ECEEF6', line: '#DFE2EE',
    ink: '#0C0E16', muted: '#5C6173', brand: ELECTRIC_BLUE, onBrand: '#FFFFFF', link: '#3040E0',
    positive: '#087A4C', spend: ELECTRIC_BLUE, onSpend: '#FFFFFF', warn: '#8F5400', danger: '#C9302A',
  },
  dark: { ...darkInks, page: '#0A0B10', surface: '#14161F', raised: '#20232F', line: '#2C3040' },
  black: { ...darkInks, page: '#000000', surface: '#101116', raised: '#1B1D26', line: '#282B38' },
};
