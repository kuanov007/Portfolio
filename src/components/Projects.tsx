import { useEffect, useState } from 'react';
import { ArrowUpRight, Info, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PROJECTS_LIST, type ProjectItem } from '../data/projects';
import { useTranslation } from '../i18n/useTranslation';
import { SocialBrandIcon } from './Icons';
import { ProjectPreview } from './ProjectPreview';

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
      return (
        <p className={`mt-1.5 leading-relaxed ${sizeClass}`}>
          {text}
        </p>
      );
    }
    return (
      <div className={`mt-1.5 ${spacingClass} leading-relaxed ${sizeClass}`}>
        {lines.map((line) => {
          const separatorIdx = line.indexOf(':');
          if (separatorIdx === -1) {
            return <p key={line}>{line}</p>;
          }
          const label = line.slice(0, separatorIdx + 1);
          const body = line.slice(separatorIdx + 1);
          return (
            <p key={line}>
              <span className="font-semibold text-zinc-900 dark:text-[#FAFAFA]">{label}</span>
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
            {t.projects.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-[#FAFAFA]">
            {t.projects.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-[#A1A1AA]">
            {t.projects.subheading}
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS_LIST.map((project, index) => {
            const localized = getLocalizedProject(project.id);
            return (
              <motion.article
                key={project.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.38,
                  delay: prefersReducedMotion ? 0 : Math.min(index * 0.06, 0.24),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`flex flex-col justify-between rounded-xl border border-black/[0.08] bg-white p-6 transition-transform duration-150 hover:-translate-y-0.5 dark:border-white/[0.08] dark:bg-[#18181B] ${
                  index === 0 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div>
                  {/* Clean Unboxed Metadata Line */}
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-zinc-500 dark:text-[#A1A1AA]">
                    <span className="text-[#7C3AED] dark:text-[#8B5CF6]">{localized.number}</span>
                    <span
                      className={
                        project.status === 'In Progress'
                          ? 'text-[#7C3AED] dark:text-[#A78BFA]'
                          : project.status === 'Completed'
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : undefined
                      }
                    >
                      {localized.status}
                    </span>
                  </div>

                  {/* Custom Technical Preview */}
                  <div className="mt-4">
                    <ProjectPreview
                      visualType={project.visualType}
                      title={project.title}
                      ariaLabel={localized.previewAria}
                    />
                  </div>

                  {/* Category, Title, Description */}
                  <p className="mt-5 font-mono text-xs text-zinc-500 dark:text-[#A1A1AA]">
                    {localized.category}
                  </p>
                  <h3 className="mt-1 text-xl font-semibold tracking-tight text-zinc-950 dark:text-[#FAFAFA]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-[#A1A1AA]">
                    {localized.description}
                  </p>

                  {/* Contribution Summary */}
                  <div className="mt-4 border-t border-black/[0.06] pt-3.5 dark:border-white/[0.06]">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-[#A1A1AA]">
                      {t.projects.contributionHeading}
                    </p>
                    {renderContribution(
                      localized.contribution,
                      'text-xs text-zinc-600 dark:text-zinc-300',
                      'space-y-1.5',
                    )}
                  </div>

                  {/* Technology Stack */}
                  <div className="mt-4 border-t border-black/[0.06] pt-3.5 dark:border-white/[0.06]">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-zinc-600 dark:text-[#A1A1AA]">
                      {project.technologies.map((tech, idx) => (
                        <span key={tech} className="inline-flex items-center gap-2">
                          <span>{tech}</span>
                          {idx < project.technologies.length - 1 && (
                            <span aria-hidden="true" className="text-zinc-400 dark:text-zinc-600">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`${project.title} — ${t.projects.viewDetailsAriaPrefix}`}
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-lg border border-black/10 bg-zinc-50 px-3.5 py-2 text-xs font-medium text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-white/10 dark:bg-[#111114] dark:text-[#FAFAFA] dark:hover:bg-white/[0.06] whitespace-nowrap"
                  >
                    <Info className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.projects.viewDetails}</span>
                  </button>

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg bg-[#7C3AED] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#6D28D9] dark:bg-[#8B5CF6] dark:hover:bg-[#7C3AED] whitespace-nowrap shrink-0"
                    >
                      <SocialBrandIcon id="github" className="h-3.5 w-3.5" />
                      <span>{t.projects.repositoryLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </motion.article>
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
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            {(() => {
              const localized = getLocalizedProject(selectedProject.id);
              return (
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl border border-black/10 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-[#18181B]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-500 dark:text-[#A1A1AA]">
                        <span className="text-[#7C3AED] dark:text-[#8B5CF6]">
                          {localized.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{localized.category}</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={
                            selectedProject.status === 'In Progress'
                              ? 'text-[#7C3AED] dark:text-[#A78BFA]'
                              : selectedProject.status === 'Completed'
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : undefined
                          }
                        >
                          {localized.status}
                        </span>
                      </div>
                      <h3
                        id="project-modal-title"
                        className="mt-1.5 text-2xl font-bold text-zinc-950 dark:text-[#FAFAFA]"
                      >
                        {selectedProject.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      aria-label={t.projects.closeModalAria}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-black/10 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:border-white/10 dark:text-[#A1A1AA] dark:hover:bg-white/[0.06] dark:hover:text-[#FAFAFA] shrink-0"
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

                  <div className="mt-5 space-y-4">
                    <div>
                      <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-[#A1A1AA]">
                        {t.projects.overviewHeading} ({localized.contextLabel})
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                        {localized.description}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-[#A1A1AA]">
                        {t.projects.contributionHeading}
                      </h4>
                      {renderContribution(
                        localized.contribution,
                        'text-sm text-zinc-700 dark:text-zinc-300',
                        'space-y-2',
                      )}
                    </div>

                    <div>
                      <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-[#A1A1AA]">
                        {t.projects.architectureHeading}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                        {localized.architectureNotes}
                      </p>
                    </div>

                    <div className="border-t border-black/[0.08] pt-4 dark:border-white/[0.08]">
                      <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-[#A1A1AA]">
                        {t.projects.stackHeading}
                      </h4>
                      <p className="mt-1.5 font-mono text-xs text-zinc-700 dark:text-zinc-300">
                        {selectedProject.technologies.join(' · ')}
                      </p>
                    </div>
                  </div>

                  {selectedProject.repoUrl && (
                    <div className="mt-6 flex justify-end border-t border-black/[0.08] pt-4 dark:border-white/[0.08]">
                      <a
                        href={selectedProject.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#7C3AED] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#6D28D9] dark:bg-[#8B5CF6] dark:hover:bg-[#7C3AED]"
                      >
                        <SocialBrandIcon id="github" className="h-3.5 w-3.5" />
                        <span>{t.projects.viewRepositoryLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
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
