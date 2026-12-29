import { TextInputProps, TextProps } from 'react-native';
import { SpendBar } from '@/types/finance';
import { ReactNode } from 'react';
import { SharedValue } from 'react-native-reanimated';
import { TAB_ICONS, TONES, VARIANTS } from './constants';

export interface ButtonProps {
  label: string;
  onPress?: () => void;
  kind?: 'primary' | 'quiet' | 'danger';
}

export interface FieldProps extends TextInputProps {
  label: string;
}

export interface MoneyRowProps {
  emoji: string;
  title: string;
  detail: string;
  amount: string;
  tone?: TxtTone;
  onPress?: () => void;
}

export interface PinPadProps {
  title: string;
  message: string;
  error: string;
  /** Called with all four digits. The pad then clears itself. */
  onComplete: (pin: string) => void;
  /** Called when typing starts again, so an old error can be cleared. */
  onStartTyping: () => void;
}

export interface SegmentedProps<T extends string> {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}

export interface SheetProps {
  visible: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

export type TxtTone = keyof typeof TONES;

export interface TxtProps extends TextProps {
  variant?: keyof typeof VARIANTS;
  tone?: TxtTone;
}

export interface SpendChartProps {
  bars: SpendBar[];
}

export interface BigNumberProps {
  value: string;
  tone?: TxtTone;
  /** The final text, when `value` is still counting. Keeps the size steady. */
  fitTo?: string;
}

export interface DetailBodyProps {
  amount?: string;
  tone?: TxtTone;
  message?: string;
  rows?: { label: string; value: string }[];
}

export interface DetailSheetProps extends DetailBodyProps {
  visible: boolean;
  title: string;
  /** Leave out to hide the destructive button. */
  actionLabel?: string;
  onAction?: () => void;
  onClose: () => void;
}

export interface DateFieldProps {
  /** A saved date, such as "2026-12-26" */
  value: string;
  onChange: (date: string) => void;
}

export interface MonthGridProps {
  value: Date;
  onPick: (date: Date) => void;
}

export interface TabIconProps {
  name: keyof typeof TAB_ICONS;
  isActive: boolean;
}

export interface WaterProps {
  /** 0 is empty, 1 is full */
  level: number;
  height: number;
  color: string;
  /** Add one to make a splash */
  splashes: number;
}

export interface WaveProps {
  color: string;
  opacity: number;
  /** How long one full slide takes */
  seconds: number;
  /** Where in the slide it begins, 0 to 1, so two waves don't line up */
  startAt: number;
  /** How tall the waves are. 1 is calm. */
  swell: SharedValue<number>;
}

export interface BubbleProps {
  left: `${number}%`;
  size: number;
  /** How long one trip to the surface takes */
  seconds: number;
  delay: number;
  /** How far down the water goes */
  depth: number;
}

export interface RiseProps {
  order?: number;
  children: ReactNode;
}
