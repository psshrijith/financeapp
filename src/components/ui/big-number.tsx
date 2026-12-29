import { Txt } from './txt';
import { BigNumberProps } from './types';

/** The one main number on a screen. Long amounts get smaller so they stay on one line. */
export function BigNumber({ value, fitTo = value, tone = 'ink' }: BigNumberProps) {
  const size = Math.min(64, 480 / fitTo.length);
  return (
    <Txt variant="display" tone={tone} numberOfLines={1} adjustsFontSizeToFit style={{ fontSize: size, lineHeight: size * 1.15 }}>
      {value}
    </Txt>
  );
}
