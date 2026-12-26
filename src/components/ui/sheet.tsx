import React from 'react';
import { KeyboardAvoidingView, Modal, Pressable, ScrollView, View } from 'react-native';
import Animated, { SlideInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { ThemeScope, usePalette } from './theme-scope';
import { Txt } from './txt';
import { SheetProps } from './types';

/**
 * The one bottom sheet every form and dialog uses.
 * Modal unmounts its children when it closes, so a form kept in its own
 * component inside a Sheet starts fresh each time it opens.
 */
export function Sheet({ visible, title, onClose, children }: SheetProps) {
  const insets = useSafeAreaInsets();
  const palette = usePalette();

  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent onRequestClose={onClose}>
      <ThemeScope>
        <KeyboardAvoidingView behavior="padding" style={{ flex: 1, justifyContent: 'flex-end', alignItems: 'center' }}>
          <Pressable className="absolute inset-0 bg-black/60" onPress={onClose} accessible={false} />
          <Animated.View entering={SlideInDown.duration(220)} style={{ width: '100%', maxWidth: 520, maxHeight: '90%' }}>
            <View
              className="shrink rounded-t-[28px] bg-surface px-5 pt-5"
              style={{ paddingBottom: Math.max(insets.bottom, 20) }}>
              <View className="mb-4 flex-row items-center justify-between">
                <Txt variant="heading" accessibilityRole="header" className="flex-1">{title}</Txt>
                <Pressable
                  onPress={onClose}
                  accessibilityRole="button"
                  accessibilityLabel="Close"
                  hitSlop={10}
                  className="h-9 w-9 items-center justify-center rounded-full bg-raised active:opacity-70">
                  <Ionicons name="close" size={20} color={palette.muted} />
                </Pressable>
              </View>
              {children}
            </View>
          </Animated.View>
        </KeyboardAvoidingView>
      </ThemeScope>
    </Modal>
  );
}

/** For sheet content that can be taller than the screen. */
export function SheetScroll({ children }: { children: React.ReactNode }) {
  return (
    <ScrollView style={{ flexShrink: 1 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
      {children}
    </ScrollView>
  );
}
