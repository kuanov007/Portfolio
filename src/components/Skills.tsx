import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  SKILLS_LIST,
  SKILL_CATEGORIES,
  type SkillCategory,
} from '../data/skills';
import { useTranslation } from '../i18n/useTranslation';
import { SkillIcon } from './Icons';

type FilterOption = 'All' | SkillCategory;

export function Skills() {
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('All');
  const prefersReducedMotion = useReducedMotion();

  const visibleCategories: SkillCategory[] =
    selectedCategory === 'All' ? SKILL_CATEGORIES : [selectedCategory];

  return (
    <section
      id="skills"
      className="border-b border-black/[0.08] py-20 sm:py-24 dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#7C3AED] dark:text-[#8B5CF6]">
              {t.skills.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-[#FAFAFA]">
              {t.skills.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-[#A1A1AA]">
              {t.skills.subheading}
            </p>
          </motion.div>

          {/* Interactive Category Filter Segmented Bar */}
          <div
            role="tablist"
            aria-label={t.skills.filterAria}
            className="flex flex-wrap items-center gap-1.5 self-start rounded-lg border border-black/[0.08] bg-zinc-100/80 p-1 dark:border-white/[0.08] dark:bg-[#111114]"
          >
            {(['All', ...SKILL_CATEGORIES] as FilterOption[]).map((category) => {
              const isSelected = selectedCategory === category;
              const label =
                category === 'All' ? t.skills.allTab : t.skills.categories[category];
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#7C3AED] text-white dark:bg-[#8B5CF6]'
                      : 'text-zinc-600 hover:bg-black/[0.04] hover:text-zinc-950 dark:text-[#A1A1AA] dark:hover:bg-white/[0.05] dark:hover:text-[#FAFAFA]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 space-y-10">
          {visibleCategories.map((category) => {
            const categorySkills = SKILLS_LIST.filter((s) => s.category === category);
            const localizedCategory = t.skills.categories[category];
            return (
              <div key={category} className="space-y-4">
                <div className="flex items-center justify-between border-b border-black/[0.06] pb-3 dark:border-white/[0.06]">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-zinc-800 dark:text-zinc-200">
                    {localizedCategory}
                  </h3>
                  <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-[#A1A1AA]">
                    {categorySkills.length}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {categorySkills.map((skill, idx) => (
                    <motion.div
                      key={skill.id}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.3,
                        delay: prefersReducedMotion ? 0 : Math.min(idx * 0.03, 0.18),
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="group flex items-center gap-3.5 rounded-xl border border-black/[0.08] bg-white p-4 transition-all duration-150 hover:-translate-y-0.5 hover:border-black/15 dark:border-white/[0.08] dark:bg-[#18181B] dark:hover:border-white/15"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-black/[0.07] bg-zinc-50 text-zinc-700 transition-colors duration-150 group-hover:border-[#7C3AED]/30 group-hover:text-[#7C3AED] dark:border-white/[0.07] dark:bg-[#111114] dark:text-[#A1A1AA] dark:group-hover:border-[#8B5CF6]/40 dark:group-hover:text-[#8B5CF6] shrink-0">
                        <SkillIcon iconKey={skill.iconKey} className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-zinc-950 dark:text-[#FAFAFA]">
                          {skill.name}
                        </div>
                        <div className="truncate text-xs text-zinc-500 dark:text-[#A1A1AA]">
                          {localizedCategory}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
