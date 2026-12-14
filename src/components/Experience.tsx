import { Briefcase, Cpu } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { ADDITIONAL_EXPERIENCE, PRIMARY_EXPERIENCE } from '../data/experience';
import { useTranslation } from '../i18n/useTranslation';

export function Experience() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="experience"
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
            {t.experience.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-[#FAFAFA]">
            {t.experience.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-[#A1A1AA]">
            {t.experience.subheading}
          </p>
        </motion.div>

        {/* Primary Software Engineering Experience Timeline */}
        <div className="relative mt-12 pl-6 sm:pl-8">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2 top-2 w-px bg-black/10 dark:bg-white/10"
          />

          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[22px] top-7 h-2.5 w-2.5 rounded-full border-2 border-[#7C3AED] bg-[#FAFAFA] sm:-left-[30px] dark:border-[#8B5CF6] dark:bg-[#111114]"
            />

            <div className="rounded-xl border border-black/[0.08] bg-white p-6 sm:p-8 dark:border-white/[0.08] dark:bg-[#18181B]">
              {/* Header */}
              <div className="flex flex-col gap-4 border-b border-black/[0.06] pb-6 sm:flex-row sm:items-start sm:justify-between dark:border-white/[0.06]">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-black/[0.08] bg-zinc-50 text-[#7C3AED] dark:border-white/[0.08] dark:bg-[#111114] dark:text-[#8B5CF6] shrink-0">
                    <Briefcase className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-500 dark:text-[#A1A1AA]">
                      <span className="font-semibold text-[#7C3AED] dark:text-[#8B5CF6]">
                        {PRIMARY_EXPERIENCE.company}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{t.experience.softwareEngineeringLabel}</span>
                    </div>
                    <h3 className="mt-1 text-2xl font-bold tracking-tight text-zinc-950 dark:text-[#FAFAFA]">
                      {t.experience.tenzorsoft.position}
                    </h3>
                  </div>
                </div>

                <span className="font-mono text-xs tabular-nums text-zinc-500 sm:text-right dark:text-[#A1A1AA]">
                  {t.experience.tenzorsoft.period}
                </span>
              </div>

              <p className="mt-5 max-w-3xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-[#A1A1AA]">
                {t.experience.tenzorsoft.description}
              </p>

              {/* Contributions A–F */}
              <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
                {t.experience.tenzorsoft.contributions.map((item) => (
                  <div
                    key={item.code}
                    className="rounded-lg border border-black/[0.06] bg-zinc-50/80 p-5 dark:border-white/[0.06] dark:bg-[#111114]"
                  >
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs font-semibold text-[#7C3AED] dark:text-[#8B5CF6]">
                        {item.code}.
                      </span>
                      <h4 className="text-sm font-semibold text-zinc-950 dark:text-[#FAFAFA]">
                        {item.title}
                      </h4>
                    </div>
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-zinc-600 dark:text-[#A1A1AA]">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 rounded-full bg-zinc-400 dark:bg-zinc-600 shrink-0"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Associated Technologies */}
              <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1.5 border-t border-black/[0.06] pt-5 font-mono text-xs text-zinc-600 dark:border-white/[0.06] dark:text-[#A1A1AA]">
                <span className="mr-1 text-zinc-400 dark:text-zinc-500">
                  {t.experience.stackLabel}
                </span>
                {PRIMARY_EXPERIENCE.technologies.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-2">
                    <span className="text-zinc-800 dark:text-zinc-200">{tech}</span>
                    {idx < PRIMARY_EXPERIENCE.technologies.length - 1 && (
                      <span aria-hidden="true" className="text-zinc-400 dark:text-zinc-600">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        </div>

        {/* Visually Separated Additional Professional Experience */}
        <div className="mt-12 border-t border-black/[0.08] pt-10 dark:border-white/[0.08]">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-zinc-500 dark:text-[#A1A1AA]">
            {t.experience.additionalHeading}
          </p>

          <div className="mt-5 space-y-6">
            {ADDITIONAL_EXPERIENCE.map((role) => (
              <motion.article
                key={role.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-xl border border-black/[0.08] bg-white/80 p-6 dark:border-white/[0.08] dark:bg-[#18181B]/70"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-black/[0.08] bg-zinc-50 text-zinc-600 dark:border-white/[0.08] dark:bg-[#111114] dark:text-[#A1A1AA] shrink-0">
                      <Cpu className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-500 dark:text-[#A1A1AA]">
                        <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                          {role.company}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{t.experience.robotis.categoryLabel}</span>
                      </div>
                      <h3 className="mt-1 text-lg font-semibold text-zinc-950 dark:text-[#FAFAFA]">
                        {t.experience.robotis.position}
                      </h3>
                    </div>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-[#A1A1AA]">
                    {t.experience.robotis.period}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-[#A1A1AA]">
                  {t.experience.robotis.description}
                </p>

                <ul className="mt-4 grid grid-cols-1 gap-2 border-t border-black/[0.06] pt-4 text-sm text-zinc-600 sm:grid-cols-2 dark:border-white/[0.06] dark:text-[#A1A1AA]">
                  {t.experience.robotis.responsibilities.map((resp) => (
                    <li key={resp} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 rounded-full bg-zinc-400 dark:bg-zinc-600 shrink-0"
                      />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
