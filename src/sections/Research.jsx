import React from 'react';
import { BookOpen, Calendar, Users, ExternalLink, Link2, Hash } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { researchItems } from '../data/portfolioData';

export function Research() {
  return (
    <section id="research" className="py-20 sm:py-24 relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Research & Publications"
          title="Published IEEE Conference Research"
          description="Peer-reviewed research applying Big Data analytics and Power BI to clinical risk prediction."
        />

        <div className="space-y-6">
          {researchItems.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={idx * 0.08}
              className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 border-blue-500/25 dark:border-blue-400/20 relative overflow-hidden"
            >
              <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

              <div className="relative space-y-5">
                {/* Top Badges & Metadata */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/35 bg-gradient-to-r from-blue-500/15 to-cyan-500/15 px-3.5 py-1 text-xs font-mono font-semibold text-blue-700 dark:text-cyan-300">
                    <BookOpen className="h-3.5 w-3.5" />
                    {item.badge}
                  </span>

                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-600 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-violet-500" />
                      {item.publicationDate}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.04] px-2.5 py-1">
                      <Hash className="h-3 w-3 text-cyan-500" />
                      Semantic Scholar Corpus ID: {item.corpusId}
                    </span>
                  </div>
                </div>

                {/* Title & Conference */}
                <div className="space-y-2">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base font-medium text-blue-600 dark:text-cyan-400">
                    {item.conference}
                  </p>
                </div>

                {/* Authors */}
                <div className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                  <Users className="h-4 w-4 text-violet-500 shrink-0 mt-1" />
                  <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 leading-relaxed">
                    <span className="font-medium text-slate-500 dark:text-slate-400 mr-1">
                      Authors:
                    </span>
                    {item.authors.map((author, aIdx) => {
                      const isHighlighted = author === item.highlightedAuthor;
                      return (
                        <span key={author}>
                          <span
                            className={
                              isHighlighted
                                ? 'font-semibold text-slate-900 dark:text-white bg-blue-500/15 dark:bg-cyan-500/15 border border-blue-500/30 dark:border-cyan-400/30 rounded-md px-2 py-0.5'
                                : ''
                            }
                          >
                            {author}
                          </span>
                          {aIdx < item.authors.length - 1 && (
                            <span className="text-slate-400">,</span>
                          )}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Research Summary */}
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.04] px-2.5 py-1 text-xs font-mono text-slate-700 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200/80 dark:border-white/[0.08]">
                  <a
                    href={item.doiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-md shadow-blue-500/20 hover:brightness-110 transition-all"
                  >
                    <ExternalLink className="h-4 w-4" />
                    View Publication
                  </a>

                  <a
                    href={item.doiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-white/15 bg-white/80 dark:bg-white/[0.04] px-4 py-2.5 text-xs sm:text-sm font-mono text-slate-800 dark:text-slate-200 hover:border-cyan-400 transition-colors"
                  >
                    <Link2 className="h-4 w-4 text-blue-500 dark:text-cyan-400" />
                    DOI: {item.doi}
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
