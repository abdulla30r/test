import Head from 'next/head';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import Headroom from 'react-headroom';
import type { GetStaticPaths, GetStaticProps } from 'next';
import { fetchSurah, fetchSurahs } from '@/lib/api';
import type { Ayah, Surah } from '@/types/quran';
import { Header } from '@/components/Header';
import { IconSidebar } from '@/components/IconSidebar';
import { SurahSidebar } from '@/components/SurahSidebar';
import { SurahHeader } from '@/components/SurahHeader';
import { AyahCard } from '@/components/AyahCard';
import { SettingsPanel } from '@/components/SettingsPanel';
import { SearchModal } from '@/components/SearchModal';
import { MobileBottomNav } from '@/components/MobileBottomNav';
import { CloseIcon, ChevronLeftIcon, ChevronRightIcon } from '@/components/Icons';
import { useSettings } from '@/lib/settings';
import { useTheme } from '@/lib/theme';

interface Props {
  surah: Surah;
  ayahs: Ayah[];
  surahs: Surah[];
}

export const getStaticPaths: GetStaticPaths = async () => {
  const surahs = await fetchSurahs();
  return {
    paths: surahs.map((s) => ({ params: { surah: String(s.number) } })),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const num = Number(params?.surah);
  if (!Number.isInteger(num) || num < 1 || num > 114) return { notFound: true };
  const [{ surah, ayahs }, surahs] = await Promise.all([
    fetchSurah(num),
    fetchSurahs(),
  ]);
  return { props: { surah, ayahs, surahs } };
};

export default function SurahPage({ surah, ayahs, surahs = [] }: Props) {
  const [settings, updateSettings] = useSettings();
  const [theme, toggleTheme] = useTheme();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [mobileSettingsOpen, setMobileSettingsOpen] = useState(false);
  const [navHidden, setNavHidden] = useState(false);

  useEffect(() => {
    setMobileNavOpen(false);
    setMobileSettingsOpen(false);
  }, [surah.number]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const prev = surahs.find((s) => s.number === surah.number - 1);
  const next = surahs.find((s) => s.number === surah.number + 1);

  return (
    <>
      <Head>
        <title>{`Surah ${surah.englishName} (${String(surah.number).padStart(2, '0')}) - Arabic, English Translation | Quran Mazid`}</title>
        <meta
          name="description"
          content={`Read Surah ${surah.englishName} (${surah.englishTranslation}) with Arabic text and English translation.`}
        />
      </Head>

      <div
        className={`min-h-screen bg-primary-bg text-pure lg:pl-side-nav ${
          navHidden ? 'nav-hidden' : ''
        }`}
      >
        <IconSidebar />
        <Headroom
          style={{ zIndex: 20 }}
          onPin={() => setNavHidden(false)}
          onUnpin={() => setNavHidden(true)}
          onUnfix={() => setNavHidden(false)}
        >
          <Header
            theme={theme}
            onToggleTheme={toggleTheme}
            onOpenSearch={() => setSearchOpen(true)}
            onOpenMobileNav={() => setMobileNavOpen(true)}
            onOpenMobileSettings={() => setMobileSettingsOpen(true)}
          />
        </Headroom>

        <div className="flex flex-col lg:flex-row lg:items-start">
          <aside className="quran-sidebar hidden w-left-sidebar shrink-0 border-r border-border lg:block lg:sticky lg:overflow-hidden">
            <SurahSidebar surahs={surahs} activeNumber={surah.number} />
          </aside>

          <main className="min-w-0 flex-1 px-4 pb-20 pt-4 lg:px-10 lg:pb-10">
            <SurahHeader surah={surah} />
            <div>
              {ayahs.map((a) => (
                <div key={a.number} id={`${surah.number}-${a.number}`}>
                  <AyahCard ayah={a} settings={settings} />
                </div>
              ))}
            </div>
            <div className="mx-auto flex max-w-3xl items-center justify-center gap-3 pt-8">
              {prev ? (
                <Link
                  href={`/${prev.number}`}
                  className="flex items-center gap-1 rounded-full border border-border px-4 py-2 text-sm text-pure hover:bg-card-shade"
                >
                  <ChevronLeftIcon /> Previous
                </Link>
              ) : (
                <span className="flex items-center gap-1 rounded-full border border-border px-4 py-2 text-sm text-subtitle opacity-60">
                  <ChevronLeftIcon /> Previous
                </span>
              )}
              {next ? (
                <Link
                  href={`/${next.number}`}
                  className="flex items-center gap-1 rounded-full border border-border px-4 py-2 text-sm text-pure hover:bg-card-shade"
                >
                  Next <ChevronRightIcon />
                </Link>
              ) : (
                <span className="flex items-center gap-1 rounded-full border border-border px-4 py-2 text-sm text-subtitle opacity-60">
                  Next <ChevronRightIcon />
                </span>
              )}
            </div>
          </main>

          <aside className="quran-sidebar hidden w-right-sidebar shrink-0 border-l border-border px-5 py-5 lg:block lg:sticky lg:overflow-y-auto scrollbar-thin">
            <SettingsPanel settings={settings} onChange={updateSettings} />
          </aside>
        </div>

        <MobileBottomNav />

        {/* Mobile surah drawer */}
        {mobileNavOpen && (
          <div
            className="fixed inset-0 z-40 flex bg-black/50 lg:hidden"
            onClick={() => setMobileNavOpen(false)}
          >
            <div
              className="h-full w-[88%] max-w-sm bg-primary-bg"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <span className="font-semibold text-pure">Surahs</span>
                <button
                  onClick={() => setMobileNavOpen(false)}
                  aria-label="Close"
                  className="flex size-9 items-center justify-center rounded-full text-icon hover:bg-card-shade"
                >
                  <CloseIcon />
                </button>
              </div>
              <div className="h-[calc(100%-57px)]">
                <SurahSidebar surahs={surahs} activeNumber={surah.number} onSelect={() => setMobileNavOpen(false)} />
              </div>
            </div>
          </div>
        )}

        {/* Mobile settings drawer */}
        {mobileSettingsOpen && (
          <div
            className="fixed inset-0 z-40 flex justify-end bg-black/50 lg:hidden"
            onClick={() => setMobileSettingsOpen(false)}
          >
            <div
              className="h-full w-[88%] max-w-sm overflow-y-auto bg-primary-bg p-4 scrollbar-thin"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="font-semibold text-pure">Settings</span>
                <button
                  onClick={() => setMobileSettingsOpen(false)}
                  aria-label="Close"
                  className="flex size-9 items-center justify-center rounded-full text-icon hover:bg-card-shade"
                >
                  <CloseIcon />
                </button>
              </div>
              <SettingsPanel settings={settings} onChange={updateSettings} />
            </div>
          </div>
        )}

        <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      </div>
    </>
  );
}
