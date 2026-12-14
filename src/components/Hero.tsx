import { ArrowDownRight, Download, ExternalLink } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { SOCIAL_LINKS } from '../data/profile';
import { useTranslation } from '../i18n/useTranslation';
import { SocialBrandIcon } from './Icons';
import { Terminal } from './Terminal';

interface HeroProps {
  onDownloadCv: () => void;
  onPreviewCv: () => void;
  isCheckingCv: boolean;
}

export function Hero({ onDownloadCv, onPreviewCv, isCheckingCv }: HeroProps) {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  const handleScrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-black/[0.08] py-16 sm:py-24 lg:py-28 dark:border-white/[0.08]"
    >
      {/* Abstract geometric ambient gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[#8B5CF6]/[0.08] blur-[120px] dark:bg-[#8B5CF6]/[0.12]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-12 h-64 w-64 rounded-full bg-[#8B5CF6]/[0.05] blur-[90px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Typographic Hierarchy */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              {/* Clean Status Label */}
              <div className="mb-6 flex items-center gap-3 font-mono text-xs tracking-[0.14em] text-zinc-600 dark:text-[#A1A1AA]">
                <span className="h-px w-6 bg-[#7C3AED] dark:bg-[#8B5CF6]" aria-hidden="true" />
                <span>{t.hero.kicker}</span>
              </div>

              <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08] dark:text-[#FAFAFA]">
                {t.hero.headlinePrefix ? `${t.hero.headlinePrefix} ` : ''}
                <span className="bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#A78BFA] bg-clip-text text-transparent dark:from-[#8B5CF6] dark:via-[#A78BFA] dark:to-[#DDD6FE]">
                  {t.hero.headlineHighlight}
                </span>
                <br />
                {t.hero.headlineSuffix}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-[17px] dark:text-[#A1A1AA]">
                {t.hero.subtitle}
              </p>

              {/* CTAs */}
              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={handleScrollToProjects}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#7C3AED] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#6D28D9] dark:bg-[#8B5CF6] dark:hover:bg-[#7C3AED] whitespace-nowrap shrink-0"
                >
                  <span>{t.hero.exploreWork}</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onDownloadCv}
                  disabled={isCheckingCv}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-black/10 bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 transition-colors duration-150 hover:bg-zinc-100 disabled:opacity-60 dark:border-white/10 dark:bg-[#18181B] dark:text-[#FAFAFA] dark:hover:bg-white/[0.06] whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4 text-zinc-500 dark:text-[#A1A1AA]" aria-hidden="true" />
                  <span>{isCheckingCv ? t.hero.checkingCv : t.hero.downloadCv}</span>
                </button>

                <button
                  type="button"
                  onClick={onPreviewCv}
                  disabled={isCheckingCv}
                  aria-label={t.hero.previewPdfAria}
                  className="inline-flex min-h-[44px] items-center gap-1.5 px-2.5 py-2 text-xs font-medium text-zinc-600 transition-colors hover:text-zinc-950 disabled:opacity-60 dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA] whitespace-nowrap shrink-0"
                >
                  <span>{t.hero.previewPdf}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Social Links & Architectural Stack Bar */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.08] pt-6 dark:border-white/[0.08]">
              <div className="flex items-center gap-2">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target={social.external ? '_blank' : undefined}
                    rel={social.external ? 'noopener noreferrer' : undefined}
                    aria-label={`${social.label}: ${social.handle}`}
                    title={`${social.label} — ${social.handle}`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-black/[0.08] bg-white text-zinc-600 transition-colors duration-150 hover:border-black/20 hover:text-zinc-950 dark:border-white/[0.08] dark:bg-[#18181B] dark:text-[#A1A1AA] dark:hover:border-white/20 dark:hover:text-[#FAFAFA]"
                  >
                    <SocialBrandIcon id={social.id} className="h-4 w-4" />
                  </a>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-500 dark:text-[#A1A1AA]">
                <span>Java</span>
                <span aria-hidden="true">·</span>
                <span>Spring Boot</span>
                <span aria-hidden="true">·</span>
                <span>PostgreSQL</span>
                <span aria-hidden="true">·</span>
                <span>REST APIs</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Animated Terminal */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.5,
              delay: prefersReducedMotion ? 0 : 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="flex flex-col lg:col-span-5"
          >
            <Terminal />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
