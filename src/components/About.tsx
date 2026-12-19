import { motion, useReducedMotion } from 'motion/react';
import { useTranslation } from '../i18n/useTranslation';

export function About() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="border-b border-black/[0.06] py-24 sm:py-32 dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Bio */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16, filter: 'blur(4px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs tracking-[0.12em] text-zinc-500 dark:text-[#8E8E93]">
              {t.about.eyebrow}
            </p>
            <h2 className="mt-3.5 text-3xl font-bold tracking-[-0.025em] text-zinc-950 sm:text-4xl dark:text-[#FAFAFA]">
              {t.about.heading}
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-[1.75] text-zinc-600 sm:text-[17px] dark:text-[#8E8E93]">
              {t.about.description}
            </p>
          </motion.div>

          {/* Unboxed Hairline Education Summary */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.45,
              delay: prefersReducedMotion ? 0 : 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="border-t border-black/[0.06] pt-6 dark:border-white/[0.06] lg:col-span-5 lg:mt-8"
          >
            <p className="font-mono text-xs tabular-nums text-[#7C3AED] dark:text-[#8B5CF6]">
              {t.about.education.period}
            </p>
            <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-zinc-950 dark:text-[#FAFAFA]">
              {t.about.education.university}
            </h3>
            <p className="mt-1 text-sm text-zinc-600 dark:text-[#8E8E93]">
              {t.about.education.degree}
            </p>
            <p className="mt-3 flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-[#6E6E73]">
              <span>{t.about.education.location}</span>
              <span aria-hidden="true">·</span>
              <span>{t.about.education.graduated}</span>
            </p>
          </motion.div>
        </div>

        {/* Three Hairline-Separated Pillars (Zero Box Clutter) */}
        <div className="mt-20 grid grid-cols-1 gap-10 border-t border-black/[0.06] pt-12 md:grid-cols-3 md:gap-10 dark:border-white/[0.06]">
          {t.about.pillars.map((pillar, index) => (
            <motion.article
              key={pillar.number}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.4,
                delay: prefersReducedMotion ? 0 : index * 0.07,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <span className="font-mono text-xs tabular-nums text-zinc-400 dark:text-[#6E6E73]">
                {pillar.number}
              </span>
              <h3 className="mt-3 text-base font-semibold tracking-tight text-zinc-950 dark:text-[#FAFAFA]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-[#8E8E93]">
                {pillar.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
