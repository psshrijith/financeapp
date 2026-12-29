import { View } from 'react-native';
import { formatMoney } from '@/utils/money';
import { Txt } from '../ui/txt';
import { CategoryProps } from './types';

/** Every category as a bar. Length is relative to the biggest one. */
export function CategoryBars({ categories, isHidden = false }: CategoryProps) {
  const biggest = Math.max(1, ...categories.map((c) => c.amount));
  return (
    <View>
      {categories.map((cat) => (
        <View key={cat.name} className="flex-row items-center gap-3 py-2.5">
          <Txt className="w-7 text-center">{cat.emoji || '📦'}</Txt>
          <View className="flex-1 gap-1.5">
            <View className="flex-row justify-between gap-3">
              <Txt variant="strong" numberOfLines={1} className="shrink">{cat.name}</Txt>
              <Txt variant="strong">{isHidden ? '₹••••' : formatMoney(cat.amount)}</Txt>
            </View>
            <View className="h-2 rounded-r-[4px] bg-spend" style={{ width: `${Math.max(1, (cat.amount / biggest) * 100)}%` }} />
          </View>
        </View>
      ))}
    </View>
  );
}
