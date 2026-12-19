import { motion, useReducedMotion } from 'motion/react';
import { ADDITIONAL_EXPERIENCE, PRIMARY_EXPERIENCE } from '../data/experience';
import { useTranslation } from '../i18n/useTranslation';

export function Experience() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="experience"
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
            {t.experience.eyebrow}
          </p>
          <h2 className="mt-3.5 text-3xl font-bold tracking-[-0.025em] text-zinc-950 sm:text-4xl dark:text-[#FAFAFA]">
            {t.experience.heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-[#8E8E93]">
            {t.experience.subheading}
          </p>
        </motion.div>

        {/* Primary Role: Editorial Two-Column Hairline Layout */}
        <motion.article
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 grid grid-cols-1 gap-8 border-t border-black/[0.06] pt-10 lg:grid-cols-12 lg:gap-12 dark:border-white/[0.06]"
        >
          {/* Meta Column */}
          <div className="lg:col-span-4">
            <p className="font-mono text-xs tabular-nums text-zinc-500 dark:text-[#8E8E93]">
              {t.experience.tenzorsoft.period}
            </p>
            <h3 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 dark:text-[#FAFAFA]">
              {t.experience.tenzorsoft.position}
            </h3>
            <p className="mt-1.5 flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-500 dark:text-[#8E8E93]">
              <span className="font-medium text-[#7C3AED] dark:text-[#8B5CF6]">
                {PRIMARY_EXPERIENCE.company}
              </span>
              <span aria-hidden="true">·</span>
              <span>{t.experience.softwareEngineeringLabel}</span>
            </p>

            {/* Associated Stack */}
            <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-zinc-500 dark:text-[#6E6E73]">
              {PRIMARY_EXPERIENCE.technologies.map((tech, idx) => (
                <span key={tech} className="inline-flex items-center gap-2">
                  <span>{tech}</span>
                  {idx < PRIMARY_EXPERIENCE.technologies.length - 1 && (
                    <span aria-hidden="true" className="opacity-50">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Content Column */}
          <div className="lg:col-span-8">
            <p className="text-sm leading-[1.75] text-zinc-600 sm:text-[15px] dark:text-[#8E8E93]">
              {t.experience.tenzorsoft.description}
            </p>

            {/* Hairline Contribution Rows (No Nested Boxes) */}
            <div className="mt-10 divide-y divide-black/[0.06] border-t border-black/[0.06] dark:divide-white/[0.06] dark:border-white/[0.06]">
              {t.experience.tenzorsoft.contributions.map((item) => (
                <div key={item.code} className="py-6 first:pt-6 last:pb-0">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs tabular-nums text-[#7C3AED] dark:text-[#8B5CF6]">
                      {item.code}.
                    </span>
                    <h4 className="text-sm font-semibold tracking-tight text-zinc-950 dark:text-[#FAFAFA]">
                      {item.title}
                    </h4>
                  </div>
                  <ul className="mt-3 space-y-2 pl-6 text-sm leading-relaxed text-zinc-600 dark:text-[#8E8E93]">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="relative before:absolute before:-left-3.5 before:top-2.5 before:h-px before:w-2 before:bg-zinc-400/70 dark:before:bg-zinc-600">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </motion.article>

        {/* Additional Experience */}
        <div className="mt-16 border-t border-black/[0.06] pt-10 dark:border-white/[0.06]">
          <p className="font-mono text-xs tracking-[0.12em] text-zinc-500 dark:text-[#6E6E73]">
            {t.experience.additionalHeading}
          </p>

          <div className="mt-8 space-y-10">
            {ADDITIONAL_EXPERIENCE.map((role) => (
              <motion.article
                key={role.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12"
              >
                <div className="lg:col-span-4">
                  <p className="font-mono text-xs tabular-nums text-zinc-500 dark:text-[#8E8E93]">
                    {t.experience.robotis.period}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight text-zinc-950 dark:text-[#FAFAFA]">
                    {t.experience.robotis.position}
                  </h3>
                  <p className="mt-1 flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-500 dark:text-[#8E8E93]">
                    <span className="text-zinc-800 dark:text-zinc-300">{role.company}</span>
                    <span aria-hidden="true">·</span>
                    <span>{t.experience.robotis.categoryLabel}</span>
                  </p>
                </div>

                <div className="lg:col-span-8">
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-[#8E8E93]">
                    {t.experience.robotis.description}
                  </p>
                  <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-zinc-600 sm:grid-cols-2 dark:text-[#8E8E93]">
                    {t.experience.robotis.responsibilities.map((resp) => (
                      <li
                        key={resp}
                        className="relative pl-4 before:absolute before:left-0 before:top-2.5 before:h-px before:w-2 before:bg-zinc-400/70 dark:before:bg-zinc-600"
                      >
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
