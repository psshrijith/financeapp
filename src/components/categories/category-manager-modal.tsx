import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '../ui/button';
import { Field } from '../ui/fields';
import { Sheet, SheetScroll } from '../ui/sheet';
import { usePalette } from '../ui/theme-scope';
import { Txt } from '../ui/txt';
import { CategoryManagerModalProps } from './types';

function CategoryManager({ categories, onAddCategory, onRemoveCategory }: Omit<CategoryManagerModalProps, 'visible' | 'onClose'>) {
  const palette = usePalette();
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState('🏷️');

  const handleAdd = () => {
    if (!name.trim()) return;
    onAddCategory({ id: `custom-${Date.now()}`, name: name.trim(), emoji: emoji.trim() || '🏷️', color: '#8B5CF6' });
    setName('');
    setEmoji('🏷️');
  };

  return (
    <>
      <View className="mb-3 flex-row gap-3">
        <View className="w-[72px]"><Field label="Emoji" value={emoji} onChangeText={setEmoji} /></View>
        <View className="flex-1"><Field label="New category" value={name} onChangeText={setName} placeholder="Subscriptions" onSubmitEditing={handleAdd} /></View>
      </View>
      <Button label="Add category" onPress={handleAdd} />
      <View className="mt-4 shrink">
        <SheetScroll>
          {categories.map((cat) => (
            <View key={cat.id} className="min-h-[54px] flex-row items-center gap-3 border-b border-line">
              <Txt className="w-7 text-center">{cat.emoji}</Txt>
              <Txt variant="strong" className="flex-1" numberOfLines={1}>{cat.name}</Txt>
              <Pressable
                onPress={() => onRemoveCategory(cat.id)}
                accessibilityRole="button"
                accessibilityLabel={`Remove ${cat.name}`}
                className="h-11 w-11 items-center justify-center active:opacity-60">
                <Ionicons name="trash-outline" size={18} color={palette.muted} />
              </Pressable>
            </View>
          ))}
        </SheetScroll>
      </View>
    </>
  );
}

export function CategoryManagerModal({ visible, onClose, ...manager }: CategoryManagerModalProps) {
  return (
    <Sheet visible={visible} title="Categories" onClose={onClose}>
      <CategoryManager {...manager} />
    </Sheet>
  );
}
