import { useState } from 'react';
import { View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useFinanceAppState } from '@/hooks/use-finance-app-state';
import { ExpenseAnalyticsPage } from '../expenses/expense-analytics-page';
import { MorePage } from '../more/more-page';
import { NetWorthPage } from '../net-worth/net-worth-page';
import { ThemeModeProvider, ThemeScope } from '../ui/theme-scope';
import { AppModals } from './app-modals';
import { BottomNavigation } from './bottom-navigation';
import { HomeView } from './home-view';
import { TabType } from './types';

export function LandingPage() {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const state = useFinanceAppState();

  const handlePressAdd = () => {
    state.setIsAddModalVisible(true);
  };

  return (
    <ThemeModeProvider mode={state.themeMode}>
      <ThemeScope>
        {/* Home's header is blue in every theme, so it always needs light status bar icons. */}
        <StatusBar style={activeTab !== 'home' && state.themeMode === 'light' ? 'dark' : 'light'} />
        <View className="flex-1 bg-page">
          {activeTab === 'expenses' ? (
            <ExpenseAnalyticsPage
              transactions={state.activeTransactions}
              monthlyBudget={state.monthlyBudget}
              onSetMonthlyBudget={() => state.setIsSetBudgetModalVisible(true)}
              onMoveUnspent={state.useDemoData ? undefined : () => state.setIsRolloverModalVisible(true)}
              onOpenTransaction={state.handleOpenTransaction}
            />
          ) : activeTab === 'networth' ? (
            <NetWorthPage
              accounts={state.userAccounts}
              onAddAccount={() => state.setIsAddAccountModalVisible(true)}
              onDeleteAccount={state.handleDeleteAccount}
            />
          ) : activeTab === 'more' ? (
            <MorePage
              showCategorySplit={state.showCategorySplit}
              onToggleCategorySplit={state.setShowCategorySplit}
              useDemoData={state.useDemoData}
              onToggleDemoData={state.setUseDemoData}
              onRestoreBackup={state.handleRestoreBackup}
              onImport={state.handleImportTransactions}
              onClearTransactions={state.handleClearTransactions}
              onManageCategories={() => state.setIsCategoryModalVisible(true)}
              onSetMonthlyBudget={() => state.setIsSetBudgetModalVisible(true)}
              monthlyBudget={state.monthlyBudget}
              themeMode={state.themeMode}
              onSelectTheme={state.setThemeMode}
              categoryCount={state.managedCategories.length}
              transactionCount={state.userTransactionCount}
              isAppLockEnabled={state.isAppLockEnabled}
              hasPasscode={Boolean(state.appPasscode)}
              onToggleAppLock={state.handleToggleAppLock}
              onChangePasscode={state.handleStartChangePasscode}
              onLockApp={state.handleLockApp}
            />
          ) : (
            <HomeView
              isDemo={state.useDemoData}
              onExitDemo={() => state.setUseDemoData(false)}
              snapshot={state.activeSnapshot}
              monthlyBudget={state.monthlyBudget}
              onEditBudget={() => state.setIsSetBudgetModalVisible(true)}
              showCategorySplit={state.showCategorySplit}
              categories={state.activeCategories}
              transactions={state.activeTransactions}
              onAddTransaction={handlePressAdd}
              onSeeAll={() => setActiveTab('expenses')}
              onOpenTransaction={state.handleOpenTransaction}
            />
          )}
        </View>

        <BottomNavigation
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onPressAdd={handlePressAdd}
        />

        <AppModals state={state} />
    </ThemeScope>
    </ThemeModeProvider>
  );
}

export default LandingPage;
