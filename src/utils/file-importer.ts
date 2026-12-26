import * as DocumentPicker from 'expo-document-picker';
import { File } from 'expo-file-system';
import { ImportResult } from '@/types/finance';
import { parseBackup } from './backup-parser';

/** Lets the user choose a file and reads it. Nothing is saved until they confirm. */
export async function pickBackupFile(): Promise<ImportResult> {
  try {
    const result = await DocumentPicker.getDocumentAsync({ type: '*/*', copyToCacheDirectory: true });
    if (result.canceled) return { status: 'cancelled' };

    const asset = result.assets[0];
    // On web the picker gives a browser file. On a phone it gives a path to read.
    const text = await (asset.file ?? new File(asset.uri)).text();
    return parseBackup(text);
  } catch (error) {
    console.warn('Could not read the chosen file:', error);
    return { status: 'error', message: 'The file couldn’t be opened. Try choosing it again.' };
  }
}
