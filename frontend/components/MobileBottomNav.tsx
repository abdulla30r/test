import { HomeIcon, ReadQuranIcon, GoToAyahIcon, BookmarkIcon, OthersIcon } from './Icons';

const items = [
  { Icon: HomeIcon, label: 'Home' },
  { Icon: ReadQuranIcon, label: 'Read Quran' },
  { Icon: GoToAyahIcon, label: 'Go to Ayah' },
  { Icon: BookmarkIcon, label: 'Bookmark' },
  { Icon: OthersIcon, label: 'Others' },
];

export function MobileBottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 flex h-14 items-center justify-around border-t border-border bg-primary-bg px-2 lg:hidden">
      {items.map(({ Icon, label }) => (
        <button
          key={label}
          aria-label={label}
          title={label}
          className="flex size-10 items-center justify-center rounded-full text-icon hover:text-primary"
        >
          <Icon width={22} height={22} />
        </button>
      ))}
    </nav>
  );
}
