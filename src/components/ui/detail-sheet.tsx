import { View } from 'react-native';
import { Button } from './button';
import { Sheet } from './sheet';
import { Txt } from './txt';
import { DetailBodyProps, DetailSheetProps } from './types';

export function DetailBody({ amount, tone, message, rows = [] }: DetailBodyProps) {
  return (
    <>
      {amount ? <Txt variant="display" tone={tone} numberOfLines={1} adjustsFontSizeToFit>{amount}</Txt> : null}
      {message ? <Txt tone="muted">{message}</Txt> : null}
      {rows.map((row) => (
        <View key={row.label} className="min-h-[48px] flex-row items-center justify-between border-b border-line/60">
          <Txt tone="muted">{row.label}</Txt>
          <Txt variant="strong">{row.value}</Txt>
        </View>
      ))}
    </>
  );
}

/** Shows one item, or asks before doing something that can't be undone. */
export function DetailSheet({ visible, title, actionLabel, onAction, onClose, ...body }: DetailSheetProps) {
  return (
    <Sheet visible={visible} title={title} onClose={onClose}>
      <DetailBody {...body} />
      {actionLabel ? (
        <View className="mt-6">
          <Button kind="danger" label={actionLabel} onPress={() => { onAction?.(); onClose(); }} />
        </View>
      ) : null}
    </Sheet>
  );
}
