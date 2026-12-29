import { useState } from 'react';
import { GestureResponderEvent, View } from 'react-native';
import { formatMoney } from '@/utils/money';
import { PLOT_HEIGHT } from './constants';
import { Txt } from './txt';
import { SpendChartProps } from './types';

/** Spending as bars. Touch or drag to read one. Until then it shows the highest. */
export function SpendChart({ bars }: SpendChartProps) {
  const [width, setWidth] = useState(0);
  const [touched, setTouched] = useState<number | null>(null);

  const max = Math.max(...bars.map((bar) => bar.amount));
  const top = Math.max(1, max);
  const highest = bars.findIndex((bar) => bar.amount === max);
  const active = touched ?? highest;
  const show = (amount: number) => formatMoney(amount, { whole: true });
  // Days get a label once a week; everything else has room for all of them.
  const tickEvery = bars.length > 12 ? 7 : 1;

  const handleTouch = (event: GestureResponderEvent) => {
    if (width === 0) return;
    const index = Math.floor((event.nativeEvent.locationX / width) * bars.length);
    setTouched(Math.max(0, Math.min(bars.length - 1, index)));
  };

  return (
    <View>
      <View className="mb-4 flex-row items-baseline justify-between">
        <Txt variant="small" tone="muted">{touched === null ? `Highest: ${bars[active].label}` : bars[active].label}</Txt>
        <Txt variant="figure">{show(bars[active].amount)}</Txt>
      </View>

      <View
        accessible
        accessibilityLabel={`Spending chart. ${bars.map((bar) => `${bar.label}: ${show(bar.amount)}`).join(', ')}`}
        onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
        onStartShouldSetResponder={() => true}
        onResponderGrant={handleTouch}
        onResponderMove={handleTouch}>
        <View style={{ height: PLOT_HEIGHT, pointerEvents: 'none' }} className="flex-row items-end border-b border-line">
          {bars.map((bar, i) => (
            <View key={bar.label} className="h-full flex-1 items-center justify-end px-px">
              <View
                className={`w-full max-w-[24px] rounded-t ${i === active ? 'bg-spend' : 'bg-spend/40'}`}
                style={{ height: bar.amount > 0 ? Math.max(3, (bar.amount / top) * PLOT_HEIGHT) : 0 }}
              />
            </View>
          ))}
        </View>
        <View style={{ pointerEvents: 'none' }} className="mt-1.5 h-4 flex-row">
          {bars.map((bar, i) => (
            <View key={bar.label} className="flex-1 items-center">
              {i % tickEvery === 0 ? <Txt variant="tab" tone={i === active ? 'ink' : 'muted'} className="w-12 text-center">{bar.tick}</Txt> : null}
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}
