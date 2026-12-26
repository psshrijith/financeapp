import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PIN_KEYS, PIN_LENGTH } from './constants';
import { usePalette } from './theme-scope';
import { Txt } from './txt';
import { PinPadProps } from './types';

/** Shared by the lock screen and passcode setup. */
export function PinPad({ title, message, error, onComplete, onStartTyping }: PinPadProps) {
  const palette = usePalette();
  const [pin, setPin] = useState('');

  const handleKey = (key: string) => {
    if (key === 'delete') {
      setPin(pin.slice(0, -1));
      return;
    }
    if (pin.length >= PIN_LENGTH) return;
    const next = pin + key;
    setPin(next);
    onStartTyping();
    if (next.length === PIN_LENGTH) {
      // A short pause lets the fourth dot fill in before the screen changes.
      setTimeout(() => {
        setPin('');
        onComplete(next);
      }, 150);
    }
  };

  return (
    <View className="w-full flex-1 items-center justify-evenly">
      <View className="items-center gap-1 px-6">
        <Txt variant="title" className="text-center" accessibilityRole="header">{title}</Txt>
        <Txt tone={error ? 'danger' : 'muted'} className="text-center" accessibilityLiveRegion="polite">{error || message}</Txt>
      </View>

      <View className="flex-row gap-5" accessible accessibilityLabel={`${pin.length} of ${PIN_LENGTH} digits entered`}>
        {Array.from({ length: PIN_LENGTH }, (_, i) => (
          <View key={i} className={`h-4 w-4 rounded-full ${i < pin.length ? 'bg-ink' : error ? 'bg-danger/50' : 'bg-line'}`} />
        ))}
      </View>

      <View className="w-full max-w-[300px] gap-4">
        {PIN_KEYS.map((row) => (
          <View key={row.join()} className="flex-row justify-between">
            {row.map((key) =>
              key === '' ? (
                <View key="blank" className="h-[76px] w-[76px]" />
              ) : (
                <Pressable
                  key={key}
                  onPress={() => handleKey(key)}
                  accessibilityRole="button"
                  accessibilityLabel={key === 'delete' ? 'Delete digit' : key}
                  className={`h-[76px] w-[76px] items-center justify-center rounded-full active:bg-line ${key === 'delete' ? '' : 'bg-surface'}`}>
                  {key === 'delete' ? (
                    <Ionicons name="backspace-outline" size={26} color={palette.muted} />
                  ) : (
                    <Txt variant="title">{key}</Txt>
                  )}
                </Pressable>
              )
            )}
          </View>
        ))}
      </View>
    </View>
  );
}
