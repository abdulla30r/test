import type { Surah } from '@/types/quran';

export function SurahHeader({ surah }: { surah: Surah }) {
  const imageSrc =
    surah.revelationPlace === 'Madinah'
      ? '/assets/images/madinah.png'
      : '/assets/images/makkah.png';

  return (
    <div className="pb-6 pt-2">
      <div className="relative mx-auto flex max-w-3xl items-center justify-center py-2">
        <img
          src={imageSrc}
          alt={surah.revelationPlace}
          aria-hidden
          className="absolute left-0 top-1/2 h-24 w-auto -translate-y-1/2 opacity-80 dark:invert lg:h-28"
        />
        <div className="text-center">
          <h1 className="text-2xl font-bold text-pure lg:text-3xl">
            Surah {surah.englishName}
          </h1>
          <p className="mt-1 text-sm text-subtitle">
            Ayah-{surah.ayahCount}, {surah.revelationPlace}
          </p>
        </div>
      </div>
    </div>
  );
}
