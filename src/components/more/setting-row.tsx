import React from 'react';
import { Pressable, Switch, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Section } from '../ui/screen';
import { usePalette } from '../ui/theme-scope';
import { Txt } from '../ui/txt';
import { SettingRowProps } from './types';

export function SettingRow({ icon, label, detail, value, onPress, toggle }: SettingRowProps) {
  const palette = usePalette();
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      className="min-h-[60px] flex-row items-center gap-4 px-5 py-3 active:opacity-60">
      <Ionicons name={icon} size={22} color={palette.ink} />
      <View className="flex-1">
        <Txt variant="strong">{label}</Txt>
        {detail ? <Txt variant="small" tone="muted">{detail}</Txt> : null}
      </View>
      {value ? <Txt tone="muted">{value}</Txt> : null}
      {onPress ? <Ionicons name="chevron-forward" size={18} color={palette.muted} /> : null}
      {toggle ? (
        <Switch
          value={toggle.value}
          onValueChange={toggle.onChange}
          accessibilityLabel={label}
          trackColor={{ false: palette.line, true: palette.positive }}
          thumbColor="#FFFFFF"
        />
      ) : null}
    </Pressable>
  );
}

export function SettingGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Section title={title}>
      <View className="mt-1 rounded-3xl bg-surface py-1.5">{children}</View>
    </Section>
  );
}
