import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { usePalette } from '../ui/theme-scope';
import { Txt } from '../ui/txt';
import { LEFT_TABS, RIGHT_TABS } from './constants';
import { BottomNavigationProps, Tab } from './types';

/** Sits below the screen instead of floating over it, so it never covers content. */
export function BottomNavigation({ activeTab, onTabChange, onPressAdd }: BottomNavigationProps) {
  const insets = useSafeAreaInsets();
  const palette = usePalette();

  const renderTab = (tab: Tab) => {
    const isActive = tab.key === activeTab;
    return (
      <Pressable
        key={tab.key}
        onPress={() => onTabChange(tab.key)}
        accessibilityRole="tab"
        accessibilityLabel={tab.label}
        accessibilityState={{ selected: isActive }}
        className="h-full flex-1 items-center justify-center gap-0.5 active:opacity-60">
        <Ionicons name={isActive ? tab.activeIcon : tab.icon} size={22} color={isActive ? palette.ink : palette.muted} />
        <Txt variant="tab" tone={isActive ? 'ink' : 'muted'}>{tab.label}</Txt>
      </Pressable>
    );
  };

  return (
    <View className="border-t border-line bg-surface" style={{ paddingBottom: insets.bottom }}>
      <View className="h-[64px] w-full max-w-[640px] flex-row items-center self-center px-2">
        {LEFT_TABS.map(renderTab)}
        <View className="flex-1 items-center">
          <Pressable
            onPress={onPressAdd}
            accessibilityRole="button"
            accessibilityLabel="Add transaction"
            className="h-12 w-14 items-center justify-center rounded-2xl bg-brand active:opacity-80">
            <Ionicons name="add" size={28} color={palette.onBrand} />
          </Pressable>
        </View>
        {RIGHT_TABS.map(renderTab)}
      </View>
    </View>
  );
}
