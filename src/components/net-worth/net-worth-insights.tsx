import { View } from 'react-native';
import { ACCOUNT_TYPES } from '@/constants/account-types';
import { AccountItem } from '@/types/finance';
import { formatMoney } from '@/utils/money';
import { Section } from '../ui/screen';
import { Txt } from '../ui/txt';

/** How assets are split between account types. */
export function NetWorthInsights({ accounts, assets }: { accounts: AccountItem[]; assets: number }) {
  if (assets <= 0) return null;

  const parts = ACCOUNT_TYPES.map((type) => ({
    ...type,
    amount: accounts.reduce((sum, a) => (a.type === type.type && a.amount > 0 ? sum + a.amount : sum), 0),
  })).filter((part) => part.amount > 0);
  const share = (amount: number) => Math.round((amount / assets) * 100);
  const ready = share(parts.filter((p) => p.type === 'bank' || p.type === 'cash').reduce((sum, p) => sum + p.amount, 0));

  return (
    <Section title="What you own">
      <View className="mt-1 rounded-3xl bg-surface p-5">
        <View className="h-4 flex-row gap-0.5">
          {parts.map((part) => (
            <View key={part.type} className="rounded-[4px]" style={{ flexGrow: part.amount, flexBasis: 0, backgroundColor: part.color }} />
          ))}
        </View>
        <View className="mt-4 gap-3">
          {parts.map((part) => (
            <View key={part.type} className="flex-row items-center gap-2.5">
              <View className="h-3 w-3 rounded-[4px]" style={{ backgroundColor: part.color }} />
              <Txt className="flex-1" numberOfLines={1}>{part.label}</Txt>
              <Txt variant="strong">{formatMoney(part.amount)}</Txt>
              <Txt tone="muted" className="w-11 text-right">{`${share(part.amount)}%`}</Txt>
            </View>
          ))}
        </View>
        <View className="mt-4 border-t border-line pt-4">
          <Txt variant="small" tone="muted">
            {`${ready}% is in cash and bank, ready to use.${ready < 40 ? ' Try to keep 3 to 6 months of expenses within reach.' : ''}`}
          </Txt>
        </View>
      </View>
    </Section>
  );
}
