import { motion, useReducedMotion } from 'motion/react';
import { useTranslation } from '../i18n/useTranslation';

export function Achievements() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="achievements"
      aria-label={t.nav.achievements}
      className="mb-24 scroll-mt-24 lg:mb-32"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-6 bg-[#FAFAFA]/80 px-6 py-4 backdrop-blur md:-mx-12 md:px-12 lg:sr-only dark:bg-[#09090B]/80">
        <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-950 dark:text-[#FAFAFA]">
          {t.nav.achievements}
        </h2>
      </div>

      <p className="mb-4 hidden font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-500 lg:block dark:text-[#6E6E73]">
        {t.achievements.heading}
      </p>

      <div className="divide-y divide-black/[0.06] border-t border-black/[0.06] dark:divide-white/[0.06] dark:border-white/[0.06]">
        {t.achievements.items.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.34,
              delay: prefersReducedMotion ? 0 : idx * 0.05,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="grid grid-cols-1 gap-1.5 py-5 sm:grid-cols-8 sm:gap-6"
          >
            <div className="flex items-baseline justify-between gap-2 sm:col-span-2 sm:flex-col sm:justify-start">
              <span className="font-mono text-[11px] tabular-nums text-zinc-500 dark:text-[#6E6E73]">
                {item.date}
              </span>
              <span className="font-mono text-[11px] font-medium text-[#7C3AED] dark:text-[#8B5CF6]">
                {item.award}
              </span>
            </div>
            <div className="sm:col-span-6">
              <h3 className="text-sm font-semibold tracking-tight text-zinc-950 dark:text-[#FAFAFA]">
                {item.event}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-[#8E8E93]">
                {item.context}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
