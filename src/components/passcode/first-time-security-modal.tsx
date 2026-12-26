import { View } from 'react-native';
import { Button } from '../ui/button';
import { Sheet } from '../ui/sheet';
import { Txt } from '../ui/txt';
import { FirstTimeSecurityModalProps } from './types';

export function FirstTimeSecurityModal({ visible, onSetupPasscode, onSkip }: FirstTimeSecurityModalProps) {
  return (
    <Sheet visible={visible} title="Keep your money private" onClose={onSkip}>
      <Txt tone="muted">Set a 4-digit passcode. The app will ask for it whenever you open it or come back to it.</Txt>
      <View className="mt-6 gap-3">
        <Button label="Set a passcode" onPress={onSetupPasscode} />
        <Button kind="quiet" label="Not now" onPress={onSkip} />
      </View>
    </Sheet>
  );
}
