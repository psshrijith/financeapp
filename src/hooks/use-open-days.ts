import { useState } from 'react';

/** Remembers which days are open in a list grouped by day. All start closed. */
export function useOpenDays() {
  const [openDays, setOpenDays] = useState<string[]>([]);
  return {
    isOpen: (day: string) => openDays.includes(day),
    toggle: (day: string) =>
      setOpenDays((prev) => (prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day])),
  };
}
