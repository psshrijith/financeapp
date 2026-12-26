import { FinanceAppState } from '@/hooks/use-finance-app-state';
import { CategoryManagerModal } from '../categories/category-manager-modal';
import { SetBudgetModal } from '../more/set-budget-modal';
import { AddAccountModal } from '../net-worth/add-account-modal';
import { FirstTimeSecurityModal } from '../passcode/first-time-security-modal';
import { PasscodeLockOverlay } from '../passcode/passcode-lock-overlay';
import { PasscodeSetupModal } from '../passcode/passcode-setup-modal';
import { AddTransactionModal } from './add-transaction-modal';
import { TransactionSheet } from './transaction-sheet';
import { UnspentRolloverModal } from './unspent-rollover-modal';

/** Every sheet and full-screen overlay that can open from more than one screen. */
export function AppModals({ state }: { state: FinanceAppState }) {
  return (
    <>
      <PasscodeLockOverlay
        visible={state.isAppLocked}
        onUnlock={state.handleUnlockApp}
      />

      <FirstTimeSecurityModal
        visible={state.isFirstTimeSecurityModalVisible}
        onSetupPasscode={state.handleOpenSetupFromFirstTime}
        onSkip={state.handleDismissFirstTimeSecurity}
      />

      <PasscodeSetupModal
        visible={state.isPasscodeSetupModalVisible}
        isChangingPasscode={state.isChangingPasscode}
        currentPasscode={state.appPasscode}
        onClose={() => state.setIsPasscodeSetupModalVisible(false)}
        onSavePasscode={state.handleSavePasscode}
      />

      <AddTransactionModal
        visible={state.isAddModalVisible}
        onClose={() => state.setIsAddModalVisible(false)}
        categories={state.managedCategories}
        onAddTransaction={state.handleAddTransaction}
      />

      <TransactionSheet
        visible={state.isTransactionSheetVisible}
        transaction={state.selectedTransaction}
        categories={state.managedCategories}
        isReadOnly={state.useDemoData}
        onUpdate={state.handleUpdateTransaction}
        onDelete={state.handleDeleteTransaction}
        onClose={() => state.setIsTransactionSheetVisible(false)}
      />

      <CategoryManagerModal
        visible={state.isCategoryModalVisible}
        onClose={() => state.setIsCategoryModalVisible(false)}
        categories={state.managedCategories}
        onAddCategory={state.handleAddCategory}
        onRemoveCategory={state.handleRemoveCategory}
      />

      <AddAccountModal
        visible={state.isAddAccountModalVisible}
        onClose={() => state.setIsAddAccountModalVisible(false)}
        onAddAccount={state.handleAddAccount}
      />

      <SetBudgetModal
        visible={state.isSetBudgetModalVisible}
        currentBudget={state.monthlyBudget}
        onClose={() => state.setIsSetBudgetModalVisible(false)}
        onSaveBudget={state.handleSaveMonthlyBudget}
      />

      <UnspentRolloverModal
        visible={state.isRolloverModalVisible}
        unspentAmount={state.unspentAmount}
        monthlyBudget={state.monthlyBudget}
        onAddToBudget={state.handleRolloverToBudget}
        onMoveToSavings={state.handleMoveToSavings}
        onClose={() => state.setIsRolloverModalVisible(false)}
      />
    </>
  );
}
