import { SpendRange, TransactionType } from '@/types/finance';
import { Tab } from './types';

export const TRANSACTION_TYPES: { value: TransactionType; label: string }[] = [
  { value: 'expense', label: 'Expense' },
  { value: 'income', label: 'Income' },
];

export const NO_CATEGORY = { id: 'other', name: 'Other', emoji: '📦' };

export const LEFT_TABS: Tab[] = [
  { key: 'home', label: 'Home', icon: 'home-outline', activeIcon: 'home' },
  { key: 'expenses', label: 'Expenses', icon: 'bar-chart-outline', activeIcon: 'bar-chart' },
];

export const RIGHT_TABS: Tab[] = [
  { key: 'networth', label: 'Net worth', icon: 'wallet-outline', activeIcon: 'wallet' },
  { key: 'more', label: 'Settings', icon: 'settings-outline', activeIcon: 'settings' },
];

export const SPEND_RANGES: { value: SpendRange; label: string }[] = [
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
  { value: 'year', label: 'Year' },
];
