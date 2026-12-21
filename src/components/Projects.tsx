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
      aria-label={t.nav.projects}
      className="mb-24 scroll-mt-24 lg:mb-32"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-6 bg-[#FAFAFA]/80 px-6 py-4 backdrop-blur md:-mx-12 md:px-12 lg:sr-only dark:bg-[#09090B]/80">
        <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-950 dark:text-[#FAFAFA]">
          {t.nav.projects}
        </h2>
      </div>

      <div className="group/list space-y-6">
        {PROJECTS_LIST.map((project, index) => {
          const localized = getLocalizedProject(project.id);
          return (
            <motion.article
              key={project.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.38,
                delay: prefersReducedMotion ? 0 : Math.min(index * 0.04, 0.16),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative -mx-4 rounded-xl px-4 py-5 transition-all duration-200 hover:bg-black/[0.025] hover:shadow-[inset_0_1px_0_0_rgba(0,0,0,0.04)] lg:group-hover/list:opacity-50 lg:hover:!opacity-100 dark:hover:bg-white/[0.03] dark:hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]"
            >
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

              <div className="mt-3">
                <h3 className="text-[16px] font-semibold leading-snug text-zinc-950 transition-colors group-hover:text-[#7C3AED] dark:text-[#FAFAFA] dark:group-hover:text-[#A78BFA]">
                  {project.title}
                </h3>
                <p className="mt-0.5 font-mono text-[11px] text-zinc-500 dark:text-[#6E6E73]">
                  {localized.category}
                </p>
              </div>

              <div className="mt-4">
                <ProjectPreview
                  visualType={project.visualType}
                  title={project.title}
                  ariaLabel={localized.previewAria}
                />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-[#8E8E93]">
                {localized.description}
              </p>

              <div className="mt-4 border-t border-black/[0.06] pt-3.5 dark:border-white/[0.06]">
                <p className="font-mono text-[11px] text-zinc-400 dark:text-[#6E6E73]">
                  {t.projects.contributionHeading}
                </p>
                {renderContribution(
                  localized.contribution,
                  'text-xs text-zinc-600 dark:text-[#8E8E93]',
                  'space-y-1.5'
                )}
              </div>

              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={t.projects.stackHeading}>
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full bg-[#7C3AED]/[0.08] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#6D28D9] dark:bg-[#8B5CF6]/12 dark:text-[#C4B5FD]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`${project.title} — ${t.projects.viewDetailsAriaPrefix}`}
                  className="inline-flex items-center gap-1.5 text-zinc-800 transition-colors hover:text-[#7C3AED] dark:text-zinc-200 dark:hover:text-[#A78BFA]"
                >
                  <Info className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                  <span>{t.projects.viewDetails}</span>
                </button>

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center gap-1.5 text-zinc-500 transition-colors hover:text-zinc-950 dark:text-[#8E8E93] dark:hover:text-[#FAFAFA]"
                  >
                    <SocialBrandIcon id="github" className="h-3.5 w-3.5" />
                    <span>{t.projects.repositoryLabel}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                )}
              </div>
            </motion.article>
          );
        })}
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
                        'space-y-2'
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
