import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { Reveal } from '../components/Reveal';

export function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedProject]);

  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-28 md:px-10 md:pb-32 md:pt-36">
      <Reveal className="border-b border-hairline pb-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-subtle">
          Projects
        </p>
        <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h1 className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            Selected Work
          </h1>
          <p className="max-w-sm text-sm text-muted">
            Projects listed on my LinkedIn profile, with technologies and verified links.
          </p>
        </div>
      </Reveal>

      {/* Editorial Project Gallery */}
      <div className="mt-14 divide-y divide-hairline">
        {PROJECTS.map((project, idx) => {
          const reverseOnDesktop = idx % 2 === 1;
          return (
            <Reveal
              key={project.id}
              delay={idx * 0.05}
              className={idx === 0 ? 'pb-16 md:pb-20' : 'py-16 md:py-20'}
            >
              <article className="group grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
                {/* Consistent-dimension Project Screenshot Slot */}
                <div
                  className={`lg:col-span-7 ${reverseOnDesktop ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`View details for ${project.title}`}
                    className="block w-full overflow-hidden border border-hairline bg-white p-2.5 text-left transition-colors duration-300 hover:border-ink/40 sm:p-3"
                  >
                    {project.imageSrc ? (
                      <div className="aspect-video w-full overflow-hidden bg-white p-2 sm:p-3">
                        <img
                          src={project.imageSrc}
                          alt={project.imageAlt || `${project.title} screenshot`}
                          loading="lazy"
                          className="h-full w-full object-contain object-center transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                        />
                      </div>
                    ) : null}
                  </button>
                </div>

                {/* Project Information */}
                <div
                  className={`lg:col-span-5 ${reverseOnDesktop ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <span className="font-mono text-xs tracking-widest text-subtle">
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink sm:text-[2.05rem]">
                    {project.title}
                  </h2>

                  <p className="mt-4 text-[15px] leading-[1.75] text-muted">
                    {project.description}
                  </p>

                  {project.problemNote ? (
                    <p className="mt-4 border-l border-ink/70 pl-3.5 text-sm leading-relaxed text-ink/85">
                      {project.problemNote}
                    </p>
                  ) : null}

                  {project.disclaimer ? (
                    <p className="mt-4 border-l border-hairline pl-3.5 text-xs leading-relaxed text-subtle">
                      {project.disclaimer}
                    </p>
                  ) : null}

                  {/* Technologies */}
                  <div className="mt-6">
                    <h3 className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                      Technologies
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-hairline bg-white px-2.5 py-1 font-mono text-[11px] text-ink"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center border border-ink px-5 py-2.5 font-mono text-xs tracking-[0.1em] text-ink transition-colors hover:bg-ink hover:text-[#fafafa]"
                    >
                      VIEW DETAILS
                    </button>

                    {project.projectUrl ? (
                      <a
                        href={project.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-ink px-5 py-2.5 font-mono text-xs tracking-[0.1em] text-[#fafafa] transition-opacity hover:opacity-85"
                      >
                        VIEW PROJECT
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : null}

                    {project.demoUrl ? (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 border-b border-ink/30 pb-0.5 font-mono text-xs text-ink transition-colors hover:border-ink"
                      >
                        Live Demo
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      {/* Project Details Slide-Over View */}
      <AnimatePresence>
        {selectedProject ? (
          <div
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-detail-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-ink/25 backdrop-blur-[2px]"
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-hairline bg-[#fafafa] px-7 py-8 sm:px-10 sm:py-10"
            >
              <div className="flex items-start justify-between gap-4 border-b border-hairline pb-6">
                <h3
                  id="project-detail-title"
                  className="font-display text-2xl font-medium tracking-tight text-ink sm:text-3xl"
                >
                  {selectedProject.title}
                </h3>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-hairline text-ink transition-colors hover:border-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 space-y-7 py-8">
                <div className="border border-hairline bg-white p-2.5">
                  {selectedProject.imageSrc ? (
                    <div className="aspect-video w-full overflow-hidden bg-white p-2">
                      <img
                        src={selectedProject.imageSrc}
                        alt={selectedProject.imageAlt || `${selectedProject.title} screenshot`}
                        className="h-full w-full object-contain object-center"
                      />
                    </div>
                  ) : null}
                </div>

                <div>
                  <h4 className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                    Description
                  </h4>
                  <p className="text-[15px] leading-relaxed text-ink/90">
                    {selectedProject.description}
                  </p>
                </div>

                {selectedProject.problemNote ? (
                  <div>
                    <h4 className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                      Problem Statement
                    </h4>
                    <p className="border-l border-ink/70 pl-3.5 text-sm leading-relaxed text-muted">
                      {selectedProject.problemNote}
                    </p>
                  </div>
                ) : null}

                {selectedProject.disclaimer ? (
                  <p className="border-l border-hairline pl-3.5 text-xs leading-relaxed text-subtle">
                    {selectedProject.disclaimer}
                  </p>
                ) : null}

                <div>
                  <h4 className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                    Technologies &amp; Implementation
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="border border-hairline bg-white px-2.5 py-1 font-mono text-[11px] text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedProject.projectUrl || selectedProject.demoUrl ? (
                  <div className="flex flex-wrap items-center gap-3 border-t border-hairline pt-6">
                    {selectedProject.projectUrl ? (
                      <a
                        href={selectedProject.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-ink px-5 py-2.5 font-mono text-xs tracking-wider text-[#fafafa] transition-opacity hover:opacity-85"
                      >
                        VIEW PROJECT
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : null}
                    {selectedProject.demoUrl ? (
                      <a
                        href={selectedProject.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border border-ink px-5 py-2.5 font-mono text-xs tracking-wider text-ink transition-colors hover:bg-ink hover:text-[#fafafa]"
                      >
                        Live Demo
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
