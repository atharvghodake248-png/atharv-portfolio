import React from 'react';
import { Github, Code2, Linkedin, FolderGit2, ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { personalInfo, projects } from '../data/portfolioData';

export function CodingProfiles() {
  return (
    <section id="coding" className="py-20 sm:py-24 relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Developer Profiles"
          title="GitHub & Coding Activity"
          description="Public repositories, algorithmic problem solving, and engineering profiles."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Profile Actions */}
          <Reveal className="lg:col-span-5 glass-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-cyan-400">
                <Code2 className="h-4 w-4" />
                Open Source &amp; DSA
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                Explore My Code &amp; Problem Solving
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Browse my AI/ML, data, and full-stack repositories on GitHub or view my coding practice on LeetCode and professional profile on LinkedIn.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-xl bg-slate-900 dark:bg-white/10 hover:bg-blue-600 dark:hover:bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Github className="h-4 w-4" />
                  GitHub Profile (@atharvghodake248-png)
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={personalInfo.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-xl border border-slate-300 dark:border-white/15 bg-white/70 dark:bg-white/[0.04] hover:border-cyan-400 px-4 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Code2 className="h-4 w-4 text-amber-500" />
                  LeetCode Profile (Atharvghodake296)
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-xl border border-slate-300 dark:border-white/15 bg-white/70 dark:bg-white/[0.04] hover:border-blue-500 px-4 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Linkedin className="h-4 w-4 text-blue-500" />
                  LinkedIn Profile
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>

          {/* Repository Showcase */}
          <Reveal delay={0.08} className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-7 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-violet-600 dark:text-violet-400">
                <FolderGit2 className="h-4 w-4" />
                Repository Showcase
              </div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                {projects.length} Public Repositories
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {projects.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-100/70 dark:bg-white/[0.03] p-4 hover:border-blue-500/40 transition-all flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-blue-600 dark:text-cyan-400 truncate">
                        {repo.repoName}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-cyan-400 shrink-0 transition-colors" />
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                      {repo.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {repo.technologies.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-white/80 dark:bg-white/[0.05] border border-slate-200/80 dark:border-white/10 px-2 py-0.5 text-[10px] font-mono text-slate-700 dark:text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
