import { Award, Trophy } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useTranslation } from '../i18n/useTranslation';

export function Achievements() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="achievements"
      className="border-b border-black/[0.08] bg-[#F4F4F5]/60 py-20 sm:py-24 dark:border-white/[0.08] dark:bg-[#111114]/60"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#7C3AED] dark:text-[#8B5CF6]">
            {t.achievements.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-[#FAFAFA]">
            {t.achievements.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-[#A1A1AA]">
            {t.achievements.subheading}
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {t.achievements.items.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.36,
                delay: prefersReducedMotion ? 0 : idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative overflow-hidden rounded-xl border border-black/[0.08] bg-white p-7 transition-all duration-150 hover:-translate-y-0.5 hover:border-black/15 dark:border-white/[0.08] dark:bg-[#18181B] dark:hover:border-[#8B5CF6]/35"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#8B5CF6]/[0.06] blur-2xl transition-opacity duration-200 group-hover:opacity-100"
              />

              <div className="relative flex items-start justify-between gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-black/[0.08] bg-zinc-50 text-[#7C3AED] dark:border-white/[0.08] dark:bg-[#111114] dark:text-[#8B5CF6] shrink-0">
                  {idx === 0 ? (
                    <Trophy className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <Award className="h-5 w-5" aria-hidden="true" />
                  )}
                </div>
                <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-[#A1A1AA]">
                  {item.date}
                </span>
              </div>

              <div className="relative mt-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#7C3AED] dark:text-[#8B5CF6]">
                  {item.award}
                </p>
                <h3 className="mt-1.5 text-xl font-bold tracking-tight text-zinc-950 dark:text-[#FAFAFA]">
                  {item.event}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-[#A1A1AA]">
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
