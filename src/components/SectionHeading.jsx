import React from 'react';
import { Reveal } from './Reveal';

export function SectionHeading({ eyebrow, title, description }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-3 py-1 text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-cyan-300 mb-3">
        <span className="h-1.5 w-1.5 rounded-full bg-blue-500 dark:bg-cyan-400" />
        {eyebrow}
      </div>
      <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          {description}
        </p>
      )}
    </Reveal>
  );
}
