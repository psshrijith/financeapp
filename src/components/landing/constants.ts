import { SpendRange, TransactionType } from '@/types/finance';
import { Tab } from './types';

export const TRANSACTION_TYPES: { value: TransactionType; label: string }[] = [
  { value: 'expense', label: 'Expense' },
  { value: 'income', label: 'Income' },
];

export const NO_CATEGORY = { id: 'other', name: 'Other', emoji: '📦' };

export const LEFT_TABS: Tab[] = [
  { key: 'home', label: 'Home' },
  { key: 'expenses', label: 'Expenses' },
];

export const RIGHT_TABS: Tab[] = [
  { key: 'networth', label: 'Net worth' },
  { key: 'more', label: 'Settings' },
];

export const SPEND_RANGES: SpendRange[] = ['week', 'month', 'year'];

export const RECENT_DAYS = 5;

export const TANK_HEIGHT = 372;
