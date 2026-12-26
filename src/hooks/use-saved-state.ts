import { useEffect, useState } from 'react';
import { loadFromStorage, loadFromStorageAsync, saveToStorage } from '@/utils/storage-helper';

/**
 * useState that is saved on the device. Nothing is written until the saved value has
 * loaded, so the fallback can never overwrite real data.
 * `fallback` must not be created during render, or it would load again each time.
 */
export function useSavedState<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => loadFromStorage(key, fallback));
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    loadFromStorageAsync(key, fallback).then((saved) => {
      setValue(saved);
      setIsLoaded(true);
    });
  }, [key, fallback]);

  useEffect(() => {
    if (isLoaded) saveToStorage(key, value);
  }, [key, value, isLoaded]);

  return [value, setValue] as const;
}
