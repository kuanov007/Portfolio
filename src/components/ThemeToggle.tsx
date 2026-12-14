import { Moon, Sun } from 'lucide-react';
import type { Theme } from '../hooks/useTheme';
import { useTranslation } from '../i18n/useTranslation';

interface ThemeToggleProps {
  theme: Theme;
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const { t } = useTranslation();
  const isDark = theme === 'dark';
  const label = isDark ? t.nav.switchToLight : t.nav.switchToDark;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      title={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-black/10 bg-white text-zinc-700 transition-colors duration-150 hover:bg-zinc-100 hover:text-zinc-950 dark:border-white/10 dark:bg-[#18181B] dark:text-zinc-300 dark:hover:bg-white/[0.06] dark:hover:text-[#FAFAFA] shrink-0"
    >
      {isDark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
    </button>
  );
}
