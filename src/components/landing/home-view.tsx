import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { dailyAllowance } from '@/utils/budget';
import { newestFirst } from '@/utils/period';
import { Button, TextButton } from '../ui/button';
import { EmptyState, Section } from '../ui/screen';
import { Txt } from '../ui/txt';
import { MonthSummary } from './month-summary';
import { SpendingOverview } from './spending-overview';
import { CategoryTiles } from './spending-section';
import { TodayHero } from './today-hero';
import { TransactionRow } from './transaction-row';
import { HomeViewProps } from './types';

export function HomeView({
  isDemo, onExitDemo, snapshot, monthlyBudget, onEditBudget, showCategorySplit,
  categories, transactions, onAddTransaction, onSeeAll, onOpenTransaction,
}: HomeViewProps) {
  const [isHidden, setIsHidden] = useState(false);

  return (
    <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
      <TodayHero
        allowance={dailyAllowance(monthlyBudget, snapshot.expenses, transactions)}
        budget={monthlyBudget}
        isHidden={isHidden}
        onToggleHidden={() => setIsHidden(!isHidden)}
        onEditBudget={onEditBudget}
      />

      <View className="w-full max-w-[640px] self-center px-5 pt-5">
        {isDemo ? (
          <View className="mb-5 flex-row items-center justify-between gap-3 px-1">
            <Txt variant="small" tone="muted" className="flex-1">You’re looking at sample data.</Txt>
            <TextButton label="Turn off" onPress={onExitDemo} />
          </View>
        ) : null}

        <MonthSummary snapshot={snapshot} hasIncome={transactions.some((t) => t.type === 'income')} isHidden={isHidden} />

        {transactions.length === 0 ? (
          <EmptyState title="Add your first transaction" message="Your week, categories and recent activity will show up here.">
            <Button label="Add transaction" onPress={onAddTransaction} />
          </EmptyState>
        ) : (
          <>
            <SpendingOverview transactions={transactions} monthlyBudget={monthlyBudget} isHidden={isHidden} />

            {showCategorySplit ? (
              <Section title="Where it went this month" action={<TextButton label="See all" onPress={onSeeAll} />}>
                {categories.length > 0 ? (
                  <CategoryTiles categories={categories} isHidden={isHidden} />
                ) : (
                  <Txt tone="muted">Nothing spent this month yet.</Txt>
                )}
              </Section>
            ) : null}

            <Section title="Recent" action={<TextButton label="See all" onPress={onSeeAll} />}>
              {newestFirst(transactions).slice(0, 5).map((tx) => (
                <TransactionRow key={tx.id} transaction={tx} showDay isHidden={isHidden} onPress={onOpenTransaction} />
              ))}
            </Section>
          </>
        )}
      </View>
    </ScrollView>
  );
}
