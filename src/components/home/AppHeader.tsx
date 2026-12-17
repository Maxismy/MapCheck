'use client';

import { Moon, Sun } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { LANGUAGE_OPTIONS, type Lang } from '@/lib/content/i18n';
import { useLocaleBundle } from '@/lib/content/use-locale';
import { useTheme } from '@/lib/theme/use-theme';
import { cn } from '@/lib/utils/cn';

interface AppHeaderProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  onGoHome: () => void;
}

export function AppHeader({ lang, onChangeLang, onGoHome }: AppHeaderProps) {
  const { ui: copy } = useLocaleBundle(lang);
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="no-print mb-7 border-b border-slate-200/80 pb-4 dark:border-emerald-950/80 sm:mb-10 sm:pb-5">
      <div className="flex flex-col gap-3.5 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center justify-between gap-3">
          <BrandLogo
            badgeText={copy.freeBadge}
            tagline={copy.tagline}
            onGoHome={onGoHome}
          />

          {/* Mobile theme toggle aligned beside logo */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            aria-pressed={theme === 'dark'}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 shadow-2xs transition-[background-color,border-color,transform] duration-150 ease-out hover:bg-slate-100 active:scale-[0.97] dark:border-emerald-900/70 dark:bg-emerald-950/60 dark:text-slate-100 dark:hover:bg-emerald-900/60 md:hidden"
          >
            {theme === 'dark' ? (
              <Sun className="h-5 w-5 text-amber-300" aria-hidden="true" />
            ) : (
              <Moon className="h-5 w-5 text-slate-700" aria-hidden="true" />
            )}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <nav
            aria-label="Language"
            className="flex flex-wrap items-center gap-1 rounded-2xl border border-slate-200/90 bg-white/95 p-1 shadow-2xs dark:border-emerald-900/70 dark:bg-[#101917]"
          >
            {LANGUAGE_OPTIONS.map((option) => {
              const active = lang === option.code;
              return (
                <button
                  key={option.code}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onChangeLang(option.code)}
                  className={cn(
                    'min-h-[38px] rounded-xl px-3 py-1 text-xs font-semibold transition-[background-color,color,box-shadow,transform] duration-150 ease-out active:scale-[0.98]',
                    active
                      ? 'bg-slate-950 text-white shadow-xs dark:bg-emerald-500 dark:text-emerald-950'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-emerald-950/70 dark:hover:text-white',
                  )}
                >
                  {option.nativeLabel}
                </button>
              );
            })}
          </nav>

          {/* Desktop theme toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            aria-pressed={theme === 'dark'}
            className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 shadow-2xs transition-[background-color,border-color,transform] duration-150 ease-out hover:bg-slate-100 active:scale-[0.97] dark:border-emerald-900/70 dark:bg-[#101917] dark:text-slate-100 dark:hover:bg-emerald-950/70 md:inline-flex"
          >
            {theme === 'dark' ? (
              <Sun className="h-5 w-5 text-amber-300" aria-hidden="true" />
            ) : (
              <Moon className="h-5 w-5 text-slate-700" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
