import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import { loadFromStorageAsync, removeFromStorage, saveToStorage } from './storage-helper';

const KEY = 'app_passcode';
// Browsers have no secure storage, so the web version keeps using localStorage.
const hasSecureStorage = Platform.OS !== 'web';

export async function savePasscode(pin: string): Promise<void> {
  if (hasSecureStorage) await SecureStore.setItemAsync(KEY, pin);
  else saveToStorage(KEY, pin);
}

/** `isNewInstall` clears a leftover passcode: iPhones keep secure items after an app is deleted. */
export async function loadPasscode(isNewInstall: boolean): Promise<string | null> {
  if (!hasSecureStorage) return loadFromStorageAsync<string | null>(KEY, null);

  // Older versions kept the passcode in a plain file. Move it, and only then delete the file.
  const plain = await loadFromStorageAsync<string | null>(KEY, null);
  if (plain) {
    await SecureStore.setItemAsync(KEY, plain);
    await removeFromStorage(KEY);
    return plain;
  }

  if (isNewInstall) {
    await SecureStore.deleteItemAsync(KEY);
    return null;
  }
  return SecureStore.getItemAsync(KEY);
}
