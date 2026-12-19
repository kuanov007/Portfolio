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
    <footer className="py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="flex flex-col gap-10 border-b border-black/[0.06] pb-12 lg:flex-row lg:items-start lg:justify-between dark:border-white/[0.06]">
          <div className="max-w-sm">
            <a
              href="#home"
              className="text-sm font-bold tracking-tight text-zinc-950 dark:text-[#FAFAFA]"
            >
              {DEVELOPER_PROFILE.brandMark}
            </a>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-[#8E8E93]">
              {t.footer.tagline}
            </p>
            <button
              type="button"
              onClick={onDownloadCv}
              disabled={isCheckingCv}
              className="group mt-5 inline-flex min-h-[38px] items-center gap-2 rounded-full border border-black/[0.09] px-4 py-2 text-xs font-medium text-zinc-800 transition-colors hover:bg-black/[0.04] disabled:opacity-60 dark:border-white/[0.09] dark:text-[#FAFAFA] dark:hover:bg-white/[0.05] whitespace-nowrap"
            >
              <Download
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
              <span>{isCheckingCv ? t.hero.checkingCv : t.hero.downloadCv}</span>
            </button>
          </div>

          <nav aria-label={t.footer.navAria} className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
            {NAV_SECTIONS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-950 dark:text-[#8E8E93] dark:hover:text-[#FAFAFA] whitespace-nowrap"
              >
                {t.nav[item.id]}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target={social.external ? '_blank' : undefined}
                rel={social.external ? 'noopener noreferrer' : undefined}
                aria-label={`${social.label}: ${social.handle}`}
                title={`${social.label} — ${social.handle}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-zinc-500 transition-all duration-150 hover:-translate-y-0.5 hover:bg-black/[0.04] hover:text-zinc-950 dark:text-[#8E8E93] dark:hover:bg-white/[0.06] dark:hover:text-[#FAFAFA]"
              >
                <SocialBrandIcon id={social.id} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between dark:text-[#6E6E73]">
          <p className="tabular-nums">
            &copy; {currentYear} {DEVELOPER_PROFILE.name}. {t.footer.rightsReserved}
          </p>
          <p>{t.footer.location}</p>
        </div>
      </div>
    </footer>
  );
}
