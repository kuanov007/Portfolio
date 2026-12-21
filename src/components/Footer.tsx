import { DEVELOPER_PROFILE } from '../data/profile';
import { useTranslation } from '../i18n/useTranslation';

export function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-black/[0.06] pt-8 text-xs leading-relaxed text-zinc-500 dark:border-white/[0.06] dark:text-[#6E6E73]">
      <p>{t.footer.tagline}</p>
      <p className="mt-2 tabular-nums">
        &copy; {currentYear} {DEVELOPER_PROFILE.name}. {t.footer.rightsReserved} ·{' '}
        {t.footer.location}
      </p>
    </footer>
  );
}
