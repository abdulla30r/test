import { useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';

export default function HomePage() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/1/');
  }, [router]);
  return (
    <>
      <Head>
        <title>Quran Mazid — Read, Study, and Learn The Quran</title>
      </Head>
      <main className="flex min-h-screen items-center justify-center bg-primary-bg text-pure">
        <p className="text-sm text-subtitle">Loading…</p>
      </main>
    </>
  );
}
