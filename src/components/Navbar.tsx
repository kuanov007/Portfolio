import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { DEVELOPER_PROFILE } from '../data/profile';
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
    const onScroll = () => setScrolled(window.scrollY > 16);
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
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-black/[0.08] bg-[#FAFAFA]/85 backdrop-blur-md dark:border-white/[0.08] dark:bg-[#09090B]/85'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavigate('home');
          }}
          className="text-base font-bold tracking-tight text-zinc-950 transition-opacity hover:opacity-80 dark:text-[#FAFAFA] whitespace-nowrap shrink-0"
        >
          {DEVELOPER_PROFILE.brandMark}
        </a>

        {/* Zone 2: Navigation Links */}
        <nav aria-label={t.nav.primaryNavAria} className="hidden lg:flex items-center gap-5">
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
                className={`relative py-1.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-zinc-950 dark:text-[#FAFAFA]'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA]'
                }`}
              >
                {t.nav[item.id]}
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.2,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#7C3AED] dark:bg-[#8B5CF6]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Selector + Theme Toggle + Let's Talk Action */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <LanguageSelector />
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavigate('contact');
            }}
            className="hidden sm:inline-flex h-10 items-center justify-center rounded-lg bg-[#7C3AED] px-4 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#6D28D9] dark:bg-[#8B5CF6] dark:hover:bg-[#7C3AED] whitespace-nowrap shrink-0"
          >
            {t.nav.letsTalk}
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? t.nav.closeMenuAria : t.nav.openMenuAria}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-black/10 bg-white text-zinc-700 transition-colors hover:bg-zinc-100 lg:hidden dark:border-white/10 dark:bg-[#18181B] dark:text-zinc-300 dark:hover:bg-white/[0.06]"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="border-b border-black/[0.08] bg-[#FAFAFA] px-4 py-4 lg:hidden dark:border-white/[0.08] dark:bg-[#111114]"
          >
            <nav aria-label={t.nav.mobileNavAria} className="flex flex-col gap-1">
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
                    className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-black/[0.04] text-zinc-950 dark:bg-white/[0.06] dark:text-[#FAFAFA]'
                        : 'text-zinc-600 hover:bg-black/[0.03] hover:text-zinc-950 dark:text-[#A1A1AA] dark:hover:bg-white/[0.04] dark:hover:text-[#FAFAFA]'
                    }`}
                  >
                    <span>{t.nav[item.id]}</span>
                    {isActive && (
                      <span className="font-mono text-xs text-[#7C3AED] dark:text-[#8B5CF6]">
                        {t.nav.activeLabel}
                      </span>
                    )}
                  </a>
                );
              })}

              {/* Compact Mobile Language Switcher */}
              <div
                role="group"
                aria-label={t.nav.languageSelectorAria}
                className="mt-2 flex items-center gap-1.5 rounded-lg border border-black/[0.08] bg-white p-1 dark:border-white/[0.08] dark:bg-[#18181B]"
              >
                {SUPPORTED_LOCALES.map((item) => {
                  const isSelected = item.code === locale;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => setLocale(item.code)}
                      aria-pressed={isSelected}
                      className={`flex-1 rounded-md py-2 font-mono text-xs font-medium transition-colors ${
                        isSelected
                          ? 'bg-[#7C3AED] text-white dark:bg-[#8B5CF6]'
                          : 'text-zinc-600 hover:text-zinc-950 dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA]'
                      }`}
                    >
                      {item.shortLabel}
                    </button>
                  );
                })}
              </div>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate('contact');
                }}
                className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#7C3AED] px-4 text-sm font-medium text-white transition-colors hover:bg-[#6D28D9] dark:bg-[#8B5CF6] dark:hover:bg-[#7C3AED]"
              >
                {t.nav.letsTalk}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
