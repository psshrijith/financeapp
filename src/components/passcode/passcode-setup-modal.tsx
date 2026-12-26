import { useState } from 'react';
import { Modal, Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { PinPad } from '../ui/pin-pad';
import { ThemeScope, usePalette } from '../ui/theme-scope';
import { PasscodeSetupModalProps, SetupStep } from './types';

function PasscodeSetupContent({ isChangingPasscode, currentPasscode, onClose, onSavePasscode }: Omit<PasscodeSetupModalProps, 'visible'>) {
  const insets = useSafeAreaInsets();
  const palette = usePalette();
  const [step, setStep] = useState<SetupStep>(isChangingPasscode && currentPasscode ? 'verify' : 'create');
  const [firstPin, setFirstPin] = useState('');
  const [error, setError] = useState('');

  const copy: Record<SetupStep, { title: string; message: string }> = {
    verify: { title: 'Current passcode', message: 'Enter the one you use now' },
    create: { title: isChangingPasscode ? 'New passcode' : 'Create a passcode', message: 'Choose 4 digits you’ll remember' },
    confirm: { title: 'Confirm passcode', message: 'Enter the same 4 digits again' },
  };

  const handleComplete = (pin: string) => {
    if (step === 'verify') {
      if (pin === currentPasscode) setStep('create');
      else setError('That passcode isn’t right. Try again.');
    } else if (step === 'create') {
      setFirstPin(pin);
      setStep('confirm');
    } else if (pin === firstPin) {
      onSavePasscode(pin);
    } else {
      setError('Those didn’t match. Choose a passcode again.');
      setStep('create');
    }
  };

  return (
    <View className="flex-1 bg-page px-6" style={{ paddingTop: insets.top + 16, paddingBottom: insets.bottom + 16 }}>
      <Pressable
        onPress={onClose}
        accessibilityRole="button"
        accessibilityLabel="Close"
        className="h-11 w-11 items-center justify-center rounded-full bg-surface active:opacity-70">
        <Ionicons name="close" size={22} color={palette.ink} />
      </Pressable>
      <PinPad {...copy[step]} error={error} onComplete={handleComplete} onStartTyping={() => setError('')} />
    </View>
  );
}

export function PasscodeSetupModal({ visible, ...content }: PasscodeSetupModalProps) {
  return (
    <Modal visible={visible} animationType="slide" statusBarTranslucent onRequestClose={content.onClose}>
      <ThemeScope>
        <PasscodeSetupContent {...content} />
      </ThemeScope>
    </Modal>
  );
}
