import { Pressable, View } from 'react-native';
import { Txt } from './txt';
import { SegmentedProps } from './types';

export function Segmented<T extends string>({ options, value, onChange }: SegmentedProps<T>) {
  return (
    <View className="flex-row rounded-2xl bg-page p-1" accessibilityRole="radiogroup">
      {options.map((option) => {
        const isSelected = option.value === value;
        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            accessibilityRole="radio"
            accessibilityState={{ checked: isSelected }}
            className={`min-h-[44px] flex-1 items-center justify-center rounded-xl ${isSelected ? 'bg-raised' : ''}`}>
            <Txt variant="strong" tone={isSelected ? 'ink' : 'muted'}>{option.label}</Txt>
          </Pressable>
        );
      })}
    </View>
  );
}

/** A selectable pill, for picking one of many. */
export function Chip({ label, emoji, isSelected, onPress }: { label: string; emoji?: string; isSelected: boolean; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityLabel={label}
      accessibilityState={{ checked: isSelected }}
      className={`min-h-[44px] flex-row items-center justify-center gap-2 rounded-full px-4 active:opacity-80 ${isSelected ? 'bg-brand' : 'bg-raised'}`}>
      {emoji ? <Txt>{emoji}</Txt> : null}
      <Txt variant="strong" tone={isSelected ? 'onBrand' : 'ink'}>{label}</Txt>
    </Pressable>
  );
}
