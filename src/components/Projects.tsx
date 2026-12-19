import { useEffect, useState } from 'react';
import { ArrowUpRight, Info, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PROJECTS_LIST, type ProjectItem } from '../data/projects';
import { useTranslation } from '../i18n/useTranslation';
import { SocialBrandIcon } from './Icons';
import { ProjectPreview } from './ProjectPreview';
import { SpotlightCard } from './SpotlightCard';

export function Projects() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const getLocalizedProject = (id: ProjectItem['id']) => {
    return t.projects.items[id as keyof typeof t.projects.items];
  };

  const renderContribution = (text: string, sizeClass: string, spacingClass: string) => {
    const lines = text.split('\n').filter(Boolean);
    if (lines.length === 1) {
      return <p className={`mt-2 leading-relaxed ${sizeClass}`}>{text}</p>;
    }
    return (
      <div className={`mt-2 ${spacingClass} leading-relaxed ${sizeClass}`}>
        {lines.map((line) => {
          const separatorIdx = line.indexOf(':');
          if (separatorIdx === -1) {
            return <p key={line}>{line}</p>;
          }
          const label = line.slice(0, separatorIdx + 1);
          const body = line.slice(separatorIdx + 1);
          return (
            <p key={line}>
              <span className="font-medium text-zinc-900 dark:text-[#FAFAFA]">{label}</span>
              {body}
            </p>
          );
        })}
      </div>
    );
  };

  return (
    <section
      id="projects"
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
            {t.projects.eyebrow}
          </p>
          <h2 className="mt-3.5 text-3xl font-bold tracking-[-0.025em] text-zinc-950 sm:text-4xl dark:text-[#FAFAFA]">
            {t.projects.heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-[#8E8E93]">
            {t.projects.subheading}
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS_LIST.map((project, index) => {
            const localized = getLocalizedProject(project.id);
            return (
              <SpotlightCard
                key={project.id}
                delay={Math.min(index * 0.05, 0.2)}
                className={`flex flex-col justify-between p-6 ${
                  index === 0 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="relative z-10">
                  {/* Quiet Unboxed Metadata Line */}
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-zinc-500 dark:text-[#6E6E73]">
                    <span className="tabular-nums text-[#7C3AED] dark:text-[#8B5CF6]">
                      {localized.number}
                    </span>
                    <span
                      className={
                        project.status === 'Completed'
                          ? 'text-emerald-700 dark:text-emerald-400/90'
                          : project.status === 'In Progress'
                            ? 'text-[#7C3AED] dark:text-[#A78BFA]'
                            : undefined
                      }
                    >
                      {localized.status}
                    </span>
                  </div>

                  {/* Minimal Technical Preview */}
                  <div className="mt-4">
                    <ProjectPreview
                      visualType={project.visualType}
                      title={project.title}
                      ariaLabel={localized.previewAria}
                    />
                  </div>

                  {/* Category, Title, Description */}
                  <p className="mt-5 font-mono text-[11px] text-zinc-500 dark:text-[#6E6E73]">
                    {localized.category}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold tracking-tight text-zinc-950 dark:text-[#FAFAFA]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-[#8E8E93]">
                    {localized.description}
                  </p>

                  {/* Contribution Summary */}
                  <div className="mt-5 border-t border-black/[0.06] pt-4 dark:border-white/[0.06]">
                    <p className="font-mono text-[11px] text-zinc-400 dark:text-[#6E6E73]">
                      {t.projects.contributionHeading}
                    </p>
                    {renderContribution(
                      localized.contribution,
                      'text-xs text-zinc-600 dark:text-[#8E8E93]',
                      'space-y-1.5',
                    )}
                  </div>

                  {/* Technology Stack */}
                  <div className="mt-4 border-t border-black/[0.06] pt-3.5 dark:border-white/[0.06]">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-zinc-500 dark:text-[#6E6E73]">
                      {project.technologies.map((tech, idx) => (
                        <span key={tech} className="inline-flex items-center gap-2">
                          <span>{tech}</span>
                          {idx < project.technologies.length - 1 && (
                            <span aria-hidden="true" className="opacity-50">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="relative z-10 mt-6 flex flex-wrap items-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`${project.title} — ${t.projects.viewDetailsAriaPrefix}`}
                    className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-full border border-black/[0.09] bg-transparent px-3.5 py-2 text-xs font-medium text-zinc-900 transition-colors hover:bg-black/[0.04] dark:border-white/[0.09] dark:text-[#FAFAFA] dark:hover:bg-white/[0.06] whitespace-nowrap"
                  >
                    <Info className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                    <span>{t.projects.viewDetails}</span>
                  </button>

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-full bg-zinc-950 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-[#FAFAFA] dark:text-[#09090B] dark:hover:bg-zinc-200 whitespace-nowrap shrink-0"
                    >
                      <SocialBrandIcon id="github" className="h-3.5 w-3.5" />
                      <span>{t.projects.repositoryLabel}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  )}
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            {(() => {
              const localized = getLocalizedProject(selectedProject.id);
              return (
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, y: 14, scale: 0.98, filter: 'blur(4px)' }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 8, scale: 0.98 }
                  }
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-black/[0.08] bg-white p-6 shadow-2xl sm:p-7 dark:border-white/[0.08] dark:bg-[#0D0D10]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-zinc-500 dark:text-[#6E6E73]">
                        <span className="tabular-nums text-[#7C3AED] dark:text-[#8B5CF6]">
                          {localized.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{localized.category}</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={
                            selectedProject.status === 'Completed'
                              ? 'text-emerald-700 dark:text-emerald-400/90'
                              : selectedProject.status === 'In Progress'
                                ? 'text-[#7C3AED] dark:text-[#A78BFA]'
                                : undefined
                          }
                        >
                          {localized.status}
                        </span>
                      </div>
                      <h3
                        id="project-modal-title"
                        className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 dark:text-[#FAFAFA]"
                      >
                        {selectedProject.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      aria-label={t.projects.closeModalAria}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-black/[0.05] hover:text-zinc-950 dark:text-[#8E8E93] dark:hover:bg-white/[0.08] dark:hover:text-[#FAFAFA] shrink-0"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-5">
                    <ProjectPreview
                      visualType={selectedProject.visualType}
                      title={selectedProject.title}
                      ariaLabel={localized.previewAria}
                    />
                  </div>

                  <div className="mt-6 space-y-5">
                    <div>
                      <h4 className="font-mono text-[11px] text-zinc-400 dark:text-[#6E6E73]">
                        {t.projects.overviewHeading} · {localized.contextLabel}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                        {localized.description}
                      </p>
                    </div>

                    <div className="border-t border-black/[0.06] pt-4 dark:border-white/[0.06]">
                      <h4 className="font-mono text-[11px] text-zinc-400 dark:text-[#6E6E73]">
                        {t.projects.contributionHeading}
                      </h4>
                      {renderContribution(
                        localized.contribution,
                        'text-sm text-zinc-700 dark:text-zinc-300',
                        'space-y-2',
                      )}
                    </div>

                    <div className="border-t border-black/[0.06] pt-4 dark:border-white/[0.06]">
                      <h4 className="font-mono text-[11px] text-zinc-400 dark:text-[#6E6E73]">
                        {t.projects.architectureHeading}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                        {localized.architectureNotes}
                      </p>
                    </div>

                    <div className="border-t border-black/[0.06] pt-4 dark:border-white/[0.06]">
                      <h4 className="font-mono text-[11px] text-zinc-400 dark:text-[#6E6E73]">
                        {t.projects.stackHeading}
                      </h4>
                      <p className="mt-2 font-mono text-xs text-zinc-600 dark:text-[#8E8E93]">
                        {selectedProject.technologies.join(' · ')}
                      </p>
                    </div>
                  </div>

                  {selectedProject.repoUrl && (
                    <div className="mt-6 flex justify-end border-t border-black/[0.06] pt-5 dark:border-white/[0.06]">
                      <a
                        href={selectedProject.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn inline-flex min-h-[40px] items-center gap-2 rounded-full bg-zinc-950 px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-[#FAFAFA] dark:text-[#09090B] dark:hover:bg-zinc-200"
                      >
                        <SocialBrandIcon id="github" className="h-3.5 w-3.5" />
                        <span>{t.projects.viewRepositoryLabel}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  )}
                </motion.div>
              );
            })()}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
