import { View } from 'react-native';
import { formatMoney } from '@/utils/money';
import { Button } from '../ui/button';
import { Sheet } from '../ui/sheet';
import { Txt } from '../ui/txt';
import { UnspentRolloverModalProps } from './types';

export function UnspentRolloverModal({ visible, unspentAmount, monthlyBudget, onAddToBudget, onMoveToSavings, onClose }: UnspentRolloverModalProps) {
  return (
    <Sheet visible={visible} title="Move unspent money" onClose={onClose}>
      <Txt variant="display" numberOfLines={1} adjustsFontSizeToFit>{formatMoney(unspentAmount, { whole: true })}</Txt>
      <Txt tone="muted">
        {`Savings adds it as an account in Net worth. Budget raises your monthly limit to ${formatMoney(monthlyBudget + unspentAmount, { whole: true })}.`}
      </Txt>
      <View className="mt-6 gap-3">
        <Button label="Add to savings" onPress={onMoveToSavings} />
        <Button kind="quiet" label="Add to monthly budget" onPress={onAddToBudget} />
      </View>
    </Sheet>
  );
}
