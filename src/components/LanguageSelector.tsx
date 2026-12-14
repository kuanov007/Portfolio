import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SUPPORTED_LOCALES, type Locale } from '../i18n/translations';
import { useTranslation } from '../i18n/useTranslation';

export function LanguageSelector() {
  const { locale, setLocale, t } = useTranslation();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const handleSelect = (nextLocale: Locale) => {
    setLocale(nextLocale);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const handleButtonKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      setOpen(true);
    }
  };

  const handleOptionKeyDown = (event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const next = (idx + 1) % SUPPORTED_LOCALES.length;
      const buttons = containerRef.current?.querySelectorAll<HTMLButtonElement>('[role="option"]');
      buttons?.[next]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      const prev = (idx - 1 + SUPPORTED_LOCALES.length) % SUPPORTED_LOCALES.length;
      const buttons = containerRef.current?.querySelectorAll<HTMLButtonElement>('[role="option"]');
      buttons?.[prev]?.focus();
    }
  };

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleButtonKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.nav.languageSelectorAria}
        className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-black/10 bg-white px-2.5 text-xs font-medium tracking-wide text-zinc-700 transition-colors duration-150 hover:bg-zinc-100 hover:text-zinc-950 dark:border-white/10 dark:bg-[#18181B] dark:text-zinc-300 dark:hover:bg-white/[0.06] dark:hover:text-[#FAFAFA] whitespace-nowrap shrink-0"
      >
        <span className="font-mono">{locale.toUpperCase()}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-zinc-500 transition-transform duration-150 dark:text-[#A1A1AA] ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="listbox"
            aria-label={t.nav.languageSelectorAria}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 mt-1.5 w-24 origin-top-right overflow-hidden rounded-lg border border-black/10 bg-white p-1 shadow-lg dark:border-white/10 dark:bg-[#18181B]"
          >
            {SUPPORTED_LOCALES.map((item, idx) => {
              const isSelected = item.code === locale;
              return (
                <button
                  key={item.code}
                  role="option"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(item.code)}
                  onKeyDown={(e) => handleOptionKeyDown(e, idx)}
                  className={`flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left font-mono text-xs transition-colors ${
                    isSelected
                      ? 'bg-[#7C3AED]/10 font-semibold text-[#7C3AED] dark:bg-[#8B5CF6]/15 dark:text-[#A78BFA]'
                      : 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/[0.06] dark:hover:text-[#FAFAFA]'
                  }`}
                >
                  <span>{item.shortLabel}</span>
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#7C3AED] dark:bg-[#8B5CF6]"
                    />
                  )}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
