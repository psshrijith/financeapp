import { useState } from 'react';
import { ImportResult } from '@/types/finance';
import { pickBackupFile } from '@/utils/file-importer';
import { DetailSheet } from '../ui/detail-sheet';
import { SettingGroup, SettingRow } from './setting-row';
import { Confirmation, DataSettingsProps } from './types';

const countText = (count: number) => `${count.toLocaleString('en-IN')} ${count === 1 ? 'transaction' : 'transactions'}`;

/** Anything that replaces or deletes transactions asks first. */
export function DataSettings(props: DataSettingsProps) {
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const saved = countText(props.transactionCount);

  const ask = (next: Confirmation) => {
    setConfirmation(next);
    setIsOpen(true);
  };

  const showImport = (result: ImportResult) => {
    if (result.status === 'cancelled') return;
    if (result.status === 'error') {
      ask({ title: 'Couldn’t import that file', message: result.message });
      return;
    }
    const skipped = result.skipped > 0 ? ` ${countText(result.skipped)} couldn’t be read and will be left out.` : '';
    ask({
      title: `Import ${countText(result.transactions.length)}?`,
      message: `This replaces the ${saved} saved now. You can’t undo this.${skipped}`,
      actionLabel: 'Replace my transactions',
      onAction: () => props.onImport(result.transactions),
    });
  };

  return (
    <>
      <SettingGroup title="Data">
        <SettingRow icon="document-outline" label="Import a file" detail="JSON backups only" onPress={async () => showImport(await pickBackupFile())} />
        <SettingRow
          icon="cloud-download-outline"
          label="Load built-in backup"
          onPress={() => ask({
            title: 'Load the built-in backup?',
            message: `This replaces the ${saved} saved now. You can’t undo this.`,
            actionLabel: 'Replace my transactions',
            onAction: props.onRestoreBackup,
          })}
        />
        {props.transactionCount > 0 ? (
          <SettingRow
            icon="trash-outline"
            label="Clear all transactions"
            onPress={() => ask({
              title: 'Clear all transactions?',
              message: `This deletes the ${saved} saved now. You can’t undo this.`,
              actionLabel: 'Delete all transactions',
              onAction: props.onClearTransactions,
            })}
          />
        ) : null}
        <SettingRow
          icon="flask-outline"
          label="Sample data"
          detail="Try the app without changing your own data"
          toggle={{ value: props.useDemoData, onChange: props.onToggleDemoData }}
        />
      </SettingGroup>
      {confirmation ? <DetailSheet visible={isOpen} {...confirmation} onClose={() => setIsOpen(false)} /> : null}
    </>
  );
}
