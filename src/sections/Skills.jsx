import React from 'react';
import {
  Code2,
  Layout,
  BarChart3,
  Server,
  HardDrive,
  BrainCircuit,
  Database,
  Wrench,
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { skillCategories } from '../data/portfolioData';

const iconMap = {
  Code2,
  Layout,
  BarChart3,
  Server,
  HardDrive,
  BrainCircuit,
  Database,
  Wrench,
};

export function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24 relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Core Stack & Engineering Capabilities"
          description="Languages, frameworks, databases, analytics tools, and machine learning libraries I use to build end-to-end systems."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skillCategories.map((category, idx) => {
            const Icon = iconMap[category.icon] || Code2;
            return (
              <Reveal
                key={category.id}
                delay={idx * 0.04}
                className="glass-card glass-card-hover rounded-2xl p-6 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`h-10 w-10 rounded-xl bg-gradient-to-br ${category.accent} p-2.5 text-white shadow-md shrink-0`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-base sm:text-lg font-semibold text-slate-900 dark:text-white">
                      {category.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 group-hover:border-blue-500/30 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
