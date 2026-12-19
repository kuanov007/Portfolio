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

  const reveal = (delay: number) => ({
    initial: prefersReducedMotion
      ? false
      : { opacity: 0, y: 16, filter: 'blur(8px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
    transition: {
      duration: prefersReducedMotion ? 0 : 0.6,
      delay: prefersReducedMotion ? 0 : delay,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  });

  const prefixWords = t.hero.headlinePrefix
    ? t.hero.headlinePrefix.split(' ').filter(Boolean)
    : [];

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-black/[0.06] pb-20 pt-28 sm:pb-28 sm:pt-36 lg:pb-32 lg:pt-40 dark:border-white/[0.06]"
    >
      {/* Subtle Ambient Background: Dot Mesh + Slow-Moving Radial Auras */}
      <div
        aria-hidden="true"
        className="hero-dot-mesh pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-44 left-1/2 h-[480px] w-[820px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.14),transparent_65%)] blur-[72px] dark:bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.18),transparent_68%)] ${
          prefersReducedMotion ? '-translate-x-1/2' : 'animate-aura-primary'
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute right-[8%] top-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.08),transparent_70%)] blur-[64px] dark:bg-[radial-gradient(circle,rgba(167,139,250,0.09),transparent_70%)] ${
          prefersReducedMotion ? '' : 'animate-aura-secondary'
        }`}
      />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Minimalist Editorial Hierarchy */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              {/* Quiet Kicker */}
              <motion.div
                {...reveal(0.02)}
                className="mb-7 flex items-center gap-3 font-mono text-xs tracking-[0.1em] text-zinc-500 dark:text-[#8E8E93]"
              >
                <span
                  className="h-px w-6 bg-[#7C3AED]/80 dark:bg-[#8B5CF6]/80"
                  aria-hidden="true"
                />
                <span>{t.hero.kicker}</span>
              </motion.div>

              {/* Staggered Word/Line Blur-to-Sharp Headline */}
              <h1 className="max-w-2xl text-4xl font-bold tracking-[-0.03em] text-zinc-950 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06] dark:text-[#FAFAFA]">
                <span className="inline-flex flex-wrap gap-x-[0.26em]">
                  {prefixWords.map((word, idx) => (
                    <motion.span
                      key={`${word}-${idx}`}
                      {...reveal(0.08 + idx * 0.05)}
                      className="inline-block"
                    >
                      {word}
                    </motion.span>
                  ))}
                  <motion.span
                    {...reveal(0.08 + prefixWords.length * 0.05)}
                    className="inline-block bg-gradient-to-b from-zinc-950 to-zinc-600 bg-clip-text text-transparent dark:from-[#FAFAFA] dark:via-[#FAFAFA] dark:to-[#A78BFA]"
                  >
                    {t.hero.headlineHighlight}
                  </motion.span>
                </span>
                <br />
                <motion.span
                  {...reveal(0.18 + prefixWords.length * 0.05)}
                  className="inline-block text-zinc-500 dark:text-[#8E8E93]"
                >
                  {t.hero.headlineSuffix}
                </motion.span>
              </h1>

              <motion.p
                {...reveal(0.32)}
                className="mt-7 max-w-xl text-base leading-[1.7] text-zinc-600 sm:text-[17px] dark:text-[#8E8E93]"
              >
                {t.hero.subtitle}
              </motion.p>

              {/* Monochrome Minimal CTAs */}
              <motion.div
                {...reveal(0.4)}
                className="mt-10 flex flex-wrap items-center gap-3"
              >
                <button
                  type="button"
                  onClick={handleScrollToProjects}
                  className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-zinc-950 px-6 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-zinc-800 dark:bg-[#FAFAFA] dark:text-[#09090B] dark:hover:bg-zinc-200 whitespace-nowrap shrink-0"
                >
                  <span>{t.hero.exploreWork}</span>
                  <ArrowDownRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={onDownloadCv}
                  disabled={isCheckingCv}
                  className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-black/[0.1] bg-transparent px-5 py-2.5 text-sm font-medium text-zinc-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-black/20 hover:bg-black/[0.03] disabled:opacity-60 dark:border-white/[0.1] dark:text-[#FAFAFA] dark:hover:border-white/20 dark:hover:bg-white/[0.05] whitespace-nowrap shrink-0"
                >
                  <Download
                    className="h-4 w-4 text-zinc-500 transition-transform duration-200 group-hover:translate-y-0.5 dark:text-[#8E8E93]"
                    aria-hidden="true"
                  />
                  <span>{isCheckingCv ? t.hero.checkingCv : t.hero.downloadCv}</span>
                </button>

                <button
                  type="button"
                  onClick={onPreviewCv}
                  disabled={isCheckingCv}
                  aria-label={t.hero.previewPdfAria}
                  className="group inline-flex min-h-[44px] items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-950 disabled:opacity-60 dark:text-[#8E8E93] dark:hover:text-[#FAFAFA] whitespace-nowrap shrink-0"
                >
                  <span>{t.hero.previewPdf}</span>
                  <ExternalLink
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </motion.div>
            </div>

            {/* Quiet Social Links & Core Stack Hairline */}
            <motion.div
              {...reveal(0.48)}
              className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.06] pt-6 dark:border-white/[0.06]"
            >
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

              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-500 dark:text-[#8E8E93]">
                <span>Java</span>
                <span aria-hidden="true">·</span>
                <span>Spring Boot</span>
                <span aria-hidden="true">·</span>
                <span>PostgreSQL</span>
                <span aria-hidden="true">·</span>
                <span>REST APIs</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Minimalist Terminal */}
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 20, filter: 'blur(8px)' }
            }
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.65,
              delay: prefersReducedMotion ? 0 : 0.22,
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
