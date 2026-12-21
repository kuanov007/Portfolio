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
      aria-label={t.nav.skills}
      className="mb-24 scroll-mt-24 lg:mb-32"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-6 bg-[#FAFAFA]/80 px-6 py-4 backdrop-blur md:-mx-12 md:px-12 lg:sr-only dark:bg-[#09090B]/80">
        <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-950 dark:text-[#FAFAFA]">
          {t.nav.skills}
        </h2>
      </div>

      {/* Single-row scrollable filter bar with layoutId indicator */}
      <div
        role="tablist"
        aria-label={t.skills.filterAria}
        className="flex max-w-full items-center gap-1 overflow-x-auto whitespace-nowrap rounded-full border border-black/[0.07] bg-black/[0.02] p-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] dark:border-white/[0.07] dark:bg-white/[0.02]"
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
              className={`relative shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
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

      {/* Compact category rows */}
      <div className="mt-8 divide-y divide-black/[0.06] border-t border-black/[0.06] dark:divide-white/[0.06] dark:border-white/[0.06]">
        {visibleCategories.map((category) => {
          const categorySkills = SKILLS_LIST.filter((s) => s.category === category);
          const localizedCategory = t.skills.categories[category];
          return (
            <div key={category} className="py-6">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-zinc-900 dark:text-zinc-200">
                  {localizedCategory}
                </h3>
                <span className="font-mono text-[11px] tabular-nums text-zinc-400 dark:text-[#6E6E73]">
                  {categorySkills.length}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3">
                {categorySkills.map((skill, idx) => (
                  <motion.div
                    key={skill.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.25,
                      delay: prefersReducedMotion ? 0 : Math.min(idx * 0.02, 0.12),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group flex items-center gap-2.5 text-zinc-700 transition-colors duration-150 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-[#FAFAFA]"
                  >
                    <SkillIcon
                      iconKey={skill.iconKey}
                      className="h-3.5 w-3.5 shrink-0 text-zinc-400 transition-colors duration-150 group-hover:text-[#7C3AED] dark:text-[#6E6E73] dark:group-hover:text-[#8B5CF6]"
                    />
                    <span className="truncate text-xs font-medium">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
