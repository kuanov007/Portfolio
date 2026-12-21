import { ArrowUpRight, Download } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { DEVELOPER_PROFILE, SOCIAL_LINKS } from '../data/profile';
import type { Theme } from '../hooks/useTheme';
import { useTranslation } from '../i18n/useTranslation';
import { SocialBrandIcon } from './Icons';
import { LanguageSelector } from './LanguageSelector';
import { ThemeToggle } from './ThemeToggle';

export type SidebarSectionId =
  | 'about'
  | 'experience'
  | 'projects'
  | 'certifications'
  | 'skills'
  | 'contact';

export const SIDEBAR_NAV_SECTIONS: { id: SidebarSectionId }[] = [
  { id: 'about' },
  { id: 'experience' },
  { id: 'projects' },
  { id: 'certifications' },
  { id: 'skills' },
  { id: 'contact' },
];

interface SidebarProps {
  activeSection: string;
  theme: Theme;
  onToggleTheme: () => void;
  onDownloadCv: () => void;
  onPreviewCv: () => void;
  isCheckingCv: boolean;
}

export function Sidebar({
  activeSection,
  theme,
  onToggleTheme,
  onDownloadCv,
  onPreviewCv,
  isCheckingCv,
}: SidebarProps) {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
      <div>
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease }}
        >
          <h1 className="text-4xl font-bold tracking-[-0.03em] text-zinc-950 sm:text-5xl dark:text-[#FAFAFA]">
            <a href="#top" className="transition-colors hover:text-[#7C3AED] dark:hover:text-[#A78BFA]">
              {DEVELOPER_PROFILE.name}
            </a>
          </h1>
          <h2 className="mt-3 text-lg font-medium tracking-tight text-zinc-800 sm:text-xl dark:text-zinc-200">
            Backend Software Engineer
          </h2>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-600 dark:text-[#8E8E93]">
            {t.hero.subtitle}
          </p>

          {/* Compact CV controls */}
          <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium">
            <button
              type="button"
              onClick={onDownloadCv}
              disabled={isCheckingCv}
              className="group inline-flex items-center gap-1.5 text-zinc-800 transition-colors hover:text-[#7C3AED] disabled:opacity-60 dark:text-zinc-200 dark:hover:text-[#A78BFA]"
            >
              <Download
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
              <span>{isCheckingCv ? t.hero.checkingCv : t.hero.downloadCv}</span>
            </button>
            <button
              type="button"
              onClick={onPreviewCv}
              aria-label={t.hero.previewPdfAria}
              className="group inline-flex items-center gap-1 text-zinc-500 transition-colors hover:text-zinc-950 dark:text-[#8E8E93] dark:hover:text-[#FAFAFA]"
            >
              <span>{t.hero.previewPdf}</span>
              <ArrowUpRight
                className="h-3 w-3 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </motion.div>

        {/* Vertical Navigation with Signature Expanding Line Indicator */}
        <nav
          aria-label={t.nav.primaryNavAria}
          className="hidden lg:block"
        >
          <ul className="mt-14 w-max space-y-1">
            {SIDEBAR_NAV_SECTIONS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className="group flex items-center py-2.5 outline-none"
                  >
                    <span
                      aria-hidden="true"
                      className={`mr-4 h-px transition-all duration-200 ${
                        isActive
                          ? 'w-16 bg-[#7C3AED] dark:bg-[#8B5CF6]'
                          : 'w-8 bg-zinc-400 group-hover:w-16 group-hover:bg-zinc-950 group-focus-visible:w-16 group-focus-visible:bg-zinc-950 dark:bg-zinc-600 dark:group-hover:bg-[#FAFAFA] dark:group-focus-visible:bg-[#FAFAFA]'
                      }`}
                    />
                    <span
                      className={`text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-200 ${
                        isActive
                          ? 'text-zinc-950 dark:text-[#FAFAFA]'
                          : 'text-zinc-500 group-hover:text-zinc-950 group-focus-visible:text-zinc-950 dark:text-[#8E8E93] dark:group-hover:text-[#FAFAFA] dark:group-focus-visible:text-[#FAFAFA]'
                      }`}
                    >
                      {t.nav[item.id]}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Bottom: Social Icons + Minimal Language Switcher & Theme Toggle */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 lg:mt-0">
        <ul className="flex items-center gap-2.5" aria-label="Social links">
          {SOCIAL_LINKS.map((social) => (
            <li key={social.id}>
              <a
                href={social.href}
                target={social.external ? '_blank' : undefined}
                rel={social.external ? 'noopener noreferrer' : undefined}
                aria-label={`${social.label}: ${social.handle}`}
                title={`${social.label} — ${social.handle}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-zinc-500 transition-colors duration-150 hover:text-zinc-950 dark:text-[#8E8E93] dark:hover:text-[#FAFAFA]"
              >
                <SocialBrandIcon id={social.id} className="h-[18px] w-[18px]" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <LanguageSelector dropUp />
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>
    </header>
  );
}
