import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { Theme } from '../hooks/useTheme';
import { SUPPORTED_LOCALES } from '../i18n/translations';
import { useTranslation } from '../i18n/useTranslation';
import { LanguageSelector } from './LanguageSelector';
import { ThemeToggle } from './ThemeToggle';

export type NavKey =
  | 'home'
  | 'about'
  | 'experience'
  | 'skills'
  | 'projects'
  | 'achievements'
  | 'contact';

export const NAV_SECTIONS: { id: NavKey }[] = [
  { id: 'home' },
  { id: 'about' },
  { id: 'experience' },
  { id: 'skills' },
  { id: 'projects' },
  { id: 'achievements' },
  { id: 'contact' },
];

interface NavbarProps {
  activeSection: string;
  theme: Theme;
  onToggleTheme: () => void;
}

export function Navbar({ activeSection, theme, onToggleTheme }: NavbarProps) {
  const { locale, setLocale, t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavigate = (id: string) => {
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex flex-col items-center px-4 sm:top-5">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
        className={`pointer-events-auto flex h-12 items-center gap-1 rounded-full border px-2 backdrop-blur-md transition-all duration-300 ${
          scrolled
            ? 'border-black/[0.1] bg-white/80 shadow-[0_8px_30px_rgba(0,0,0,0.06)] dark:border-white/[0.1] dark:bg-[#0A0A0C]/75 dark:shadow-[0_12px_40px_rgba(0,0,0,0.55)]'
            : 'border-black/[0.07] bg-white/60 dark:border-white/[0.08] dark:bg-white/[0.03]'
        }`}
      >
        {/* Desktop Floating Links */}
        <nav
          aria-label={t.nav.primaryNavAria}
          className="hidden lg:flex items-center gap-0.5 pl-1"
        >
          {NAV_SECTIONS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-zinc-950 dark:text-[#FAFAFA]'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-[#8E8E93] dark:hover:text-[#FAFAFA]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{
                      type: prefersReducedMotion ? 'tween' : 'spring',
                      duration: prefersReducedMotion ? 0 : 0.38,
                      bounce: 0.16,
                    }}
                    className="absolute inset-0 rounded-full bg-black/[0.055] dark:bg-white/[0.08]"
                  />
                )}
                <span className="relative z-10">{t.nav[item.id]}</span>
              </a>
            );
          })}
        </nav>

        <span
          aria-hidden="true"
          className="mx-1.5 hidden h-4 w-px bg-black/[0.08] lg:block dark:bg-white/[0.08]"
        />

        {/* Compact Controls */}
        <div className="flex items-center gap-1 shrink-0">
          <LanguageSelector />
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? t.nav.closeMenuAria : t.nav.openMenuAria}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-zinc-700 transition-colors hover:bg-black/[0.05] hover:text-zinc-950 lg:hidden dark:text-[#8E8E93] dark:hover:bg-white/[0.08] dark:hover:text-[#FAFAFA]"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </motion.div>

      {/* Mobile / Tablet Floating Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto mt-2.5 w-full max-w-xs rounded-2xl border border-black/[0.08] bg-white/90 p-2 shadow-xl backdrop-blur-xl lg:hidden dark:border-white/[0.08] dark:bg-[#0D0D10]/90"
          >
            <nav aria-label={t.nav.mobileNavAria} className="flex flex-col gap-0.5">
              {NAV_SECTIONS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigate(item.id);
                    }}
                    className={`flex min-h-[42px] items-center justify-between rounded-xl px-3.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-black/[0.05] text-zinc-950 dark:bg-white/[0.07] dark:text-[#FAFAFA]'
                        : 'text-zinc-600 hover:bg-black/[0.03] hover:text-zinc-950 dark:text-[#8E8E93] dark:hover:bg-white/[0.04] dark:hover:text-[#FAFAFA]'
                    }`}
                  >
                    <span>{t.nav[item.id]}</span>
                    {isActive && (
                      <span className="font-mono text-[11px] text-[#7C3AED] dark:text-[#8B5CF6]">
                        {t.nav.activeLabel}
                      </span>
                    )}
                  </a>
                );
              })}

              <div
                role="group"
                aria-label={t.nav.languageSelectorAria}
                className="mt-2 flex items-center gap-1 rounded-xl border border-black/[0.06] bg-black/[0.02] p-1 dark:border-white/[0.06] dark:bg-white/[0.02]"
              >
                {SUPPORTED_LOCALES.map((item) => {
                  const isSelected = item.code === locale;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => setLocale(item.code)}
                      aria-pressed={isSelected}
                      className={`relative flex-1 rounded-lg py-2 font-mono text-xs font-medium transition-colors ${
                        isSelected
                          ? 'text-zinc-950 dark:text-[#FAFAFA]'
                          : 'text-zinc-500 hover:text-zinc-950 dark:text-[#8E8E93] dark:hover:text-[#FAFAFA]'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="mobileLocalePill"
                          transition={{
                            type: prefersReducedMotion ? 'tween' : 'spring',
                            duration: prefersReducedMotion ? 0 : 0.3,
                            bounce: 0.15,
                          }}
                          className="absolute inset-0 rounded-lg bg-white shadow-sm dark:bg-white/[0.1]"
                        />
                      )}
                      <span className="relative z-10">{item.shortLabel}</span>
                    </button>
                  );
                })}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
