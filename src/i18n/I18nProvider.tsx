import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { translations, type Locale, type TranslationSchema } from './translations';

const LOCALE_STORAGE_KEY = 'azamat-portfolio-locale';

export interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: TranslationSchema;
}

export const I18nContext = createContext<I18nContextValue | null>(null);

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'uz';
  const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
  if (stored === 'uz' || stored === 'ru' || stored === 'en') {
    return stored;
  }
  return 'uz';
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale);

  const setLocale = useCallback((nextLocale: Locale) => {
    setLocaleState(nextLocale);
  }, []);

  useEffect(() => {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    document.documentElement.lang = locale;
    document.title = translations[locale].meta.pageTitle;
  }, [locale]);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      setLocale,
      t: translations[locale],
    }),
    [locale, setLocale]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
