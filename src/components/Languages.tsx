import { motion, useReducedMotion } from 'motion/react';
import { useTranslation } from '../i18n/useTranslation';

export function Languages() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.38,
        delay: prefersReducedMotion ? 0 : 0.05,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-500 dark:text-[#6E6E73]">
        {t.credentials.languagesHeading}
      </p>

      <div className="mt-4 divide-y divide-black/[0.06] border-t border-black/[0.06] dark:divide-white/[0.06] dark:border-white/[0.06]">
        {t.credentials.languages.map((item) => (
          <div
            key={item.language}
            className="flex items-baseline justify-between gap-4 py-3.5"
          >
            <div>
              <span className="text-sm font-medium text-zinc-950 dark:text-[#FAFAFA]">
                {item.language}
              </span>
              <span className="ml-2 text-xs text-zinc-500 dark:text-[#8E8E93]">{item.note}</span>
            </div>
            <span className="shrink-0 font-mono text-[11px] font-medium text-[#7C3AED] dark:text-[#8B5CF6]">
              {item.level}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
