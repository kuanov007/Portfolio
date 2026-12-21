import { motion, useReducedMotion } from 'motion/react';
import { useTranslation } from '../i18n/useTranslation';

export function About() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-label={t.nav.about}
      className="mb-24 scroll-mt-24 lg:mb-32"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-6 bg-[#FAFAFA]/80 px-6 py-4 backdrop-blur md:-mx-12 md:px-12 lg:sr-only dark:bg-[#09090B]/80">
        <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-950 dark:text-[#FAFAFA]">
          {t.nav.about}
        </h2>
      </div>

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="text-base font-medium tracking-tight text-zinc-900 dark:text-[#FAFAFA]">
          {t.about.heading}
        </p>
        <p className="mt-4 text-[15px] leading-[1.75] text-zinc-600 dark:text-[#8E8E93]">
          {t.about.description}
        </p>

        {/* Subtle unboxed core focus list */}
        <div className="mt-8 space-y-4 border-t border-black/[0.06] pt-6 dark:border-white/[0.06]">
          {t.about.pillars.map((pillar) => (
            <div key={pillar.number} className="grid grid-cols-1 gap-1 sm:grid-cols-12 sm:gap-4">
              <span className="font-mono text-xs tabular-nums text-zinc-400 sm:col-span-2 sm:pt-0.5 dark:text-[#6E6E73]">
                {pillar.number}
              </span>
              <div className="sm:col-span-10">
                <h3 className="text-sm font-medium text-zinc-950 dark:text-[#FAFAFA]">
                  {pillar.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-[#8E8E93]">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Quiet education footnote */}
        <div className="mt-8 flex flex-wrap items-baseline justify-between gap-2 border-t border-black/[0.06] pt-6 text-xs dark:border-white/[0.06]">
          <div>
            <p className="font-medium text-zinc-900 dark:text-[#FAFAFA]">
              {t.about.education.university}
            </p>
            <p className="mt-0.5 text-zinc-500 dark:text-[#8E8E93]">
              {t.about.education.degree} · {t.about.education.location}
            </p>
          </div>
          <span className="font-mono tabular-nums text-[#7C3AED] dark:text-[#8B5CF6]">
            {t.about.education.period}
          </span>
        </div>
      </motion.div>
    </section>
  );
}
