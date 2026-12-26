import { useState } from 'react';
import { View } from 'react-native';
import { ACCOUNT_TYPES } from '@/constants/account-types';
import { AccountItem } from '@/types/finance';
import { formatMoney } from '@/utils/money';
import { Button, TextButton } from '../ui/button';
import { DetailSheet } from '../ui/detail-sheet';
import { MoneyRow } from '../ui/money-row';
import { EmptyState, ScreenHeader, ScrollScreen, Section } from '../ui/screen';
import { BigNumber } from '../ui/big-number';
import { Txt } from '../ui/txt';
import { NetWorthInsights } from './net-worth-insights';
import { NetWorthPageProps } from './types';

function typeLabel(account: AccountItem): string {
  return ACCOUNT_TYPES.find((t) => t.type === account.type)?.label ?? account.categoryName;
}

export function NetWorthPage({ accounts, onAddAccount, onDeleteAccount }: NetWorthPageProps) {
  const [selected, setSelected] = useState<AccountItem | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const assets = accounts.reduce((sum, a) => sum + Math.max(0, a.amount), 0);
  const debts = accounts.reduce((sum, a) => sum + Math.max(0, -a.amount), 0);
  const sorted = [...accounts].sort((a, b) => b.amount - a.amount);

  return (
    <>
      <ScrollScreen>
        <ScreenHeader title="Net worth" action={accounts.length > 0 ? <TextButton label="Add account" onPress={onAddAccount} /> : null} />

        {accounts.length === 0 ? (
          <EmptyState title="Add your first account" message="Add bank accounts, cash, investments and loans to see what you’re worth overall.">
            <Button label="Add account" onPress={onAddAccount} />
          </EmptyState>
        ) : (
          <>
            <View className="mb-9">
              <Txt variant="small" tone="muted">What you own, minus what you owe</Txt>
              <BigNumber value={formatMoney(assets - debts, { whole: true })} />
              <View className="mt-4 flex-row gap-3">
                <View className="flex-1 rounded-3xl bg-surface p-4">
                  <Txt variant="small" tone="muted">Own</Txt>
                  <Txt variant="figure" tone="positive" numberOfLines={1} adjustsFontSizeToFit>{formatMoney(assets, { whole: true })}</Txt>
                </View>
                <View className="flex-1 rounded-3xl bg-surface p-4">
                  <Txt variant="small" tone="muted">Owe</Txt>
                  <Txt variant="figure" tone={debts > 0 ? 'danger' : 'ink'} numberOfLines={1} adjustsFontSizeToFit>{formatMoney(debts, { whole: true })}</Txt>
                </View>
              </View>
            </View>

            <NetWorthInsights accounts={accounts} assets={assets} />

            <Section title="Accounts">
              {sorted.map((account) => (
                <MoneyRow
                  key={account.id}
                  emoji={account.emoji}
                  title={account.name}
                  detail={typeLabel(account)}
                  amount={formatMoney(account.amount)}
                  tone={account.amount < 0 ? 'danger' : 'ink'}
                  onPress={() => { setSelected(account); setIsOpen(true); }}
                />
              ))}
            </Section>
          </>
        )}
      </ScrollScreen>

      {selected ? (
        <DetailSheet
          visible={isOpen}
          title={selected.name}
          amount={formatMoney(selected.amount)}
          tone={selected.amount < 0 ? 'danger' : 'ink'}
          rows={[{ label: 'Type', value: typeLabel(selected) }]}
          actionLabel="Delete account"
          onAction={() => onDeleteAccount(selected.id)}
          onClose={() => setIsOpen(false)}
        />
      ) : null}
    </>
  );
}
