import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Button, TextButton } from '../ui/button';
import { Rise } from '../ui/rise';
import { EmptyState, Section } from '../ui/screen';
import { Txt } from '../ui/txt';
import { BudgetTank } from './budget-tank';
import { RecentDays } from './recent-days';
import { SpentTotals } from './spent-totals';
import { HomeViewProps } from './types';

export function HomeView({ isDemo, onExitDemo, snapshot, monthlyBudget, onEditBudget, transactions, onAddTransaction, onSeeAll, onOpenTransaction }: HomeViewProps) {
  const [isHidden, setIsHidden] = useState(false);
  // Without income there is no real balance to show, only a budget.
  const hasIncome = transactions.some((t) => t.type === 'income');

  return (
    <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
      <BudgetTank
        spent={snapshot.expenses}
        budget={monthlyBudget}
        balance={hasIncome ? snapshot.totalBalance : null}
        isHidden={isHidden}
        onToggleHidden={() => setIsHidden(!isHidden)}
        onEditBudget={onEditBudget}
      />

      <View className="w-full max-w-[640px] self-center px-5 pt-7">
        {isDemo ? (
          <View className="mb-5 flex-row items-center justify-between gap-3 px-1">
            <Txt variant="small" tone="muted" className="flex-1">You’re looking at sample data.</Txt>
            <TextButton label="Turn off" onPress={onExitDemo} />
          </View>
        ) : null}

        {transactions.length === 0 ? (
          <EmptyState title="Add your first transaction" message="Your recent activity will show up here.">
            <Button label="Add transaction" onPress={onAddTransaction} />
          </EmptyState>
        ) : (
          <>
            <Rise order={1}><SpentTotals transactions={transactions} isHidden={isHidden} /></Rise>
            <Section title="Recent" action={<TextButton label="See all" onPress={onSeeAll} />}>
              <RecentDays transactions={transactions} isHidden={isHidden} onOpenTransaction={onOpenTransaction} />
            </Section>
          </>
        )}
      </View>
    </ScrollView>
  );
}
