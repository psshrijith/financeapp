import { useState } from 'react';
import { View } from 'react-native';
import { parseAmount } from '@/utils/money';
import { Button } from '../ui/button';
import { AmountField, FieldError } from '../ui/fields';
import { Sheet } from '../ui/sheet';
import { SetBudgetModalProps } from './types';

function SetBudgetForm({ currentBudget, onClose, onSaveBudget }: Omit<SetBudgetModalProps, 'visible'>) {
  const [budget, setBudget] = useState(String(currentBudget));
  const [error, setError] = useState('');

  const handleSave = () => {
    const value = parseAmount(budget);
    if (value <= 0) {
      setError('Enter an amount above zero.');
      return;
    }
    onSaveBudget(value);
    onClose();
  };

  return (
    <View className="gap-3">
      <AmountField label="Most you want to spend in a month" value={budget} onChangeText={(text) => { setBudget(text); setError(''); }} autoFocus />
      <FieldError message={error} />
      <View className="mt-3">
        <Button label="Save budget" onPress={handleSave} />
      </View>
    </View>
  );
}

export function SetBudgetModal({ visible, ...form }: SetBudgetModalProps) {
  return (
    <Sheet visible={visible} title="Monthly budget" onClose={form.onClose}>
      <SetBudgetForm {...form} />
    </Sheet>
  );
}
