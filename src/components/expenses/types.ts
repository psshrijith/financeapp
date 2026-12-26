import { Period, Transaction } from '@/types/finance';

export interface ExpenseAnalyticsPageProps {
  transactions: Transaction[];
  monthlyBudget: number;
  onSetMonthlyBudget: () => void;
  onMoveUnspent?: () => void;
  onOpenTransaction: (transaction: Transaction) => void;
}

export interface PeriodSelectorProps {
  period: Period;
  /** Newest first */
  years: number[];
  onChange: (period: Period) => void;
}
