import React from 'react';
import { Compass } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { currentlyLearning } from '../data/portfolioData';

export function CurrentlyLearning() {
  return (
    <section id="learning" className="py-20 sm:py-24 relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Continuous Growth"
          title="Currently Learning"
          description="Active areas of focus as I deepen my software engineering, algorithmic, and data engineering foundations."
        />

        <div className="relative pl-6 sm:pl-8 border-l border-slate-200 dark:border-white/10 space-y-4">
          {currentlyLearning.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.05} className="relative">
              <span className="absolute -left-[31px] sm:-left-[39px] top-5 flex h-3 w-3 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-violet-500 ring-4 ring-slate-50 dark:ring-obsidian" />

              <div className="glass-card glass-card-hover rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div className="flex items-start sm:items-center gap-3">
                  <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 border border-blue-500/25 flex items-center justify-center text-blue-600 dark:text-cyan-400 shrink-0">
                    <Compass className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-display text-base sm:text-lg font-semibold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                      {item.focus}
                    </p>
                  </div>
                </div>

                <span className="self-start sm:self-center rounded-full border border-blue-500/25 bg-blue-500/10 px-3 py-1 text-[11px] font-mono text-blue-700 dark:text-cyan-300 shrink-0">
                  In Progress
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
