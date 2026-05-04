import { useState } from 'react';
import { ARABIC_FONTS, type ReaderSettings, type ArabicFontKey } from '@/lib/settings';
import { BookmarkIcon, TextIcon, ChevronDownIcon, ChevronRightIcon } from './Icons';

interface Props {
  settings: ReaderSettings;
  onChange: (patch: Partial<ReaderSettings>) => void;
}

export function SettingsPanel({ settings, onChange }: Props) {
  const [tab, setTab] = useState<'translation' | 'reading'>('translation');
  const [readingOpen, setReadingOpen] = useState(false);
  const [fontOpen, setFontOpen] = useState(true);
  const [fontPickerOpen, setFontPickerOpen] = useState(false);

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 rounded-full border border-border p-1 text-sm">
        <button
          onClick={() => setTab('translation')}
          className={`rounded-full py-1.5 transition-colors ${
            tab === 'translation' ? 'bg-card-shade font-semibold text-pure' : 'text-subtitle'
          }`}
        >
          Translation
        </button>
        <button
          onClick={() => setTab('reading')}
          className={`rounded-full py-1.5 transition-colors ${
            tab === 'reading' ? 'bg-card-shade font-semibold text-pure' : 'text-subtitle'
          }`}
        >
          Reading
        </button>
      </div>

      <div>
        <button
          onClick={() => setReadingOpen((v) => !v)}
          className="flex w-full items-center justify-between py-2 text-left"
        >
          <span className="flex items-center gap-2">
            <BookmarkIcon className="text-icon" />
            <span className="font-semibold text-pure">Reading Settings</span>
          </span>
          <ChevronDownIcon
            className={`text-icon transition-transform ${readingOpen ? '' : '-rotate-90'}`}
          />
        </button>
        {readingOpen && (
          <p className="pt-2 text-xs text-subtitle">
            Reading-mode controls (not implemented in this dummy build).
          </p>
        )}
      </div>

      <div>
        <button
          onClick={() => setFontOpen((v) => !v)}
          className="flex w-full items-center justify-between py-2 text-left"
        >
          <span className="flex items-center gap-2">
            <TextIcon className="text-primary" />
            <span className="font-semibold text-primary">Font Settings</span>
          </span>
          <ChevronDownIcon
            className={`text-icon transition-transform ${fontOpen ? '' : '-rotate-90'}`}
          />
        </button>
        {fontOpen && (
          <div className="space-y-5 pt-2">
            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="text-pure">Arabic Font Size</span>
                <span className="text-primary">{settings.arabicFontSize}</span>
              </div>
              <input
                type="range"
                className="quran-slider w-full"
                min={18}
                max={56}
                value={settings.arabicFontSize}
                onChange={(e) => onChange({ arabicFontSize: parseInt(e.target.value, 10) })}
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="text-pure">Translation Font Size</span>
                <span className="text-primary">{settings.translationFontSize}</span>
              </div>
              <input
                type="range"
                className="quran-slider w-full"
                min={12}
                max={28}
                value={settings.translationFontSize}
                onChange={(e) => onChange({ translationFontSize: parseInt(e.target.value, 10) })}
              />
            </div>

            <div>
              <div className="mb-2 text-sm text-pure">Arabic Font Face</div>
              <button
                onClick={() => setFontPickerOpen((v) => !v)}
                className="flex w-full items-center justify-between rounded-lg border border-border bg-card-shade px-3 py-2.5 text-sm text-pure"
              >
                <span>{ARABIC_FONTS.find((f) => f.key === settings.arabicFont)?.label ?? 'KFGQ'}</span>
                <ChevronRightIcon
                  className={`text-icon transition-transform ${fontPickerOpen ? 'rotate-90' : ''}`}
                />
              </button>
              {fontPickerOpen && (
                <div className="mt-2 overflow-hidden rounded-lg border border-border">
                  {ARABIC_FONTS.map((f) => (
                    <button
                      key={f.key}
                      onClick={() => {
                        onChange({ arabicFont: f.key as ArabicFontKey });
                        setFontPickerOpen(false);
                      }}
                      className={`flex w-full items-center justify-between px-3 py-2 text-left text-sm hover:bg-card-shade ${
                        settings.arabicFont === f.key ? 'bg-card-shade text-primary' : 'text-pure'
                      }`}
                    >
                      <span>{f.label}</span>
                      <span className={`${f.className} text-base`} dir="rtl">
                        بِسْمِ
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="rounded-xl border border-border p-4 bg-secondary-bg">
        <h3 className="text-base font-semibold text-pure">
          Help spread the knowledge of Islam
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-subtitle">
          Your regular support helps us reach our religious brothers and sisters with the
          message of Islam. Join our mission and be part of the big change.
        </p>
        <button
          type="button"
          className="mt-4 w-full rounded-lg bg-primary py-2.5 text-sm font-semibold text-primary-fg transition-opacity hover:opacity-90"
        >
          Support Us
        </button>
      </div>
    </div>
  );
}
