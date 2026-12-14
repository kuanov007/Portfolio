import { useCallback, useEffect, useState } from 'react';
import { FileWarning, Mail, X } from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { About } from './components/About';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { EngineeringHighlights } from './components/EngineeringHighlights';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Languages } from './components/Languages';
import { NAV_SECTIONS, Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { DEVELOPER_PROFILE } from './data/profile';
import { useActiveSection } from './hooks/useActiveSection';
import { useCvDownload } from './hooks/useCvDownload';
import { useTheme } from './hooks/useTheme';
import { useTranslation } from './i18n/useTranslation';

const SECTION_IDS = NAV_SECTIONS.map((item) => item.id);

export default function App() {
  const { t } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(SECTION_IDS);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleNotify = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  const {
    isChecking: isCheckingCv,
    missingModalOpen,
    setMissingModalOpen,
    handleDownloadCv,
    handlePreviewCv,
  } = useCvDownload(handleNotify);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => {
      setToastMessage(null);
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    if (!missingModalOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMissingModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [missingModalOpen, setMissingModalOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAFAFA] text-zinc-950 transition-colors duration-200 dark:bg-[#09090B] dark:text-[#FAFAFA]">
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[#7C3AED] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          {t.meta.skipToContent}
        </a>

        <Navbar activeSection={activeSection} theme={theme} onToggleTheme={toggleTheme} />

        <main>
          <Hero
            onDownloadCv={handleDownloadCv}
            onPreviewCv={handlePreviewCv}
            isCheckingCv={isCheckingCv}
          />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <EngineeringHighlights />
          <Achievements />

          {/* Education, Certifications & Languages */}
          <section
            id="credentials"
            className="border-b border-black/[0.08] py-20 sm:py-24 dark:border-white/[0.08]"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                <Education />
                <Languages />
              </div>
            </div>
          </section>

          <Contact onNotify={handleNotify} />
        </main>

        <Footer onDownloadCv={handleDownloadCv} isCheckingCv={isCheckingCv} />

        {/* Missing CV Fallback Modal */}
        <AnimatePresence>
          {missingModalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={() => setMissingModalOpen(false)}
              role="dialog"
              aria-modal="true"
              aria-labelledby="cv-fallback-title"
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            >
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md rounded-xl border border-black/10 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-[#18181B]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-black/[0.08] bg-zinc-50 text-[#7C3AED] dark:border-white/[0.08] dark:bg-[#111114] dark:text-[#8B5CF6]">
                      <FileWarning className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3
                      id="cv-fallback-title"
                      className="text-base font-semibold text-zinc-950 dark:text-[#FAFAFA]"
                    >
                      {t.cv.missingTitle}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMissingModalOpen(false)}
                    aria-label={t.cv.closeModalAria}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-[#A1A1AA] dark:hover:bg-white/[0.06] dark:hover:text-[#FAFAFA]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-[#A1A1AA]">
                  {t.cv.missingLine1Prefix}{' '}
                  <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs text-zinc-900 dark:bg-[#111114] dark:text-[#FAFAFA]">
                    public{DEVELOPER_PROFILE.cvAssetPath}
                  </code>
                  {t.cv.missingLine1Suffix}
                </p>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-[#A1A1AA]">
                  {t.cv.missingLine2Prefix}{' '}
                  <span className="font-mono text-xs text-zinc-900 dark:text-[#FAFAFA]">
                    {DEVELOPER_PROFILE.contact.email}
                  </span>
                  .
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setMissingModalOpen(false)}
                    className="inline-flex min-h-[40px] items-center rounded-lg border border-black/10 px-4 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-white/10 dark:text-[#A1A1AA] dark:hover:bg-white/[0.06] dark:hover:text-[#FAFAFA]"
                  >
                    {t.cv.closeButton}
                  </button>
                  <a
                    href={`mailto:${DEVELOPER_PROFILE.contact.email}?subject=${encodeURIComponent(
                      t.cv.requestEmailSubject
                    )}`}
                    onClick={() => setMissingModalOpen(false)}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#7C3AED] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#6D28D9] dark:bg-[#8B5CF6] dark:hover:bg-[#7C3AED]"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.cv.requestEmailButton}</span>
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Unobtrusive Feedback Toast */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="fixed bottom-5 right-5 z-50 flex max-w-sm items-start gap-3 rounded-xl border border-black/10 bg-white px-4 py-3 text-xs leading-relaxed text-zinc-800 shadow-lg dark:border-white/10 dark:bg-[#18181B] dark:text-[#FAFAFA]"
            >
              <span className="flex-1">{toastMessage}</span>
              <button
                type="button"
                onClick={() => setToastMessage(null)}
                aria-label={t.cv.dismissToastAria}
                className="inline-flex h-5 w-5 items-center justify-center rounded text-zinc-500 transition-colors hover:text-zinc-900 dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
