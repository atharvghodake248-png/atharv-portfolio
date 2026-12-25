import React from 'react';
import { Briefcase, Calendar } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { experiences } from '../data/portfolioData';

export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24 relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Internship & Industry Experience"
          description="Hands-on experience applying data analytics, NLP, and Python engineering to real-world workflows."
        />

        <div className="relative pl-6 sm:pl-8 border-l border-slate-200 dark:border-white/10 space-y-8">
          {experiences.map((exp, idx) => (
            <Reveal key={exp.id} delay={idx * 0.08} className="relative">
              {/* Timeline Node */}
              <span className="absolute -left-[31px] sm:-left-[39px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 ring-4 ring-slate-50 dark:ring-obsidian" />

              <div className="glass-card rounded-2xl p-6 sm:p-8 hover:border-blue-500/40 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-cyan-400 mb-1">
                      <Briefcase className="h-3.5 w-3.5" />
                      {exp.type}
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                      {exp.role}
                    </h3>
                    <p className="text-base font-medium text-slate-600 dark:text-slate-300">
                      {exp.company}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1.5 self-start sm:self-center rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.04] px-3.5 py-1.5 text-xs font-mono text-slate-700 dark:text-slate-300">
                    <Calendar className="h-3.5 w-3.5 text-violet-500" />
                    {exp.period}
                  </div>
                </div>

                <ul className="space-y-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 mb-5">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-blue-500 dark:bg-cyan-400 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-blue-500/20 bg-blue-500/10 px-2.5 py-1 text-xs font-mono text-blue-700 dark:text-cyan-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
