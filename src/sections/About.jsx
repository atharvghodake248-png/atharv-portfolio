import React from 'react';
import { CheckCircle2, MapPin, GraduationCap } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { aboutStats, aboutHighlights, personalInfo } from '../data/portfolioData';

export function About() {
  return (
    <section id="about" className="py-20 sm:py-24 relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering Intelligent Systems & Data-Driven Products"
          description="Third-year Computer Engineering student at Vishwakarma Institute of Technology, Pune, combining software engineering fundamentals with data analytics, ETL pipelines, and applied machine learning."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Narrative & Highlights */}
          <Reveal className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="h-4 w-4 text-blue-500 dark:text-cyan-400" />
                VIT Pune (2024–2028)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-violet-500" />
                {personalInfo.location}
              </span>
            </div>

            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              I am a third-year B.Tech Computer Engineering (Software Engineering) student at
              Vishwakarma Institute of Technology, Pune, maintaining a{' '}
              <span className="font-semibold text-slate-900 dark:text-white">9.03 CGPA</span>. My
              work spans full-stack software development, data analytics and visualization,
              data engineering and ETL fundamentals, and machine learning with NLP.
            </p>

            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              Through academic research and industry internships, I focus on building practical,
              reliable applications—from medical imaging AI platforms and RAG-powered research
              analyzers to interactive Power BI analytics dashboards.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {aboutHighlights.map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="h-4 w-4 text-blue-500 dark:text-cyan-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Statistics Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {aboutStats.map((stat, idx) => (
              <Reveal
                key={stat.label}
                delay={idx * 0.06}
                className="glass-card rounded-2xl p-6 hover:border-blue-500/40 transition-all group"
              >
                <div className="font-display text-3xl sm:text-4xl font-bold gradient-text">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
                  {stat.label}
                </div>
                <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {stat.sub}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
