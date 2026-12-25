import React from 'react';
import {
  GraduationCap,
  MapPin,
  Calendar,
  Trophy,
  Award,
  BookOpen,
  Sparkles,
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { education, academicAchievements } from '../data/portfolioData';

export function Education() {
  return (
    <section id="education" className="py-20 sm:py-24 relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academics"
          title="Education & Academic Achievements"
          description="Academic foundation in Computer Engineering alongside verified school, junior college, and entrance examination milestones."
        />

        <div className="space-y-8">
          {/* Primary Highlight: Current College Education & 9.03 CGPA */}
          <Reveal className="relative rounded-3xl p-[1.5px] bg-gradient-to-br from-blue-500/70 via-violet-500/60 to-cyan-400/70 shadow-2xl shadow-blue-950/20">
            <div className="relative rounded-[calc(1.5rem-1.5px)] bg-white/95 dark:bg-slatecard/95 backdrop-blur-xl p-6 sm:p-9 overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-blue-500/15 blur-3xl"
              />

              <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
                <div className="flex items-start gap-4 sm:gap-5">
                  <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 flex items-center justify-center text-white shrink-0 shadow-lg shadow-blue-500/25">
                    <GraduationCap className="h-7 w-7" />
                  </div>
                  <div className="space-y-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-blue-700 dark:text-cyan-300">
                      <Sparkles className="h-3 w-3" />
                      Current Education
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white leading-snug">
                      {education.degree}
                    </h3>
                    <p className="text-base sm:text-lg font-medium text-slate-700 dark:text-slate-200">
                      {education.institution}
                    </p>
                    <div className="pt-1 flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-4 w-4 text-blue-500 dark:text-cyan-400" />
                        {education.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-violet-500" />
                        {education.location}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Most Prominent Statistic: 9.03 CGPA */}
                <div className="self-start lg:self-center shrink-0 rounded-2xl border border-blue-500/35 bg-gradient-to-br from-blue-500/15 via-violet-500/10 to-cyan-500/15 px-7 py-5 text-center backdrop-blur-md">
                  <div className="text-xs font-mono uppercase tracking-widest text-blue-700 dark:text-cyan-300">
                    Current CGPA
                  </div>
                  <div className="font-display text-4xl sm:text-5xl font-bold gradient-text mt-1 leading-none">
                    {education.cgpa}
                  </div>
                  <div className="mt-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    Out of 10.0 Scale
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Chronological Academic Milestones (10th, 12th, MHT-CET) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {academicAchievements.map((item, idx) => {
              const Icon =
                item.type === 'school'
                  ? Trophy
                  : item.type === 'exam'
                    ? Award
                    : BookOpen;

              return (
                <Reveal
                  key={item.id}
                  delay={idx * 0.07}
                  className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 border border-blue-500/25 flex items-center justify-center text-blue-600 dark:text-cyan-400">
                        <Icon className="h-5 w-5" />
                      </div>

                      <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        {item.year}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <div className="text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-cyan-400">
                        {item.level}
                      </div>
                      <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white leading-snug">
                        {item.institution}
                      </h4>
                    </div>

                    {item.badge && (
                      <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/35 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300">
                        {item.type === 'school' && <Trophy className="h-3.5 w-3.5" />}
                        <span>{item.badge}</span>
                      </div>
                    )}

                    {item.subtitle && (
                      <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                        {item.subtitle}
                      </p>
                    )}
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-white/[0.08] flex items-baseline justify-between gap-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {item.metricLabel}
                    </span>
                    <span className="font-display text-xl sm:text-2xl font-bold gradient-text">
                      {item.metricValue}
                    </span>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
