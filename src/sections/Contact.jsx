import React from 'react';
import {
  Mail,
  Github,
  Linkedin,
  Code2,
  ArrowUpRight,
  MapPin,
  Download,
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { personalInfo } from '../data/portfolioData';

const contactCards = [
  {
    label: 'Email',
    value: personalInfo.email,
    href: personalInfo.socials.email,
    icon: Mail,
    external: false,
    accent: 'from-blue-500 to-cyan-400',
  },
  {
    label: 'LinkedIn',
    value: 'atharv-ghodake',
    href: personalInfo.socials.linkedin,
    icon: Linkedin,
    external: true,
    accent: 'from-blue-600 to-indigo-500',
  },
  {
    label: 'GitHub',
    value: 'atharvghodake248-png',
    href: personalInfo.socials.github,
    icon: Github,
    external: true,
    accent: 'from-violet-500 to-blue-500',
  },
  {
    label: 'LeetCode',
    value: 'Atharvghodake296',
    href: personalInfo.socials.leetcode,
    icon: Code2,
    external: true,
    accent: 'from-cyan-500 to-violet-500',
  },
];

export function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-24 relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Connect"
          description="Open to discussing software engineering, data analytics, data engineering, and AI/ML opportunities."
        />

        <Reveal className="glass-card rounded-3xl p-6 sm:p-10 relative overflow-hidden">
          <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-blue-500/15 blur-3xl" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                <MapPin className="h-4 w-4 text-cyan-500" />
                {personalInfo.location}
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Interested in collaborating or hiring?
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Reach out directly by email, connect on LinkedIn, inspect my repositories on GitHub, or download my resume.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={personalInfo.socials.email}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 hover:brightness-110 transition-all"
                >
                  <Mail className="h-4 w-4" />
                  Email Me
                </a>

                <a
                  href={personalInfo.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-white/15 bg-white/80 dark:bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-blue-500/50 transition-all"
                >
                  <Linkedin className="h-4 w-4 text-blue-500" />
                  Connect on LinkedIn
                </a>

                <a
                  href={personalInfo.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-white/15 bg-white/80 dark:bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-violet-500/50 transition-all"
                >
                  <Github className="h-4 w-4" />
                  View GitHub
                </a>

                <a
                  href={personalInfo.resumePath}
                  download="Atharv_Mangesh_Ghodake_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-white/15 bg-transparent px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-cyan-400 transition-all"
                >
                  <Download className="h-4 w-4 text-cyan-500" />
                  Download Resume
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactCards.map((card) => {
                const Icon = card.icon;
                return (
                  <a
                    key={card.label}
                    href={card.href}
                    target={card.external ? '_blank' : undefined}
                    rel={card.external ? 'noopener noreferrer' : undefined}
                    className="group rounded-2xl border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] p-5 hover:border-blue-500/50 transition-all flex items-start justify-between gap-3"
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div
                        className={`h-10 w-10 rounded-xl bg-gradient-to-br ${card.accent} p-2.5 text-white shrink-0`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          {card.label}
                        </div>
                        <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-white truncate">
                          {card.value}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-blue-500 dark:group-hover:text-cyan-400 shrink-0 transition-colors" />
                  </a>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
