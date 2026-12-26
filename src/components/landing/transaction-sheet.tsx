import { useState } from 'react';
import { View } from 'react-native';
import { formatDay } from '@/utils/date';
import { Button } from '../ui/button';
import { DetailBody } from '../ui/detail-sheet';
import { Sheet } from '../ui/sheet';
import { TransactionForm } from './transaction-form';
import { categoryName, signedAmount } from './transaction-row';
import { TransactionSheetProps } from './types';

/** One transaction: its details, with Edit and Delete. Editing happens in the same sheet. */
export function TransactionSheet({ visible, transaction, categories, isReadOnly, onUpdate, onDelete, onClose }: TransactionSheetProps) {
  const [isEditing, setIsEditing] = useState(false);
  if (!transaction) return null;

  const close = () => {
    setIsEditing(false);
    onClose();
  };

  return (
    <Sheet visible={visible} title={isEditing ? 'Edit transaction' : transaction.title} onClose={close}>
      {isEditing ? (
        <TransactionForm categories={categories} initial={transaction} onSubmit={(input) => { onUpdate(transaction.id, input); close(); }} />
      ) : (
        <>
          <DetailBody
            amount={signedAmount(transaction)}
            tone={transaction.type === 'income' ? 'positive' : 'ink'}
            rows={[
              { label: 'Category', value: categoryName(transaction) },
              { label: 'Date', value: formatDay(transaction.date) },
            ]}
          />
          {isReadOnly ? null : (
            <View className="mt-6 flex-row gap-3">
              <View className="flex-1"><Button kind="danger" label="Delete" onPress={() => { onDelete(transaction.id); close(); }} /></View>
              <View className="flex-1"><Button label="Edit" onPress={() => setIsEditing(true)} /></View>
            </View>
          )}
        </>
      )}
    </Sheet>
  );
}
