import { useState } from 'react';
import { View } from 'react-native';
import { ACCOUNT_TYPES } from '@/constants/account-types';
import { parseAmount } from '@/utils/money';
import { Button } from '../ui/button';
import { AmountField, Field, FieldError } from '../ui/fields';
import { Chip } from '../ui/segmented';
import { Sheet, SheetScroll } from '../ui/sheet';
import { Txt } from '../ui/txt';
import { AddAccountModalProps } from './types';

function AddAccountForm({ onClose, onAddAccount }: Omit<AddAccountModalProps, 'visible'>) {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState(ACCOUNT_TYPES[0]);
  const [error, setError] = useState('');
  const isDebt = type.type === 'liability';

  const handleSubmit = () => {
    const value = parseAmount(amount);
    if (!name.trim()) return setError('Give the account a name.');
    if (value <= 0) return setError('Enter an amount above zero.');
    onAddAccount({
      id: Date.now().toString(),
      name: name.trim(),
      type: type.type,
      amount: isDebt ? -value : value,
      emoji: type.emoji,
      categoryName: type.label,
      color: type.color,
    });
    onClose();
  };

  return (
    <>
      <SheetScroll>
        <View className="gap-5">
          <View className="gap-2">
            <Txt variant="small" tone="muted">Type</Txt>
            <View className="flex-row flex-wrap gap-2">
              {ACCOUNT_TYPES.map((t) => (
                <Chip key={t.type} label={t.label} emoji={t.emoji} isSelected={t.type === type.type} onPress={() => setType(t)} />
              ))}
            </View>
          </View>
          <Field label="Name" value={name} onChangeText={(text) => { setName(text); setError(''); }} placeholder={isDebt ? 'Car loan' : 'HDFC savings'} />
          <AmountField label={isDebt ? 'Amount you owe' : 'Balance'} value={amount} onChangeText={(text) => { setAmount(text); setError(''); }} />
          <FieldError message={error} />
        </View>
      </SheetScroll>
      <View className="mt-5">
        <Button label="Save account" onPress={handleSubmit} />
      </View>
    </>
  );
}

export function AddAccountModal({ visible, ...form }: AddAccountModalProps) {
  return (
    <Sheet visible={visible} title="Add account" onClose={form.onClose}>
      <AddAccountForm {...form} />
    </Sheet>
  );
}
