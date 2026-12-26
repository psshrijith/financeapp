import { useState } from 'react';
import { GestureResponderEvent, View } from 'react-native';
import Svg, { Line } from 'react-native-svg';
import { formatMoney } from '@/utils/money';
import { PLOT_HEIGHT } from './constants';
import { usePalette } from './theme-scope';
import { Txt } from './txt';
import { SpendChartProps } from './types';

/** Spending as bars. Touch or drag to read one. Until then it shows the current bar, or the highest. */
export function SpendChart({ bars, current, budget, isHidden = false }: SpendChartProps) {
  const palette = usePalette();
  const [width, setWidth] = useState(0);
  const [touched, setTouched] = useState<number | null>(null);

  const max = Math.max(...bars.map((bar) => bar.amount));
  const top = Math.max(1, max, budget?.amount ?? 0);
  const highest = bars.findIndex((bar) => bar.amount === max);
  const active = touched ?? current ?? highest;
  const isShowingHighest = touched === null && current === undefined;
  const show = (amount: number) => (isHidden ? '₹••••' : formatMoney(amount, { whole: true }));
  // Days get a label once a week; everything else has room for all of them.
  const tickEvery = bars.length > 12 ? 7 : 1;
  const budgetY = budget ? PLOT_HEIGHT * (1 - budget.amount / top) + 1 : 0;

  const handleTouch = (event: GestureResponderEvent) => {
    if (width === 0) return;
    const index = Math.floor((event.nativeEvent.locationX / width) * bars.length);
    setTouched(Math.max(0, Math.min(bars.length - 1, index)));
  };

  return (
    <View>
      <View className="mb-4 flex-row items-baseline justify-between">
        <Txt variant="small" tone="muted">{isShowingHighest ? `Highest: ${bars[active].label}` : bars[active].label}</Txt>
        <Txt variant="figure">{show(bars[active].amount)}</Txt>
      </View>

      <View
        accessible
        accessibilityLabel={`Spending chart. ${bars.map((bar) => `${bar.label}: ${isHidden ? 'hidden' : show(bar.amount)}`).join(', ')}`}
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
          {budget ? (
            <Svg width="100%" height={PLOT_HEIGHT} style={{ position: 'absolute' }}>
              <Line x1="0" x2="100%" y1={budgetY} y2={budgetY} stroke={palette.muted} strokeWidth={1.5} strokeDasharray="6 4" />
            </Svg>
          ) : null}
        </View>
        <View style={{ pointerEvents: 'none' }} className="mt-1.5 h-4 flex-row">
          {bars.map((bar, i) => (
            <View key={bar.label} className="flex-1 items-center">
              {i % tickEvery === 0 ? <Txt variant="tab" tone={i === active ? 'ink' : 'muted'} className="w-12 text-center">{bar.tick}</Txt> : null}
            </View>
          ))}
        </View>
      </View>

      {budget ? <Txt variant="small" tone="muted" className="mt-3">{`Dashed line: ${budget.label}, ${show(budget.amount)}`}</Txt> : null}
    </View>
  );
}
