import { motion, useReducedMotion } from 'motion/react';
import { ADDITIONAL_EXPERIENCE, PRIMARY_EXPERIENCE } from '../data/experience';
import { useTranslation } from '../i18n/useTranslation';

export function Experience() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="experience"
      aria-label={t.nav.experience}
      className="mb-24 scroll-mt-24 lg:mb-32"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-6 bg-[#FAFAFA]/80 px-6 py-4 backdrop-blur md:-mx-12 md:px-12 lg:sr-only dark:bg-[#09090B]/80">
        <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-950 dark:text-[#FAFAFA]">
          {t.nav.experience}
        </h2>
      </div>

      <div className="group/list space-y-6">
        {/* Primary Role: TENZORSOFT */}
        <motion.article
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="group relative -mx-4 rounded-xl px-4 py-5 transition-all duration-200 hover:bg-black/[0.025] hover:shadow-[inset_0_1px_0_0_rgba(0,0,0,0.04)] lg:group-hover/list:opacity-50 lg:hover:!opacity-100 dark:hover:bg-white/[0.03] dark:hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]"
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-8 sm:gap-6">
            <header className="pt-0.5 font-mono text-[11px] font-medium uppercase tracking-wide text-zinc-500 sm:col-span-2 dark:text-[#6E6E73]">
              {t.experience.tenzorsoft.period}
            </header>

            <div className="sm:col-span-6">
              <h3 className="text-[15px] font-semibold leading-snug text-zinc-950 transition-colors group-hover:text-[#7C3AED] dark:text-[#FAFAFA] dark:group-hover:text-[#A78BFA]">
                {t.experience.tenzorsoft.position}
                <span className="mx-1.5 text-zinc-400 dark:text-zinc-600">·</span>
                <span>{PRIMARY_EXPERIENCE.company}</span>
              </h3>
              <p className="mt-0.5 font-mono text-[11px] text-zinc-500 dark:text-[#6E6E73]">
                {t.experience.softwareEngineeringLabel}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-[#8E8E93]">
                {t.experience.tenzorsoft.description}
              </p>

              {/* Compact Contributions */}
              <div className="mt-5 space-y-4">
                {t.experience.tenzorsoft.contributions.map((item) => (
                  <div key={item.code}>
                    <h4 className="flex items-baseline gap-2 text-xs font-semibold text-zinc-900 dark:text-zinc-200">
                      <span className="font-mono text-[11px] tabular-nums text-[#7C3AED] dark:text-[#8B5CF6]">
                        {item.code}.
                      </span>
                      <span>{item.title}</span>
                    </h4>
                    <ul className="mt-1.5 space-y-1 pl-5 text-xs leading-relaxed text-zinc-600 dark:text-[#8E8E93]">
                      {item.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="relative before:absolute before:-left-3 before:top-2 before:h-px before:w-1.5 before:bg-zinc-400/70 dark:before:bg-zinc-600"
                        >
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Quiet technology list */}
              <ul
                className="mt-5 flex flex-wrap gap-1.5"
                aria-label={t.experience.stackLabel}
              >
                {PRIMARY_EXPERIENCE.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full bg-[#7C3AED]/[0.08] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#6D28D9] dark:bg-[#8B5CF6]/12 dark:text-[#C4B5FD]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.article>

        {/* Additional Experience: ROBOTIS */}
        {ADDITIONAL_EXPERIENCE.map((role) => (
          <motion.article
            key={role.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="group relative -mx-4 rounded-xl px-4 py-5 transition-all duration-200 hover:bg-black/[0.025] hover:shadow-[inset_0_1px_0_0_rgba(0,0,0,0.04)] lg:group-hover/list:opacity-50 lg:hover:!opacity-100 dark:hover:bg-white/[0.03] dark:hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]"
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-8 sm:gap-6">
              <header className="pt-0.5 font-mono text-[11px] font-medium uppercase tracking-wide text-zinc-500 sm:col-span-2 dark:text-[#6E6E73]">
                {t.experience.robotis.period}
              </header>

              <div className="sm:col-span-6">
                <h3 className="text-[15px] font-semibold leading-snug text-zinc-950 transition-colors group-hover:text-[#7C3AED] dark:text-[#FAFAFA] dark:group-hover:text-[#A78BFA]">
                  {t.experience.robotis.position}
                  <span className="mx-1.5 text-zinc-400 dark:text-zinc-600">·</span>
                  <span>{role.company}</span>
                </h3>
                <p className="mt-0.5 font-mono text-[11px] text-zinc-500 dark:text-[#6E6E73]">
                  {t.experience.robotis.categoryLabel}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-[#8E8E93]">
                  {t.experience.robotis.description}
                </p>

                <ul className="mt-3 space-y-1 pl-3 text-xs leading-relaxed text-zinc-600 dark:text-[#8E8E93]">
                  {t.experience.robotis.responsibilities.map((resp) => (
                    <li
                      key={resp}
                      className="relative before:absolute before:-left-3 before:top-2 before:h-px before:w-1.5 before:bg-zinc-400/70 dark:before:bg-zinc-600"
                    >
                      {resp}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
