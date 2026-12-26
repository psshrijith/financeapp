import { useState } from 'react';
import { View } from 'react-native';
import { TransactionType } from '@/types/finance';
import { toIsoDate } from '@/utils/date';
import { parseAmount } from '@/utils/money';
import { Button } from '../ui/button';
import { DateField } from '../ui/date-field';
import { AmountField, Field, FieldError } from '../ui/fields';
import { Segmented } from '../ui/segmented';
import { SheetScroll } from '../ui/sheet';
import { CategoryPicker } from './category-picker';
import { NO_CATEGORY, TRANSACTION_TYPES } from './constants';
import { categoryName, emojiFor } from './transaction-row';
import { TransactionFormProps } from './types';

/** Adds a transaction, or edits one when `initial` is given. */
export function TransactionForm({ categories, initial, onSubmit }: TransactionFormProps) {
  const initialCategory = initial ? categoryName(initial) : (categories[0]?.name ?? NO_CATEGORY.name);
  const [type, setType] = useState<TransactionType>(initial?.type ?? 'expense');
  const [amount, setAmount] = useState(initial ? String(initial.amount) : '');
  const [title, setTitle] = useState(initial && initial.title !== initialCategory ? initial.title : '');
  const [category, setCategory] = useState(initialCategory);
  const [date, setDate] = useState(initial?.date ?? toIsoDate(new Date()));
  const [error, setError] = useState('');

  // The transaction's category may have been removed from the list since it was added.
  const isListed = categories.some((c) => c.name === initialCategory);
  const options = isListed ? categories : [{ name: initialCategory, emoji: initial ? emojiFor(initial) : NO_CATEGORY.emoji }, ...categories];

  const handleSubmit = () => {
    const value = parseAmount(amount);
    if (value <= 0) {
      setError('Enter an amount above zero.');
      return;
    }
    const emoji = options.find((c) => c.name === category)?.emoji ?? NO_CATEGORY.emoji;
    onSubmit({ title: title.trim() || category, amount: value, type, category, emoji, date });
  };

  return (
    <>
      <SheetScroll>
        <View className="gap-5">
          <Segmented options={TRANSACTION_TYPES} value={type} onChange={setType} />
          <View className="gap-2">
            <AmountField label="Amount" value={amount} onChangeText={(text) => { setAmount(text); setError(''); }} autoFocus={!initial} />
            <FieldError message={error} />
          </View>
          <CategoryPicker categories={options} selected={category} onSelect={setCategory} />
          <DateField value={date} onChange={setDate} />
          <Field label="Note (optional)" value={title} onChangeText={setTitle} placeholder={type === 'income' ? 'Salary' : 'Swiggy'} />
        </View>
      </SheetScroll>
      <View className="mt-5">
        <Button label={initial ? 'Save changes' : type === 'income' ? 'Save income' : 'Save expense'} onPress={handleSubmit} />
      </View>
    </>
  );
}
