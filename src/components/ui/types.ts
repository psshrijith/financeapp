import { TextInputProps, TextProps } from 'react-native';
import { SpendBar } from '@/types/finance';
import { TONES, VARIANTS } from './constants';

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
  /** The bar that includes today. Leave out to start on the highest bar. */
  current?: number;
  /** Draws a dashed line at the budget for the time one bar covers. */
  budget?: { label: string; amount: number };
  isHidden?: boolean;
}

export interface BigNumberProps {
  value: string;
  tone?: TxtTone;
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
