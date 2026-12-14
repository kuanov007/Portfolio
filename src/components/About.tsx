import { GraduationCap } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useTranslation } from '../i18n/useTranslation';

export function About() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="border-b border-black/[0.08] py-20 sm:py-24 dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Section Heading & Bio */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#7C3AED] dark:text-[#8B5CF6]">
              {t.about.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-[#FAFAFA]">
              {t.about.heading}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-[17px] dark:text-[#A1A1AA]">
              {t.about.description}
            </p>
          </motion.div>

          {/* Compact Education Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.4,
              delay: prefersReducedMotion ? 0 : 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="rounded-xl border border-black/[0.08] bg-white p-6 dark:border-white/[0.08] dark:bg-[#18181B] lg:col-span-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-black/[0.08] bg-zinc-50 text-[#7C3AED] dark:border-white/[0.08] dark:bg-[#111114] dark:text-[#8B5CF6] shrink-0">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </div>
              <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-[#A1A1AA]">
                {t.about.education.period}
              </span>
            </div>

            <h3 className="mt-4 text-base font-semibold text-zinc-950 dark:text-[#FAFAFA]">
              {t.about.education.university}
            </h3>
            <p className="mt-1 text-sm text-zinc-600 dark:text-[#A1A1AA]">
              {t.about.education.degree}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-black/[0.06] pt-4 text-xs text-zinc-500 dark:border-white/[0.06] dark:text-[#A1A1AA]">
              <span>{t.about.education.location}</span>
              <span aria-hidden="true">·</span>
              <span>{t.about.education.graduated}</span>
            </div>
          </motion.div>
        </div>

        {/* Three Feature Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.about.pillars.map((pillar, index) => (
            <motion.article
              key={pillar.number}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.35,
                delay: prefersReducedMotion ? 0 : index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="rounded-xl border border-black/[0.08] bg-white p-6 transition-transform duration-150 hover:-translate-y-0.5 dark:border-white/[0.08] dark:bg-[#18181B]"
            >
              <span className="font-mono text-xs tabular-nums text-[#7C3AED] dark:text-[#8B5CF6]">
                {pillar.number}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-zinc-950 dark:text-[#FAFAFA]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-[#A1A1AA]">
                {pillar.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
