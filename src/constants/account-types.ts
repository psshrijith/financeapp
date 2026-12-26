import { AccountType } from '@/types/finance';

/**
 * Asset colors were checked for color-blind separation in this order, on the
 * light and dark cards. Keep the order if you change or add one.
 */
export const ACCOUNT_TYPES: { type: AccountType; label: string; emoji: string; color: string }[] = [
  { type: 'bank', label: 'Bank account', emoji: '🏦', color: '#3987E5' },
  { type: 'cash', label: 'Cash or wallet', emoji: '💵', color: '#199E70' },
  { type: 'investment', label: 'Funds and deposits', emoji: '📈', color: '#C98500' },
  { type: 'emergency', label: 'Emergency fund', emoji: '🛡️', color: '#9085E9' },
  { type: 'liability', label: 'Loan or debt', emoji: '💳', color: '#C4321C' },
];
