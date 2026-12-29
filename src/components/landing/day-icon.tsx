import { View } from 'react-native';
import { Transaction } from '@/types/finance';
import { Txt } from '../ui/txt';
import { emojiFor } from './transaction-row';

/** What the day was about: its biggest transaction, with the next different one tucked in the corner. */
export function DayIcon({ items }: { items: Transaction[] }) {
  const byAmount = [...items].sort((a, b) => b.amount - a.amount);
  const [first, second] = [...new Set(byAmount.map(emojiFor))];

  return (
    <View className="h-7 w-7 items-center justify-center">
      <Txt className="text-[20px] leading-[26px]">{first}</Txt>
      {second ? (
        <View className="absolute -bottom-1.5 -right-1.5 h-[18px] w-[18px] items-center justify-center rounded-full bg-page">
          <Txt className="text-[11px] leading-[15px]">{second}</Txt>
        </View>
      ) : null}
    </View>
  );
}
