import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SUPPORTED_LOCALES, type Locale } from '../i18n/translations';
import { useTranslation } from '../i18n/useTranslation';

interface LanguageSelectorProps {
  dropUp?: boolean;
}

export function LanguageSelector({ dropUp = false }: LanguageSelectorProps) {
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
        className="inline-flex h-8 items-center justify-center gap-1 rounded-full px-2.5 text-xs font-medium text-zinc-700 transition-colors duration-150 hover:bg-black/[0.05] hover:text-zinc-950 dark:text-[#8E8E93] dark:hover:bg-white/[0.08] dark:hover:text-[#FAFAFA] whitespace-nowrap shrink-0"
      >
        <span className="font-mono text-[11px]">{locale.toUpperCase()}</span>
        <ChevronDown
          className={`h-3 w-3 opacity-70 transition-transform duration-150 ${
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
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: dropUp ? 4 : -4, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: dropUp ? 4 : -4, scale: 0.96 }
            }
            transition={{ duration: prefersReducedMotion ? 0 : 0.15, ease: [0.16, 1, 0.3, 1] }}
            className={`absolute z-40 w-24 overflow-hidden rounded-xl border border-black/[0.08] bg-white/95 p-1 shadow-xl backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#0D0D10]/95 ${
              dropUp
                ? 'bottom-full left-0 mb-2 origin-bottom-left lg:left-auto lg:right-0 lg:origin-bottom-right'
                : 'right-0 mt-2.5 origin-top-right'
            }`}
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
                  className={`relative flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left font-mono text-xs transition-colors ${
                    isSelected
                      ? 'font-semibold text-zinc-950 dark:text-[#FAFAFA]'
                      : 'text-zinc-600 hover:bg-black/[0.04] hover:text-zinc-950 dark:text-[#8E8E93] dark:hover:bg-white/[0.06] dark:hover:text-[#FAFAFA]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeLocaleHighlight"
                      transition={{
                        type: prefersReducedMotion ? 'tween' : 'spring',
                        duration: prefersReducedMotion ? 0 : 0.25,
                        bounce: 0.15,
                      }}
                      className="absolute inset-0 rounded-lg bg-[#7C3AED]/10 dark:bg-[#8B5CF6]/15"
                    />
                  )}
                  <span className="relative z-10">{item.shortLabel}</span>
                  {isSelected && (
                    <Check
                      className="relative z-10 h-3 w-3 text-[#7C3AED] dark:text-[#8B5CF6]"
                      aria-hidden="true"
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
