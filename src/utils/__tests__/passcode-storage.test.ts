import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { loadPasscode, savePasscode } from '../passcode-storage';

const mockSecure = new Map<string, string>();
const mockFiles = new Map<string, string>();

jest.mock('react-native', () => ({ Platform: { OS: 'ios' } }));
jest.mock('expo-secure-store', () => ({
  setItemAsync: async (key: string, value: string) => void mockSecure.set(key, value),
  getItemAsync: async (key: string) => mockSecure.get(key) ?? null,
  deleteItemAsync: async (key: string) => void mockSecure.delete(key),
}));
jest.mock('expo-file-system/legacy', () => ({
  documentDirectory: '/',
  getInfoAsync: async (path: string) => ({ exists: mockFiles.has(path) }),
  readAsStringAsync: async (path: string) => mockFiles.get(path),
  deleteAsync: async (path: string) => void mockFiles.delete(path),
}));

const OLD_FILE = '/finance_app_app_passcode.json';

describe('passcode storage', () => {
  beforeEach(() => {
    mockSecure.clear();
    mockFiles.clear();
  });

  it('keeps the passcode in secure storage, not in a file', async () => {
    await savePasscode('1234');
    expect(await loadPasscode(false)).toBe('1234');
    expect(mockFiles.size).toBe(0);
  });

  it('moves a passcode saved by an older version and deletes the plain file', async () => {
    mockFiles.set(OLD_FILE, '"5678"');
    expect(await loadPasscode(false)).toBe('5678');
    expect(mockSecure.get('app_passcode')).toBe('5678');
    expect(mockFiles.has(OLD_FILE)).toBe(false);
  });

  it('ignores a passcode left behind by a deleted copy of the app', async () => {
    mockSecure.set('app_passcode', '9999');
    expect(await loadPasscode(true)).toBeNull();
  });
});
