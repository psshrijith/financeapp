import { View } from 'react-native';
import { BACKUP_CATEGORIES } from '@/constants/categories';
import { formatMoney } from '@/utils/money';
import { Txt } from '../ui/txt';
import { CategoryProps } from './types';

/** The top categories as colored tiles, two to a row. */
export function CategoryTiles({ categories, isHidden = false }: CategoryProps) {
  const total = categories.reduce((sum, c) => sum + c.amount, 0);
  const top = categories.slice(0, 4);
  const rows = [top.slice(0, 2), top.slice(2)].filter((row) => row.length > 0);

  return (
    <View className="mt-1 gap-3">
      {rows.map((row) => (
        <View key={row[0].name} className="flex-row gap-3">
          {row.map((cat) => {
            const color = BACKUP_CATEGORIES.find((c) => c.name === cat.name)?.color ?? '#8B5CF6';
            return (
              // The tint sits on a card color so that it works in every theme.
              <View key={cat.name} className="flex-1 overflow-hidden rounded-3xl bg-surface">
                <View className="gap-4 p-4" style={{ backgroundColor: `${color}2E` }}>
                  <View className="flex-row items-center justify-between">
                    <Txt variant="title">{cat.emoji || '📦'}</Txt>
                    <Txt variant="small">{`${total > 0 ? Math.round((cat.amount / total) * 100) : 0}%`}</Txt>
                  </View>
                  <View>
                    <Txt variant="small" numberOfLines={1}>{cat.name}</Txt>
                    <Txt variant="figure" numberOfLines={1} adjustsFontSizeToFit>{isHidden ? '₹••••' : formatMoney(cat.amount, { whole: true })}</Txt>
                  </View>
                </View>
              </View>
            );
          })}
        </View>
      ))}
    </View>
  );
}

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
