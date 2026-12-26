import { AccountItem } from '@/types/finance';

export interface AddAccountModalProps {
  visible: boolean;
  onClose: () => void;
  onAddAccount: (account: AccountItem) => void;
}

export interface NetWorthPageProps {
  accounts: AccountItem[];
  onAddAccount: () => void;
  onDeleteAccount: (id: string) => void;
}
