import { useEffect, useState } from 'react';

export type ArabicFontKey = 'kfgq' | 'amiri';

export interface ReaderSettings {
  arabicFont: ArabicFontKey;
  arabicFontSize: number;
  translationFontSize: number;
}

export const ARABIC_FONTS: { key: ArabicFontKey; label: string; className: string }[] = [
  { key: 'kfgq', label: 'KFGQ', className: 'font-arabic-kfgq' },
  { key: 'amiri', label: 'Amiri Quran', className: 'font-arabic-amiri' },
];

const DEFAULTS: ReaderSettings = { arabicFont: 'kfgq', arabicFontSize: 30, translationFontSize: 17 };
const STORAGE_KEY = 'quran-reader-settings';

export function useSettings(): [ReaderSettings, (patch: Partial<ReaderSettings>) => void] {
  const [settings, setSettings] = useState<ReaderSettings>(DEFAULTS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setSettings({ ...DEFAULTS, ...JSON.parse(raw) });
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {}
  }, [settings, hydrated]);

  return [settings, (patch) => setSettings((prev) => ({ ...prev, ...patch }))];
}
