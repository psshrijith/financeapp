import { ScrollView, View } from 'react-native';
import { Chip } from '../ui/segmented';
import { Txt } from '../ui/txt';
import { CategoryPickerProps } from './types';

export function CategoryPicker({ categories, selected, onSelect }: CategoryPickerProps) {
  return (
    <View className="gap-2">
      <Txt variant="small" tone="muted">Category</Txt>
      {/* Runs to the sheet's edges so it's clear that it scrolls. */}
      <ScrollView
        horizontal
        keyboardShouldPersistTaps="handled"
        showsHorizontalScrollIndicator={false}
        style={{ marginHorizontal: -20 }}
        contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}>
        {categories.map((cat) => (
          <Chip key={cat.name} label={cat.name} emoji={cat.emoji} isSelected={cat.name === selected} onPress={() => onSelect(cat.name)} />
        ))}
      </ScrollView>
    </View>
  );
}
