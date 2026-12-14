import { Globe2 } from 'lucide-react';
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
        duration: prefersReducedMotion ? 0 : 0.38,
        delay: prefersReducedMotion ? 0 : 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="space-y-6 lg:col-span-5"
    >
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#7C3AED] dark:text-[#8B5CF6]">
          {t.credentials.languagesEyebrow}
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 dark:text-[#FAFAFA]">
          {t.credentials.languagesHeading}
        </h2>
      </div>

      <div className="divide-y divide-black/[0.06] rounded-xl border border-black/[0.08] bg-white dark:divide-white/[0.06] dark:border-white/[0.08] dark:bg-[#18181B]">
        {t.credentials.languages.map((item) => (
          <div
            key={item.language}
            className="flex items-center justify-between gap-4 px-5 py-4"
          >
            <div className="flex items-center gap-3">
              <Globe2
                className="h-4 w-4 text-zinc-400 dark:text-zinc-500 shrink-0"
                aria-hidden="true"
              />
              <div>
                <div className="text-sm font-semibold text-zinc-950 dark:text-[#FAFAFA]">
                  {item.language}
                </div>
                <div className="text-xs text-zinc-500 dark:text-[#A1A1AA]">{item.note}</div>
              </div>
            </div>
            <span className="font-mono text-xs font-semibold text-[#7C3AED] dark:text-[#8B5CF6]">
              {item.level}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
