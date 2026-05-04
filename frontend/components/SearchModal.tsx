import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { Ayah } from '@/types/quran';
import { searchAyahs } from '@/lib/api';
import { CloseIcon, SearchIcon } from './Icons';

interface Props {
  open: boolean;
  onClose: () => void;
}

type Result = Ayah & { surahName: string };

export function SearchModal({ open, onClose }: Props) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setResults([]);
    }
  }, [open]);

  useEffect(() => {
    const q = query.trim();
    if (!q) {
      setResults([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    const controller = new AbortController();
    const t = setTimeout(() => {
      searchAyahs(q, controller.signal)
        .then((r) => setResults(r))
        .catch((err) => {
          if (err?.name !== 'AbortError') setResults([]);
        })
        .finally(() => setLoading(false));
    }, 200);
    return () => {
      clearTimeout(t);
      controller.abort();
    };
  }, [query]);

  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 pt-20"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-border bg-primary-bg shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <SearchIcon className="text-icon" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search ayahs by Arabic or English text…"
            className="flex-1 bg-transparent text-base text-pure placeholder:text-subtitle focus:outline-none"
          />
          <button
            onClick={onClose}
            aria-label="Close"
            className="flex size-8 items-center justify-center rounded-full text-icon hover:bg-card-shade"
          >
            <CloseIcon />
          </button>
        </div>
        <div className="max-h-[60vh] overflow-y-auto scrollbar-thin">
          {!query.trim() && (
            <p className="px-4 py-8 text-center text-sm text-subtitle">
              Start typing to search across all surahs.
            </p>
          )}
          {query.trim() && loading && (
            <p className="px-4 py-8 text-center text-sm text-subtitle">Searching…</p>
          )}
          {query.trim() && !loading && results.length === 0 && (
            <p className="px-4 py-8 text-center text-sm text-subtitle">No matches found.</p>
          )}
          <ul>
            {results.map((r) => (
              <li key={`${r.surahNumber}:${r.number}`}>
                <Link
                  href={`/${r.surahNumber}#${r.surahNumber}-${r.number}`}
                  onClick={onClose}
                  className="block border-b border-border px-4 py-3 hover:bg-card-shade"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-primary">
                      {r.surahName} · {r.surahNumber}:{r.number}
                    </span>
                  </div>
                  <div
                    dir="rtl"
                    className="font-arabic-kfgq mt-1 text-right text-lg text-pure"
                  >
                    {r.arabic}
                  </div>
                  <p className="mt-1 text-sm text-subtitle-secondary">{r.translation}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
