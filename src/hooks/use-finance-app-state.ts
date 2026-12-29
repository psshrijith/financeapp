import { useState } from 'react';
import { BACKUP_CATEGORIES, CategoryItem } from '@/constants/categories';
import { DEFAULT_BUDGET, NO_ACCOUNTS, NO_TRANSACTIONS } from '@/constants/defaults';
import { DUMMY_FINANCIAL_SNAPSHOT, DUMMY_RECENT_TRANSACTIONS, DUMMY_SPENDING_CATEGORIES } from '@/data/dummy-finance-data';
import { RESTORED_TRANSACTIONS } from '@/data/restored-data-loader';
import { AccountItem, Transaction, TransactionInput } from '@/types/finance';
import { toAccent, toThemeMode } from '@/utils/theme';
import { calculateCurrentMonthStats, createNewTransaction } from '@/utils/transaction-helper';
import { usePasscodeLock } from './use-passcode-lock';
import { useSavedState } from './use-saved-state';

export function useFinanceAppState() {
  const lock = usePasscodeLock();

  const [savedTheme, setThemeMode] = useSavedState<string>('app_theme_mode', 'light');
  const [savedAccent, setAccent] = useSavedState<string>('app_accent', 'ocean');
  const [monthlyBudget, setMonthlyBudget] = useSavedState('app_monthly_budget', DEFAULT_BUDGET);
  const [managedCategories, setManagedCategories] = useSavedState('app_categories', BACKUP_CATEGORIES);
  const [userTransactions, setUserTransactions] = useSavedState('app_transactions', NO_TRANSACTIONS);
  const [userAccounts, setUserAccounts] = useSavedState('app_accounts', NO_ACCOUNTS);

  const [useDemoData, setUseDemoData] = useState(false);
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [isCategoryModalVisible, setIsCategoryModalVisible] = useState(false);
  const [isAddAccountModalVisible, setIsAddAccountModalVisible] = useState(false);
  const [isSetBudgetModalVisible, setIsSetBudgetModalVisible] = useState(false);
  const [isRolloverModalVisible, setIsRolloverModalVisible] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [isTransactionSheetVisible, setIsTransactionSheetVisible] = useState(false);

  const month = calculateCurrentMonthStats(userTransactions, monthlyBudget);
  const unspentAmount = Math.max(0, monthlyBudget - month.snapshot.expenses);

  const replaceTransactions = (transactions: Transaction[]) => {
    setUserTransactions(transactions);
    setUseDemoData(false);
  };

  const addAccount = (account: AccountItem) => setUserAccounts((prev) => [account, ...prev]);

  return {
    ...lock,

    themeMode: toThemeMode(savedTheme), setThemeMode, accent: toAccent(savedAccent), setAccent,
    useDemoData, setUseDemoData,
    isAddModalVisible, setIsAddModalVisible, isCategoryModalVisible, setIsCategoryModalVisible,
    isAddAccountModalVisible, setIsAddAccountModalVisible, isSetBudgetModalVisible, setIsSetBudgetModalVisible,
    isRolloverModalVisible, setIsRolloverModalVisible,
    selectedTransaction, isTransactionSheetVisible, setIsTransactionSheetVisible,

    monthlyBudget, unspentAmount, managedCategories, userAccounts,
    userTransactionCount: userTransactions.length,
    activeTransactions: useDemoData ? DUMMY_RECENT_TRANSACTIONS : userTransactions,
    activeSnapshot: useDemoData ? DUMMY_FINANCIAL_SNAPSHOT : month.snapshot,
    activeCategories: useDemoData ? DUMMY_SPENDING_CATEGORIES : month.categories,

    handleOpenTransaction: (transaction: Transaction) => {
      setSelectedTransaction(transaction);
      setIsTransactionSheetVisible(true);
    },
    handleAddTransaction: (input: TransactionInput) => setUserTransactions((prev) => [createNewTransaction(input), ...prev]),
    handleUpdateTransaction: (id: string, input: TransactionInput) =>
      setUserTransactions((prev) => prev.map((t) => (t.id === id ? { ...t, ...input } : t))),
    handleDeleteTransaction: (id: string) => setUserTransactions((prev) => prev.filter((t) => t.id !== id)),
    handleRestoreBackup: () => replaceTransactions(RESTORED_TRANSACTIONS),
    handleImportTransactions: replaceTransactions,
    handleClearTransactions: () => setUserTransactions([]),

    handleAddCategory: (category: CategoryItem) => setManagedCategories((prev) => [...prev, category]),
    handleRemoveCategory: (id: string) => setManagedCategories((prev) => prev.filter((c) => c.id !== id)),
    handleAddAccount: addAccount,
    handleDeleteAccount: (id: string) => setUserAccounts((prev) => prev.filter((a) => a.id !== id)),

    handleSaveMonthlyBudget: setMonthlyBudget,
    handleRolloverToBudget: () => {
      setMonthlyBudget(monthlyBudget + unspentAmount);
      setIsRolloverModalVisible(false);
    },
    handleMoveToSavings: () => {
      addAccount({ id: Date.now().toString(), name: 'Unspent Rollover', type: 'investment', amount: unspentAmount, emoji: '🏦', categoryName: 'Savings', color: '#10B981' });
      setIsRolloverModalVisible(false);
    },
  };
}

export type FinanceAppState = ReturnType<typeof useFinanceAppState>;
