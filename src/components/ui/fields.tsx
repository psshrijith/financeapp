import { TextInput, View } from 'react-native';
import { usePalette } from './theme-scope';
import { Txt } from './txt';
import { FieldProps } from './types';

const noWebOutline = { outlineStyle: 'none' } as object;

export function Field({ label, ...props }: FieldProps) {
  const palette = usePalette();
  return (
    <View className="gap-1.5">
      <Txt variant="small" tone="muted">{label}</Txt>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={palette.muted}
        selectionColor={palette.link}
        {...props}
        style={noWebOutline}
        className="min-h-[50px] rounded-2xl bg-raised px-4 font-sans text-[16px] text-ink"
      />
    </View>
  );
}

export function AmountField({ label, ...props }: FieldProps) {
  const palette = usePalette();
  return (
    <View className="gap-1">
      <Txt variant="small" tone="muted">{label}</Txt>
      <View className="flex-row items-center gap-2 border-b border-line">
        <Txt variant="display" tone="muted">₹</Txt>
        <TextInput
          accessibilityLabel={label}
          placeholder="0"
          placeholderTextColor={palette.muted}
          selectionColor={palette.link}
          keyboardType="decimal-pad"
          selectTextOnFocus
          {...props}
          style={noWebOutline}
          className="h-[66px] min-w-0 flex-1 font-sans-bd text-[46px] text-ink"
        />
      </View>
    </View>
  );
}

export function FieldError({ message }: { message: string }) {
  if (!message) return null;
  return (
    <Txt variant="small" tone="danger" accessibilityLiveRegion="polite">{message}</Txt>
  );
}
