import { motion, useReducedMotion } from 'motion/react';
import { useTranslation } from '../i18n/useTranslation';

export function Achievements() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="achievements"
      className="border-b border-black/[0.06] py-24 sm:py-32 dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16, filter: 'blur(4px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs tracking-[0.12em] text-zinc-500 dark:text-[#8E8E93]">
            {t.achievements.eyebrow}
          </p>
          <h2 className="mt-3.5 text-3xl font-bold tracking-[-0.025em] text-zinc-950 sm:text-4xl dark:text-[#FAFAFA]">
            {t.achievements.heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-[#8E8E93]">
            {t.achievements.subheading}
          </p>
        </motion.div>

        {/* Clean Hairline-Separated Editorial Rows */}
        <div className="mt-14 divide-y divide-black/[0.06] border-t border-black/[0.06] dark:divide-white/[0.06] dark:border-white/[0.06]">
          {t.achievements.items.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.4,
                delay: prefersReducedMotion ? 0 : idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="grid grid-cols-1 gap-4 py-8 lg:grid-cols-12 lg:items-baseline lg:gap-12"
            >
              <div className="flex items-baseline justify-between gap-4 lg:col-span-4 lg:flex-col lg:justify-start lg:gap-1.5">
                <span className="font-mono text-xs tabular-nums text-zinc-400 dark:text-[#6E6E73]">
                  {item.date}
                </span>
                <span className="font-mono text-xs font-medium text-[#7C3AED] dark:text-[#8B5CF6]">
                  {item.award}
                </span>
              </div>
              <div className="lg:col-span-8">
                <h3 className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-[#FAFAFA]">
                  {item.event}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-[#8E8E93]">
                  {item.context}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
