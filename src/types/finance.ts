import { Ionicons } from '@expo/vector-icons';

export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  title: string;
  category: string;
  amount: number;
  date: string;
  type: TransactionType;
  icon?: keyof typeof Ionicons.glyphMap;
  emoji?: string;
  iconBg: string;
}

export interface SpendingCategory {
  id: string;
  name: string;
  amount: number;
  ofBudget: number;
  percentage: number;
  emoji?: string;
  changePercent?: number;
  changePercentage?: string;
  changeDirection?: 'up' | 'down';
  budgetString?: string;
  progressLineColor?: string;
}


export interface FinancialInsight {
  title: string;
  highlightText: string;
  amount: number;
  totalBudget: number;
  daysLeft: number;
  percentageChange: number;
}

export interface UpcomingBill {
  id: string;
  title: string;
  amount: number;
  dueDateText: string;
}

export interface NetWorthBreakdownItem {
  id: string;
  name: string;
  category: string;
  amount: number;
  percentageOfAssets: string;
  dotColor: string;
  isLiability?: boolean;
}

export interface NetWorthData {
  totalNetWorth: number;
  monthlyChange: number;
  assets: number;
  liabilities: number;
  breakdown: NetWorthBreakdownItem[];
}

export type AccountType = 'bank' | 'cash' | 'investment' | 'emergency' | 'liability';

export interface AccountItem {
  id: string;
  name: string;
  type: AccountType;
  amount: number;
  emoji: string;
  categoryName: string;
  color: string;
}

/** A month (both set), a whole year (month is null) or all time (both null). Month is 0-11. */
export interface Period {
  year: number | null;
  month: number | null;
}

export interface SpendBar {
  /** Full name, e.g. "14 Dec" */
  label: string;
  /** Short name for the axis, e.g. "14" */
  tick: string;
  amount: number;
}

export interface DailyAllowance {
  /** Days left in the month, counting today */
  daysLeft: number;
  /** What's left of the month's budget. Negative when over. */
  leftThisMonth: number;
  spentToday: number;
  /** What can still be spent today without eating into the other days. Negative when today's share is used up. */
  leftToday: number;
}

export interface DayGroup {
  dateLabel: string;
  total: number;
  items: Transaction[];
}

export type SpendRange = 'week' | 'month' | 'year';

export interface SpendSummary {
  title: string;
  bars: SpendBar[];
  /** The bar that includes today */
  current: number;
  /** Name and size of the budget for one bar, as a share of the month's budget */
  budgetLabel: string;
  budgetShare: number;
}

/** What the add and edit forms produce. */
export interface TransactionInput {
  title: string;
  amount: number;
  type: TransactionType;
  category: string;
  emoji: string;
  date: string;
}

export type ImportResult =
  | { status: 'cancelled' }
  | { status: 'error'; message: string }
  | { status: 'ready'; transactions: Transaction[]; skipped: number };
