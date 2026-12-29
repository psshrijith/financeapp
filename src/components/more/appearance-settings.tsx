import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ACCENTS } from '@/constants/palette';
import { Accent } from '@/types/theme';
import { Section } from '../ui/screen';
import { Segmented } from '../ui/segmented';
import { Txt } from '../ui/txt';
import { THEME_OPTIONS } from './constants';
import { AppearanceSettingsProps } from './types';

/** Light or dark, and the app's main color. Both change right away. */
export function AppearanceSettings({ themeMode, onSelectTheme, accent, onSelectAccent }: AppearanceSettingsProps) {
  return (
    <Section title="Theme">
      <View className="mt-1 gap-5 rounded-3xl bg-surface p-3 pb-5">
        <Segmented options={THEME_OPTIONS} value={themeMode} onChange={onSelectTheme} />
        <View className="flex-row flex-wrap gap-y-4" accessibilityRole="radiogroup">
          {(Object.keys(ACCENTS) as Accent[]).map((name) => {
            const { label, brand } = ACCENTS[name];
            const isSelected = name === accent;
            return (
              <Pressable
                key={name}
                onPress={() => onSelectAccent(name)}
                accessibilityRole="radio"
                accessibilityLabel={label}
                accessibilityState={{ checked: isSelected }}
                className="w-1/5 items-center gap-1.5 active:opacity-70">
                <View className="h-11 w-11 items-center justify-center rounded-full" style={{ backgroundColor: brand }}>
                  {isSelected ? <Ionicons name="checkmark" size={22} color="#FFFFFF" /> : null}
                </View>
                <Txt variant="tab" tone={isSelected ? 'ink' : 'muted'}>{label}</Txt>
              </Pressable>
            );
          })}
        </View>
      </View>
    </Section>
  );
}
