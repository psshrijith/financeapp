import React from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Txt } from './txt';

export function ScreenHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: React.ReactNode }) {
  const insets = useSafeAreaInsets();
  return (
    <View className="mb-6 flex-row items-center justify-between gap-4" style={{ paddingTop: insets.top + 16 }}>
      <View className="flex-1">
        <Txt variant="title" accessibilityRole="header">{title}</Txt>
        {subtitle ? <Txt variant="small" tone="muted">{subtitle}</Txt> : null}
      </View>
      {action}
    </View>
  );
}

export function ScrollScreen({ children }: { children: React.ReactNode }) {
  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 32, width: '100%', maxWidth: 640, alignSelf: 'center' }}
      showsVerticalScrollIndicator={false}>
      {children}
    </ScrollView>
  );
}

export function Section({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <View className="mb-9">
      <View className="mb-2 flex-row items-center justify-between">
        <Txt variant="heading" accessibilityRole="header">{title}</Txt>
        {action}
      </View>
      {children}
    </View>
  );
}

export function EmptyState({ title, message, children }: { title: string; message: string; children?: React.ReactNode }) {
  return (
    <View className="gap-1 rounded-3xl bg-surface p-5">
      <Txt variant="heading">{title}</Txt>
      <Txt tone="muted">{message}</Txt>
      {children ? <View className="mt-4">{children}</View> : null}
    </View>
  );
}
