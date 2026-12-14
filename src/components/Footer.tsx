import { Download } from 'lucide-react';
import { DEVELOPER_PROFILE, SOCIAL_LINKS } from '../data/profile';
import { useTranslation } from '../i18n/useTranslation';
import { SocialBrandIcon } from './Icons';
import { NAV_SECTIONS } from './Navbar';

interface FooterProps {
  onDownloadCv: () => void;
  isCheckingCv: boolean;
}

export function Footer({ onDownloadCv, isCheckingCv }: FooterProps) {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 border-b border-black/[0.08] pb-10 lg:flex-row lg:items-start lg:justify-between dark:border-white/[0.08]">
          <div className="max-w-sm">
            <a
              href="#home"
              className="text-base font-bold tracking-tight text-zinc-950 dark:text-[#FAFAFA]"
            >
              {DEVELOPER_PROFILE.brandMark}
            </a>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-[#A1A1AA]">
              {t.footer.tagline}
            </p>
            <button
              type="button"
              onClick={onDownloadCv}
              disabled={isCheckingCv}
              className="mt-5 inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-black/10 bg-white px-4 py-2 text-xs font-medium text-zinc-900 transition-colors hover:bg-zinc-100 disabled:opacity-60 dark:border-white/10 dark:bg-[#18181B] dark:text-[#FAFAFA] dark:hover:bg-white/[0.06] whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isCheckingCv ? t.hero.checkingCv : t.hero.downloadCv}</span>
            </button>
          </div>

          <nav aria-label={t.footer.navAria} className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {NAV_SECTIONS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-sm text-zinc-600 transition-colors hover:text-zinc-950 dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA] whitespace-nowrap"
              >
                {t.nav[item.id]}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target={social.external ? '_blank' : undefined}
                rel={social.external ? 'noopener noreferrer' : undefined}
                aria-label={`${social.label}: ${social.handle}`}
                title={`${social.label} — ${social.handle}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-black/[0.08] bg-white text-zinc-600 transition-colors hover:border-black/20 hover:text-zinc-950 dark:border-white/[0.08] dark:bg-[#18181B] dark:text-[#A1A1AA] dark:hover:border-white/20 dark:hover:text-[#FAFAFA]"
              >
                <SocialBrandIcon id={social.id} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between dark:text-[#A1A1AA]">
          <p className="tabular-nums">
            &copy; {currentYear} {DEVELOPER_PROFILE.name}. {t.footer.rightsReserved}
          </p>
          <p>{t.footer.location}</p>
        </div>
      </div>
    </footer>
  );
}
