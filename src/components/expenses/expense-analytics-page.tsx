import { useMemo, useState } from 'react';
import { SectionList, View } from 'react-native';
import { useOpenDays } from '@/hooks/use-open-days';
import { Transaction } from '@/types/finance';
import { formatMoney } from '@/utils/money';
import { availableYears, buildSpendBars, currentPeriod, filterByPeriod, groupByDay, isSamePeriod, periodLabel } from '@/utils/period';
import { BudgetMeter } from '../landing/budget-meter';
import { DayRow } from '../landing/day-row';
import { CategoryBars } from '../landing/spending-section';
import { TransactionRow } from '../landing/transaction-row';
import { CategoryTotal } from '../landing/types';
import { TextButton } from '../ui/button';
import { EmptyState, ScreenHeader, Section } from '../ui/screen';
import { BigNumber } from '../ui/big-number';
import { SpendChart } from '../ui/spend-chart';
import { Txt } from '../ui/txt';
import { TOP_CATEGORIES } from './constants';
import { PeriodSelector } from './period-selector';
import { ExpenseAnalyticsPageProps } from './types';

function totalsByCategory(expenses: Transaction[]): CategoryTotal[] {
  const totals = new Map<string, CategoryTotal>();
  expenses.forEach((t) => {
    const name = t.category.split(' · ')[0] || 'Other';
    const total = totals.get(name) ?? { name, emoji: t.emoji, amount: 0 };
    total.amount += t.amount;
    totals.set(name, total);
  });
  return [...totals.values()].sort((a, b) => b.amount - a.amount);
}

export function ExpenseAnalyticsPage({ transactions, monthlyBudget, onSetMonthlyBudget, onMoveUnspent, onOpenTransaction }: ExpenseAnalyticsPageProps) {
  const [period, setPeriod] = useState(() => currentPeriod());
  const { isOpen, toggle } = useOpenDays();
  const [showAllCategories, setShowAllCategories] = useState(false);

  const years = useMemo(() => availableYears(transactions), [transactions]);
  const data = useMemo(() => {
    const inPeriod = filterByPeriod(transactions, period);
    const expenses = inPeriod.filter((t) => t.type === 'expense');
    return {
      spent: expenses.reduce((sum, t) => sum + t.amount, 0),
      income: inPeriod.reduce((sum, t) => (t.type === 'income' ? sum + t.amount : sum), 0),
      count: expenses.length,
      categories: totalsByCategory(expenses),
      bars: buildSpendBars(inPeriod, period),
      days: groupByDay(expenses),
    };
  }, [transactions, period]);

  // A day with one expense shows it directly. The others are empty until they are opened.
  const sections = data.days.map((group) => {
    const isSingle = group.items.length === 1;
    return { group, isSingle, data: isSingle || isOpen(group.dateLabel) ? group.items : [] };
  });

  const isCurrentMonth = isSamePeriod(period, currentPeriod());
  const hasMore = data.categories.length > TOP_CATEGORIES;

  const header = (
    <View>
      <ScreenHeader title="Expenses" />
      <PeriodSelector period={period} years={years} onChange={setPeriod} />

      {data.count === 0 ? (
        <EmptyState title="Nothing spent" message={`There are no expenses for ${periodLabel(period).replace('All time', 'any period')}.`} />
      ) : (
        <>
          <View className="mb-5">
            <Txt variant="small" tone="muted">Spent</Txt>
            <BigNumber value={formatMoney(data.spent, { whole: true })} />
            <Txt variant="small" tone="muted">
              {`${data.count.toLocaleString('en-IN')} ${data.count === 1 ? 'expense' : 'expenses'}${data.income > 0 ? `, ${formatMoney(data.income, { whole: true })} came in` : ''}`}
            </Txt>
          </View>

          <View className="mb-5 rounded-3xl bg-surface p-5">
            <SpendChart key={periodLabel(period)} bars={data.bars} />
          </View>
          {/* The budget is per month, so it says nothing useful about a year. */}
          {period.month !== null ? (
            <BudgetMeter
              spent={data.spent}
              budget={monthlyBudget}
              isCurrentMonth={isCurrentMonth}
              onEdit={onSetMonthlyBudget}
              onMoveUnspent={isCurrentMonth ? onMoveUnspent : undefined}
            />
          ) : null}
          <Section
            title="By category"
            action={hasMore ? (
              <TextButton label={showAllCategories ? 'Show less' : `Show all ${data.categories.length}`} onPress={() => setShowAllCategories(!showAllCategories)} />
            ) : null}>
            <CategoryBars categories={showAllCategories ? data.categories : data.categories.slice(0, TOP_CATEGORIES)} />
          </Section>
          <Txt variant="heading" accessibilityRole="header">By day</Txt>
        </>
      )}
    </View>
  );

  return (
    // SectionList only draws the rows near the screen. Imported data can have thousands.
    <SectionList
      style={{ flex: 1 }}
      contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 32, width: '100%', maxWidth: 640, alignSelf: 'center' }}
      showsVerticalScrollIndicator={false}
      stickySectionHeadersEnabled={false}
      sections={sections}
      keyExtractor={(tx) => tx.id}
      ListHeaderComponent={header}
      renderSectionHeader={({ section: { group, isSingle } }) =>
        isSingle ? null : <DayRow group={group} isOpen={isOpen(group.dateLabel)} onToggle={toggle} />
      }
      renderItem={({ item, section: { isSingle } }) => (
        <View className={isSingle ? '' : 'pl-4'}>
          <TransactionRow transaction={item} showDay={isSingle} onPress={onOpenTransaction} />
        </View>
      )}
    />
  );
}
