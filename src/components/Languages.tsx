import { motion, useReducedMotion } from 'motion/react';
import { useTranslation } from '../i18n/useTranslation';

export function Languages() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.42,
        delay: prefersReducedMotion ? 0 : 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="lg:col-span-5"
    >
      <div>
        <p className="font-mono text-xs tracking-[0.12em] text-zinc-500 dark:text-[#8E8E93]">
          {t.credentials.languagesEyebrow}
        </p>
        <h2 className="mt-3.5 text-3xl font-bold tracking-[-0.025em] text-zinc-950 dark:text-[#FAFAFA]">
          {t.credentials.languagesHeading}
        </h2>
      </div>

      <div className="mt-8 divide-y divide-black/[0.06] border-t border-black/[0.06] dark:divide-white/[0.06] dark:border-white/[0.06]">
        {t.credentials.languages.map((item) => (
          <div
            key={item.language}
            className="flex items-baseline justify-between gap-4 py-5"
          >
            <div>
              <div className="text-sm font-semibold text-zinc-950 dark:text-[#FAFAFA]">
                {item.language}
              </div>
              <div className="mt-0.5 text-xs text-zinc-500 dark:text-[#8E8E93]">{item.note}</div>
            </div>
            <span className="font-mono text-xs font-medium text-[#7C3AED] dark:text-[#8B5CF6] shrink-0">
              {item.level}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
