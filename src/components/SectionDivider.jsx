import React from 'react';

export function SectionDivider() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8" aria-hidden="true">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-300/80 dark:via-white/10 to-transparent" />
    </div>
  );
}
