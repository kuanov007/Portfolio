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
      className="border-b border-black/[0.06] py-24 sm:py-32 dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="flex flex-col gap-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16, filter: 'blur(4px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="font-mono text-xs tracking-[0.12em] text-zinc-500 dark:text-[#8E8E93]">
              {t.skills.eyebrow}
            </p>
            <h2 className="mt-3.5 text-3xl font-bold tracking-[-0.025em] text-zinc-950 sm:text-4xl dark:text-[#FAFAFA]">
              {t.skills.heading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-[#8E8E93]">
              {t.skills.subheading}
            </p>
          </motion.div>

          {/* Animated Hairline Filter Bar */}
          <div
            role="tablist"
            aria-label={t.skills.filterAria}
            className="flex max-w-full items-center gap-1 self-start overflow-x-auto whitespace-nowrap rounded-full border border-black/[0.07] bg-black/[0.02] p-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] dark:border-white/[0.07] dark:bg-white/[0.02]"
          >
            {(['All', ...SKILL_CATEGORIES] as FilterOption[]).map((category) => {
              const isSelected = selectedCategory === category;
              const label =
                category === 'All' ? t.skills.allTab : t.skills.tabLabels[category];
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 ${
                    isSelected
                      ? 'text-zinc-950 dark:text-[#FAFAFA]'
                      : 'text-zinc-500 hover:text-zinc-950 dark:text-[#8E8E93] dark:hover:text-[#FAFAFA]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeSkillTab"
                      transition={{
                        type: prefersReducedMotion ? 'tween' : 'spring',
                        duration: prefersReducedMotion ? 0 : 0.34,
                        bounce: 0.16,
                      }}
                      className="absolute inset-0 rounded-full bg-white shadow-sm ring-1 ring-black/[0.06] dark:bg-white/[0.09] dark:ring-white/[0.08]"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Hairline Rows Grouped by Category */}
        <div className="mt-14 divide-y divide-black/[0.06] border-t border-black/[0.06] dark:divide-white/[0.06] dark:border-white/[0.06]">
          {visibleCategories.map((category) => {
            const categorySkills = SKILLS_LIST.filter((s) => s.category === category);
            const localizedCategory = t.skills.categories[category];
            return (
              <div
                key={category}
                className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-12 lg:gap-12"
              >
                <div className="flex items-baseline justify-between lg:col-span-4 lg:block">
                  <h3 className="text-sm font-medium text-zinc-950 dark:text-[#FAFAFA]">
                    {localizedCategory}
                  </h3>
                  <span className="font-mono text-xs tabular-nums text-zinc-400 lg:mt-1 lg:block dark:text-[#6E6E73]">
                    {categorySkills.length}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 lg:col-span-8">
                  {categorySkills.map((skill, idx) => (
                    <motion.div
                      key={skill.id}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.28,
                        delay: prefersReducedMotion ? 0 : Math.min(idx * 0.025, 0.15),
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="group flex items-center gap-3 text-zinc-700 transition-colors duration-150 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-[#FAFAFA]"
                    >
                      <SkillIcon
                        iconKey={skill.iconKey}
                        className="h-4 w-4 text-zinc-400 transition-colors duration-150 group-hover:text-[#7C3AED] dark:text-[#6E6E73] dark:group-hover:text-[#8B5CF6] shrink-0"
                      />
                      <span className="truncate text-sm font-medium">{skill.name}</span>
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
