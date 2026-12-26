import { useState } from 'react';
import { Modal, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PinPad } from '../ui/pin-pad';
import { ThemeScope } from '../ui/theme-scope';
import { PasscodeLockOverlayProps } from './types';

export function PasscodeLockOverlay({ visible, onUnlock }: PasscodeLockOverlayProps) {
  const insets = useSafeAreaInsets();
  const [error, setError] = useState('');

  const handleComplete = (pin: string) => {
    setError(onUnlock(pin) ? '' : 'That passcode isn’t right. Try again.');
  };

  return (
    // The empty onRequestClose stops Android's back button from closing the lock.
    <Modal visible={visible} animationType="fade" statusBarTranslucent onRequestClose={() => {}}>
      <ThemeScope>
        <View className="flex-1 bg-page px-6" style={{ paddingTop: insets.top + 16, paddingBottom: insets.bottom + 16 }}>
          <PinPad title="Welcome back" message="Enter your passcode" error={error} onComplete={handleComplete} onStartTyping={() => setError('')} />
        </View>
      </ThemeScope>
    </Modal>
  );
}
