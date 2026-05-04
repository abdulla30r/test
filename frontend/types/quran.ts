export interface Surah {
  number: number;
  englishName: string;
  englishTranslation: string;
  arabicName: string;
  ayahCount: number;
  revelationPlace: 'Makkah' | 'Madinah';
}

export interface Ayah {
  surahNumber: number;
  number: number;
  arabic: string;
  translation: string;
  audioUrl?: string;
}
