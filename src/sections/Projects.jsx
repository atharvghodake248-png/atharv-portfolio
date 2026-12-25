import React, { useState } from 'react';
import { Github, ExternalLink, ArrowUpRight, BookOpen } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { ProjectVisual } from '../components/ProjectVisuals';
import { ProjectCaseStudyModal } from '../components/ProjectCaseStudyModal';
import { projects } from '../data/portfolioData';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-20 sm:py-24 relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Selected AI/ML & Full-Stack Systems"
          description="End-to-end applications spanning medical imaging, retrieval-augmented generation, computer vision, and NLP."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {projects.map((project, idx) => (
            <Reveal
              key={project.id}
              delay={idx * 0.06}
              className="group glass-card glass-card-hover rounded-2xl overflow-hidden hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
            >
              <div className="relative overflow-hidden">
                <ProjectVisual projectId={project.id} />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slatecard/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-cyan-400">
                      {project.category}
                    </span>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} on GitHub`}
                      className="text-slate-400 hover:text-blue-500 dark:hover:text-cyan-400 transition-colors"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Concise Problem / Solution Preview */}
                  <div className="rounded-xl border border-slate-200/80 dark:border-white/[0.07] bg-slate-100/70 dark:bg-white/[0.02] p-3.5 space-y-1.5 text-xs">
                    <div>
                      <span className="font-mono font-semibold text-blue-600 dark:text-cyan-400">
                        Problem:{' '}
                      </span>
                      <span className="text-slate-600 dark:text-slate-300">
                        {project.problem}
                      </span>
                    </div>
                    <div>
                      <span className="font-mono font-semibold text-violet-600 dark:text-violet-400">
                        Solution:{' '}
                      </span>
                      <span className="text-slate-600 dark:text-slate-300">
                        {project.solution}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-1.5 pt-1 text-sm text-slate-600 dark:text-slate-400">
                    {project.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4 pt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.04] px-2.5 py-1 text-[11px] font-mono text-slate-700 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-slate-200/80 dark:border-white/[0.08]">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-md shadow-blue-500/20 hover:brightness-110 transition-all"
                    >
                      <BookOpen className="h-4 w-4" />
                      Case Study
                    </button>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-slate-900 dark:bg-white/10 hover:bg-slate-800 dark:hover:bg-white/15 px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-all"
                    >
                      <Github className="h-4 w-4" />
                      GitHub
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-white/15 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 hover:border-cyan-400 transition-colors"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
