import { motion, useReducedMotion } from 'motion/react';
import { useTranslation } from '../i18n/useTranslation';

export function Education() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.38, ease: [0.16, 1, 0.3, 1] }}
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-500 dark:text-[#6E6E73]">
        {t.credentials.educationHeading}
      </p>

      <div className="mt-4 divide-y divide-black/[0.06] border-t border-black/[0.06] dark:divide-white/[0.06] dark:border-white/[0.06]">
        <article className="py-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-sm font-semibold tracking-tight text-zinc-950 dark:text-[#FAFAFA]">
              {t.credentials.universityFull}
            </h3>
            <span className="font-mono text-[11px] tabular-nums text-zinc-400 dark:text-[#6E6E73]">
              {t.credentials.graduated}
            </span>
          </div>
          <p className="mt-1 text-xs text-zinc-600 dark:text-[#8E8E93]">
            {t.credentials.degree}
          </p>
        </article>

        {t.credentials.certifications.map((cert) => (
          <article key={cert.id} className="py-3.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-sm font-medium text-zinc-950 dark:text-[#FAFAFA]">
                {cert.title}
              </h3>
              <span className="font-mono text-[11px] tabular-nums text-zinc-400 dark:text-[#6E6E73]">
                {cert.year}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-zinc-600 dark:text-[#8E8E93]">{cert.issuer}</p>
          </article>
        ))}
      </div>
    </motion.div>
  );
}
