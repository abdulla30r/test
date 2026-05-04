import Link from 'next/link';
import { HomeIcon, ReadQuranIcon, GoToAyahIcon, BookmarkIcon, OthersIcon, LogoIcon } from './Icons';

const items = [
  { Icon: HomeIcon, label: 'Home' },
  { Icon: ReadQuranIcon, label: 'Read Quran' },
  { Icon: GoToAyahIcon, label: 'Go to Ayah' },
  { Icon: BookmarkIcon, label: 'Bookmark' },
  { Icon: OthersIcon, label: 'Others' },
];

export function IconSidebar() {
  return (
    <nav
      aria-label="Primary"
      className="fixed left-0 top-0 z-30 hidden h-screen w-side-nav flex-col items-center border-r border-border bg-secondary-bg lg:flex"
    >
      <Link
        href="/1"
        className="flex h-top-nav w-full items-center justify-center"
        aria-label="Quran Mazid home"
      >
        <LogoIcon />
      </Link>
      <div className="flex flex-1 flex-col items-center justify-center gap-4">
        {items.map(({ Icon, label }) => (
          <button
            key={label}
            aria-label={label}
            title={label}
            className="flex size-10 items-center justify-center rounded-lg text-icon hover:bg-card-shade hover:text-primary"
          >
            <Icon width={22} height={22} />
          </button>
        ))}
      </div>
    </nav>
  );
}
