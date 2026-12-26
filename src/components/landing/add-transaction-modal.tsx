import { Sheet } from '../ui/sheet';
import { TransactionForm } from './transaction-form';
import { AddTransactionModalProps } from './types';

export function AddTransactionModal({ visible, categories, onClose, onAddTransaction }: AddTransactionModalProps) {
  return (
    <Sheet visible={visible} title="Add transaction" onClose={onClose}>
      <TransactionForm categories={categories} onSubmit={(input) => { onAddTransaction(input); onClose(); }} />
    </Sheet>
  );
}
