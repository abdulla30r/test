import type { Ayah, Surah } from '@/types/quran';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
const RECITER = process.env.NEXT_PUBLIC_AUDIO_RECITER || 'Alafasy_128kbps';

const toSurah = (c: any): Surah => ({
  number: c.id,
  englishName: c.transliteration,
  englishTranslation: c.translation,
  arabicName: c.name,
  ayahCount: c.total_verses,
  revelationPlace: c.type === 'medinan' ? 'Madinah' : 'Makkah',
});

export async function fetchSurahs(): Promise<Surah[]> {
  const res = await fetch(`${API_URL}/api/chapters`);
  if (!res.ok) throw new Error(`Failed to fetch chapters: ${res.status}`);
  return (await res.json()).map(toSurah);
}

export async function fetchSurah(number: number): Promise<{ surah: Surah; ayahs: Ayah[] }> {
  const res = await fetch(`${API_URL}/api/chapters/${number}`);
  if (!res.ok) throw new Error(`Failed to fetch chapter ${number}: ${res.status}`);
  const c = await res.json();
  const pad = (n: number) => String(n).padStart(3, '0');
  return {
    surah: toSurah(c),
    ayahs: c.verses.map((v: any) => ({
      surahNumber: c.id,
      number: v.id,
      arabic: v.text,
      translation: v.translation,
      audioUrl: `https://everyayah.com/data/${RECITER}/${pad(c.id)}${pad(v.id)}.mp3`,
    })),
  };
}

export async function searchAyahs(
  query: string,
  signal?: AbortSignal,
): Promise<Array<Ayah & { surahName: string }>> {
  const q = query.trim();
  if (!q) return [];
  const res = await fetch(`${API_URL}/api/search?q=${encodeURIComponent(q)}`, { signal });
  if (!res.ok) return [];
  return (await res.json()).map((h: any) => ({
    surahNumber: h.surahNumber,
    number: h.ayahNumber,
    arabic: h.arabic,
    translation: h.translation,
    surahName: h.surahName,
  }));
}
