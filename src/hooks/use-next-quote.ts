import { useCallback, useEffect, useState } from 'react';
import { AppState } from 'react-native';
import { QUOTES } from '@/constants/quotes';
import { loadFromStorageAsync, saveToStorage } from '@/utils/storage-helper';

const KEY = 'app_last_quote';

/** Moves to the next quote each time Home opens or the app comes back. Null until the last one has loaded. */
export function useNextQuote() {
  const [index, setIndex] = useState<number | null>(null);

  const showNext = useCallback(async () => {
    const last = await loadFromStorageAsync(KEY, -1);
    const next = (last + 1) % QUOTES.length;
    saveToStorage(KEY, next);
    setIndex(next);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- it is set after loading, not during the effect
    showNext();
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') showNext();
    });
    return () => subscription.remove();
  }, [showNext]);

  return { quote: index === null ? null : QUOTES[index], showNext };
}
