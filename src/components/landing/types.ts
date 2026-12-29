import { CategoryItem } from '@/constants/categories';
import { DayGroup, Transaction, TransactionInput } from '@/types/finance';

export type TabType = 'home' | 'expenses' | 'networth' | 'more';

export interface Tab {
  key: TabType;
  label: string;
}

export interface BottomNavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  onPressAdd: () => void;
}

export interface BudgetMeterProps {
  spent: number;
  budget: number;
  isCurrentMonth: boolean;
  onEdit: () => void;
  onMoveUnspent?: () => void;
}

export interface HomeViewProps {
  isDemo: boolean;
  onExitDemo: () => void;
  snapshot: Snapshot;
  monthlyBudget: number;
  onEditBudget: () => void;
  transactions: Transaction[];
  onAddTransaction: () => void;
  onSeeAll: () => void;
  onOpenTransaction: (transaction: Transaction) => void;
}

export interface Snapshot {
  totalBalance: number;
  monthlyChange: number;
  income: number;
  expenses: number;
  saved: number;
  savingsRate: number;
}

export interface CategoryTotal {
  name: string;
  emoji?: string;
  amount: number;
}

export interface CategoryProps {
  categories: CategoryTotal[];
  isHidden?: boolean;
}

export interface TransactionRowProps {
  transaction: Transaction;
  /** Leave off when the list already has day headings. */
  showDay?: boolean;
  isHidden?: boolean;
  onPress: (transaction: Transaction) => void;
}

export interface UnspentRolloverModalProps {
  visible: boolean;
  unspentAmount: number;
  monthlyBudget: number;
  onAddToBudget: () => void;
  onMoveToSavings: () => void;
  onClose: () => void;
}

export interface AddTransactionModalProps {
  visible: boolean;
  categories: CategoryItem[];
  onClose: () => void;
  onAddTransaction: (input: TransactionInput) => void;
}

export interface CategoryPickerProps {
  categories: { name: string; emoji: string }[];
  selected: string;
  onSelect: (name: string) => void;
}

export interface TransactionFormProps {
  categories: { name: string; emoji: string }[];
  initial?: Transaction;
  onSubmit: (input: TransactionInput) => void;
}

export interface TransactionSheetProps {
  visible: boolean;
  transaction: Transaction | null;
  categories: CategoryItem[];
  /** Sample data can be looked at but not changed. */
  isReadOnly: boolean;
  onUpdate: (id: string, input: TransactionInput) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
}

export interface BudgetTankProps {
  spent: number;
  budget: number;
  /** null when no income has been added */
  balance: number | null;
  isHidden: boolean;
  onToggleHidden: () => void;
  onEditBudget: () => void;
}

export interface SpentTotalsProps {
  transactions: Transaction[];
  isHidden: boolean;
}

export interface DayRowProps {
  group: DayGroup;
  isOpen: boolean;
  isHidden?: boolean;
  onToggle: (day: string) => void;
}

export interface RecentDaysProps {
  transactions: Transaction[];
  isHidden: boolean;
  onOpenTransaction: (transaction: Transaction) => void;
}
