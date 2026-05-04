import '@/styles/globals.css';
import type { AppProps } from 'next/app';
import { Inter, Amiri_Quran } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const amiriQuran = Amiri_Quran({
  weight: '400',
  subsets: ['arabic'],
  variable: '--font-arabic',
  display: 'swap',
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${inter.variable} ${amiriQuran.variable} font-sans`}>
      <Component {...pageProps} />
    </div>
  );
}
