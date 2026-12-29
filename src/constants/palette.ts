import { Accent, AccentColors, AppThemeMode, Palette } from '@/types/theme';

/**
 * The colors people can choose in Settings. To add one, add it here and to `Accent`.
 * White text sits on `brand`, so keep it dark enough. A test checks that everything stays readable.
 */
export const ACCENTS: Record<Accent, AccentColors> = {
  ocean: { label: 'Ocean', brand: '#0B7285', link: '#0A6373', bright: '#3FC1D6', brightLink: '#6FD3E3', page: '#F2F7F8', raised: '#E6EFF1', line: '#D6E3E6' },
  blue: { label: 'Blue', brand: '#3D4EFF', link: '#3040E0', bright: '#7C8AFF', brightLink: '#97A3FF', page: '#F4F5FA', raised: '#ECEEF6', line: '#DFE2EE' },
  violet: { label: 'Violet', brand: '#6A3DE8', link: '#5A2FD0', bright: '#A78BFA', brightLink: '#BBA5FF', page: '#F7F5FC', raised: '#EEEAF8', line: '#E1DBF0' },
  berry: { label: 'Berry', brand: '#B8265F', link: '#A31F53', bright: '#F47BA8', brightLink: '#FF9CC0', page: '#FBF5F7', raised: '#F4E9EE', line: '#EADAE1' },
  orange: { label: 'Orange', brand: '#B9480F', link: '#A03D0B', bright: '#FF9A5C', brightLink: '#FFB07F', page: '#FAF6F2', raised: '#F3EBE4', line: '#E8DCD2' },
  sky: { label: 'Sky', brand: '#0369A1', link: '#075985', bright: '#4FB8F0', brightLink: '#86D0F7', page: '#F2F7FB', raised: '#E5EEF5', line: '#D5E1EB' },
  emerald: { label: 'Emerald', brand: '#0A7A50', link: '#086743', bright: '#3CCB92', brightLink: '#72DDB1', page: '#F2F8F5', raised: '#E5F0EA', line: '#D4E4DC' },
  gold: { label: 'Gold', brand: '#8A6200', link: '#765400', bright: '#E8B93E', brightLink: '#F2CE6E', page: '#FAF8F0', raised: '#F2EDDF', line: '#E5DECA' },
  plum: { label: 'Plum', brand: '#8B2A94', link: '#77227F', bright: '#DE8AE6', brightLink: '#EBA9F1', page: '#FAF5FB', raised: '#F2E8F4', line: '#E7D9E9' },
  graphite: { label: 'Graphite', brand: '#454C5E', link: '#3A4152', bright: '#B4BCD0', brightLink: '#CBD2E2', page: '#F5F6F8', raised: '#EBEDF1', line: '#DDE0E7' },
};

const DARK_SURFACES = {
  dark: { page: '#0A0B10', surface: '#14161F', raised: '#20232F', line: '#2C3040' },
  black: { page: '#000000', surface: '#101116', raised: '#1B1D26', line: '#282B38' },
};

/** Every color in the app comes from here. The chosen color marks what matters; the rest is neutral. */
export function buildPalette(mode: AppThemeMode, accent: Accent): Palette {
  const { brand, link, bright, brightLink, page, raised, line } = ACCENTS[accent];
  if (mode === 'light') {
    return {
      page, surface: '#FFFFFF', raised, line,
      ink: '#0C0E16', muted: '#5C6173', brand, onBrand: '#FFFFFF', link,
      positive: '#087A4C', spend: brand, onSpend: '#FFFFFF', warn: '#8F5400', danger: '#C9302A',
    };
  }
  return {
    ...DARK_SURFACES[mode],
    ink: '#F4F5FA', muted: '#9BA1B5', brand, onBrand: '#FFFFFF', link: brightLink,
    positive: '#3DD598', spend: bright, onSpend: '#0A0B10', warn: '#F0B04A', danger: '#FF7D75',
  };
}
