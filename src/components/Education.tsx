import { BadgeCheck, GraduationCap } from 'lucide-react';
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
      transition={{ duration: prefersReducedMotion ? 0 : 0.38, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-6 lg:col-span-7"
    >
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#7C3AED] dark:text-[#8B5CF6]">
          {t.credentials.educationEyebrow}
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 dark:text-[#FAFAFA]">
          {t.credentials.educationHeading}
        </h2>
      </div>

      {/* University Degree */}
      <article className="rounded-xl border border-black/[0.08] bg-white p-6 dark:border-white/[0.08] dark:bg-[#18181B]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-black/[0.08] bg-zinc-50 text-[#7C3AED] dark:border-white/[0.08] dark:bg-[#111114] dark:text-[#8B5CF6] shrink-0">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-zinc-950 dark:text-[#FAFAFA]">
                {t.credentials.universityFull}
              </h3>
              <p className="mt-1 text-sm text-zinc-600 dark:text-[#A1A1AA]">
                {t.credentials.degree}
              </p>
            </div>
          </div>
          <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-[#A1A1AA]">
            {t.credentials.graduated}
          </span>
        </div>
      </article>

      {/* Certifications */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {t.credentials.certifications.map((cert) => (
          <article
            key={cert.id}
            className="rounded-xl border border-black/[0.08] bg-white p-5 dark:border-white/[0.08] dark:bg-[#18181B]"
          >
            <div className="flex items-center justify-between gap-2">
              <BadgeCheck
                className="h-4 w-4 text-[#7C3AED] dark:text-[#8B5CF6]"
                aria-hidden="true"
              />
              <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-[#A1A1AA]">
                {cert.year}
              </span>
            </div>
            <h3 className="mt-3 text-base font-semibold text-zinc-950 dark:text-[#FAFAFA]">
              {cert.title}
            </h3>
            <p className="mt-1 text-xs text-zinc-600 dark:text-[#A1A1AA]">{cert.issuer}</p>
          </article>
        ))}
      </div>
    </motion.div>
  );
}
