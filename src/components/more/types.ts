import { Ionicons } from '@expo/vector-icons';
import { Transaction } from '@/types/finance';
import { AppThemeMode } from '@/types/theme';

export interface DataSettingsProps {
  transactionCount: number;
  onRestoreBackup: () => void;
  onImport: (transactions: Transaction[]) => void;
  onClearTransactions: () => void;
  useDemoData: boolean;
  onToggleDemoData: (value: boolean) => void;
}

export interface MorePageProps extends PrivacySettingsProps, DataSettingsProps {
  themeMode: AppThemeMode;
  onSelectTheme: (mode: AppThemeMode) => void;
  monthlyBudget: number;
  onSetMonthlyBudget: () => void;
  categoryCount: number;
  onManageCategories: () => void;
  showCategorySplit: boolean;
  onToggleCategorySplit: (value: boolean) => void;
}

export interface PrivacySettingsProps {
  isAppLockEnabled: boolean;
  hasPasscode: boolean;
  onToggleAppLock: () => void;
  onChangePasscode: () => void;
  onLockApp: () => void;
}

export interface SetBudgetModalProps {
  visible: boolean;
  currentBudget: number;
  onClose: () => void;
  onSaveBudget: (budget: number) => void;
}

export interface SettingRowProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  detail?: string;
  value?: string;
  onPress?: () => void;
  toggle?: { value: boolean; onChange: (value: boolean) => void };
}

export interface Confirmation {
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}
