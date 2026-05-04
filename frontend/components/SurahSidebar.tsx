import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { Surah } from '@/types/quran';
import { SearchIcon } from './Icons';

interface Props {
  surahs: Surah[];
  activeNumber: number;
  onSelect?: () => void;
}

const tabs = ['Surah', 'Juz', 'Page'] as const;

export function SurahSidebar({ surahs, activeNumber, onSelect }: Props) {
  const [tab, setTab] = useState<(typeof tabs)[number]>('Surah');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return surahs;
    return surahs.filter(
      (s) =>
        s.englishName.toLowerCase().includes(q) ||
        s.englishTranslation.toLowerCase().includes(q) ||
        s.arabicName.includes(query.trim()) ||
        String(s.number) === q,
    );
  }, [surahs, query]);

  return (
    <div className="flex h-full w-full flex-col bg-primary-bg">
      <div className="px-4 pt-5">
        <div className="relative grid grid-cols-3 rounded-full bg-card-shade p-1 text-sm font-medium">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`relative z-10 rounded-full py-1.5 transition-colors ${
                tab === t ? 'bg-primary-bg text-pure shadow-sm' : 'text-subtitle-secondary'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 pt-4">
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-icon" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Surah"
            className="w-full rounded-full border border-border bg-card-shade py-2.5 pl-10 pr-4 text-sm text-pure placeholder:text-subtitle focus:border-primary focus:outline-none"
          />
        </div>
      </div>

      <div className="scrollbar-thin mt-4 flex-1 overflow-y-auto px-4 pb-4">
        <ul className="flex flex-col gap-2.5">
          {filtered.map((s) => {
            const isActive = s.number === activeNumber;
            return (
              <li key={s.number}>
                <Link
                  href={`/${s.number}`}
                  onClick={onSelect}
                  className={`flex items-center gap-4 rounded-2xl border px-3 py-3 transition-colors ${
                    isActive
                      ? 'border-primary/30 bg-primary/10'
                      : 'border-border bg-card-shade/40 hover:bg-card-shade'
                  }`}
                >
                  <span className="relative grid size-10 shrink-0 place-items-center">
                    <span
                      className={`absolute inset-0 rotate-45 rounded-md ${
                        isActive ? 'bg-primary' : 'bg-card-shade'
                      }`}
                    />
                    <span
                      className={`relative text-sm font-semibold ${
                        isActive ? 'text-primary-fg' : 'text-subtitle-secondary'
                      }`}
                    >
                      {s.number}
                    </span>
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[15px] font-semibold text-pure">
                      {s.englishName}
                    </div>
                    <div className="truncate text-xs text-subtitle">{s.englishTranslation}</div>
                  </div>
                  <span className="font-arabic-kfgq shrink-0 text-base text-subtitle-secondary">
                    {s.arabicName}
                  </span>
                </Link>
              </li>
            );
          })}
          {filtered.length === 0 && (
            <li className="px-4 py-8 text-center text-sm text-subtitle">No matches.</li>
          )}
        </ul>
      </div>
    </div>
  );
}
