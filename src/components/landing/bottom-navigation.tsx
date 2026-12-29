import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { TabIcon } from '../ui/tab-icon';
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
        className="h-full flex-1 items-center justify-center gap-1 active:opacity-60">
        <TabIcon name={tab.key} isActive={isActive} />
        <Txt variant="tab" tone={isActive ? 'link' : 'muted'}>{tab.label}</Txt>
      </Pressable>
    );
  };

  return (
    <View className="bg-surface" style={{ paddingBottom: insets.bottom }}>
      <View className="h-[68px] w-full max-w-[640px] flex-row items-center self-center px-2">
        {LEFT_TABS.map(renderTab)}
        <View className="flex-1 items-center">
          <Pressable
            onPress={onPressAdd}
            accessibilityRole="button"
            accessibilityLabel="Add transaction"
            className="h-[52px] w-[52px] items-center justify-center rounded-full bg-brand active:scale-90">
            <Ionicons name="add" size={28} color={palette.onBrand} />
          </Pressable>
        </View>
        {RIGHT_TABS.map(renderTab)}
      </View>
    </View>
  );
}
