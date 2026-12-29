import { Ionicons } from '@expo/vector-icons';
import { Transaction } from '@/types/finance';
import { Accent, AppThemeMode } from '@/types/theme';

export interface DataSettingsProps {
  transactionCount: number;
  onRestoreBackup: () => void;
  onImport: (transactions: Transaction[]) => void;
  onClearTransactions: () => void;
  useDemoData: boolean;
  onToggleDemoData: (value: boolean) => void;
}

export interface AppearanceSettingsProps {
  themeMode: AppThemeMode;
  onSelectTheme: (mode: AppThemeMode) => void;
  accent: Accent;
  onSelectAccent: (accent: Accent) => void;
}

export interface MorePageProps extends AppearanceSettingsProps, PrivacySettingsProps, DataSettingsProps {
  monthlyBudget: number;
  onSetMonthlyBudget: () => void;
  categoryCount: number;
  onManageCategories: () => void;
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
