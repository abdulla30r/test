import {
  HeartIcon,
  MenuIcon,
  MoonIcon,
  SearchIcon,
  SettingsIcon,
  SunIcon,
} from "./Icons";

interface Props {
  theme: "light" | "dark";
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  onOpenMobileNav: () => void;
  onOpenMobileSettings: () => void;
}

export function Header({
  theme,
  onToggleTheme,
  onOpenSearch,
  onOpenMobileNav,
  onOpenMobileSettings,
}: Props) {
  return (
    <header className="flex h-top-nav items-center justify-between border-b border-border bg-primary-bg px-3 lg:pr-6">
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileNav}
          aria-label="Open navigation"
          className="flex size-9 items-center justify-center rounded-full text-pure hover:bg-card-shade lg:hidden"
        >
          <MenuIcon />
        </button>
        <div>
          <div className="text-base font-semibold leading-tight text-pure lg:text-xl">
            Quran Mazid
          </div>
          <div className="hidden text-[11px] text-subtitle lg:block">
            Read, Study, and Learn The Quran
          </div>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <button
          onClick={onOpenSearch}
          aria-label="Search"
          className="flex size-9 items-center justify-center rounded-full bg-card-shade text-primary hover:bg-card-shade/80"
        >
          <SearchIcon />
        </button>
        <button
          onClick={onToggleTheme}
          aria-label="Toggle theme"
          className="flex size-9 items-center justify-center rounded-full bg-card-shade text-primary hover:bg-card-shade/80"
        >
          {theme === "dark" ? <SunIcon /> : <MoonIcon />}
        </button>
        <button
          onClick={onOpenMobileSettings}
          aria-label="Settings"
          className="flex size-9 items-center justify-center rounded-full bg-card-shade text-primary hover:bg-card-shade/80 lg:hidden"
        >
          <SettingsIcon />
        </button>
        <button className="hidden items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-fg hover:opacity-90 lg:flex">
          Support Us
          <HeartIcon />
        </button>
      </div>
    </header>
  );
}
