import { motion, useReducedMotion } from 'motion/react';
import { useTranslation } from '../i18n/useTranslation';

export function Education() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.42, ease: [0.16, 1, 0.3, 1] }}
      className="lg:col-span-7"
    >
      <div>
        <p className="font-mono text-xs tracking-[0.12em] text-zinc-500 dark:text-[#8E8E93]">
          {t.credentials.educationEyebrow}
        </p>
        <h2 className="mt-3.5 text-3xl font-bold tracking-[-0.025em] text-zinc-950 dark:text-[#FAFAFA]">
          {t.credentials.educationHeading}
        </h2>
      </div>

      <div className="mt-8 divide-y divide-black/[0.06] border-t border-black/[0.06] dark:divide-white/[0.06] dark:border-white/[0.06]">
        {/* University Degree */}
        <article className="py-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-base font-semibold tracking-tight text-zinc-950 dark:text-[#FAFAFA]">
              {t.credentials.universityFull}
            </h3>
            <span className="font-mono text-xs tabular-nums text-zinc-400 dark:text-[#6E6E73]">
              {t.credentials.graduated}
            </span>
          </div>
          <p className="mt-1.5 text-sm text-zinc-600 dark:text-[#8E8E93]">
            {t.credentials.degree}
          </p>
        </article>

        {/* Certifications */}
        {t.credentials.certifications.map((cert) => (
          <article key={cert.id} className="py-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-sm font-semibold text-zinc-950 dark:text-[#FAFAFA]">
                {cert.title}
              </h3>
              <span className="font-mono text-xs tabular-nums text-zinc-400 dark:text-[#6E6E73]">
                {cert.year}
              </span>
            </div>
            <p className="mt-1 text-xs text-zinc-600 dark:text-[#8E8E93]">{cert.issuer}</p>
          </article>
        ))}
      </div>
    </motion.div>
  );
}
