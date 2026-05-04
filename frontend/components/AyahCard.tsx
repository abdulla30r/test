import { useEffect, useState } from 'react';
import type { Ayah } from '@/types/quran';
import { PlayIcon, PauseIcon, BookmarkIcon, TafsirIcon, MoreIcon } from './Icons';
import { toggleAudio, subscribePlaying, playingKey } from '@/lib/audio';
import { ARABIC_FONTS, type ReaderSettings } from '@/lib/settings';

interface Props {
  ayah: Ayah;
  settings: ReaderSettings;
}

export function AyahCard({ ayah, settings }: Props) {
  const key = `${ayah.surahNumber}:${ayah.number}`;
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setPlaying(playingKey() === key);
    return subscribePlaying((k) => setPlaying(k === key));
  }, [key]);

  const onToggle = () => {
    if (ayah.audioUrl) toggleAudio(key, ayah.audioUrl);
  };

  const fontClass =
    ARABIC_FONTS.find((f) => f.key === settings.arabicFont)?.className ?? 'font-arabic-kfgq';

  const arabicNumber = String(ayah.number).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);
  const translationText = /[.!?]$/.test(ayah.translation.trim())
    ? ayah.translation
    : `${ayah.translation.replace(/\s+$/, '')}.`;

  return (
    <article className="-mx-4 border-b border-border px-4 py-10 first:pt-4 lg:-mx-10 lg:px-10">
      <div className="mx-auto grid max-w-3xl grid-cols-[40px_1fr] gap-2 lg:grid-cols-[48px_1fr]">
        <div className="flex flex-col items-start gap-3">
          <div className="text-base font-semibold text-primary">
            {ayah.surahNumber}:{ayah.number}
          </div>
          <button
            onClick={onToggle}
            aria-label={playing ? 'Pause' : 'Play'}
            className={`flex size-7 items-center justify-center rounded-md hover:bg-card-shade ${
              playing ? 'text-primary' : 'text-icon hover:text-primary'
            }`}
          >
            {playing ? <PauseIcon width={16} height={16} /> : <PlayIcon width={16} height={16} />}
          </button>
          <button
            aria-label="Tafsir"
            className="flex size-7 items-center justify-center rounded-md text-icon hover:bg-card-shade hover:text-primary"
          >
            <TafsirIcon width={18} height={18} />
          </button>
          <button
            aria-label="Bookmark"
            className="flex size-7 items-center justify-center rounded-md text-icon hover:bg-card-shade hover:text-primary"
          >
            <BookmarkIcon width={16} height={18} />
          </button>
          <button
            aria-label="More"
            className="flex size-7 items-center justify-center rounded-md text-icon hover:bg-card-shade hover:text-primary"
          >
            <MoreIcon width={16} height={16} />
          </button>
        </div>

        <div className="min-w-0">
          <div
            dir="rtl"
            lang="ar"
            className={`${fontClass} text-right leading-[2.4] text-pure`}
            style={{ fontSize: `${settings.arabicFontSize}px` }}
          >
            {ayah.arabic}
            <span className="mx-1 inline-block align-middle text-subtitle">﴿{arabicNumber}﴾</span>
          </div>
          <div className="mt-5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-subtitle">
              Saheeh International
            </div>
            <p
              className="mt-2 leading-relaxed text-pure"
              style={{ fontSize: `${settings.translationFontSize}px` }}
            >
              {translationText}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
