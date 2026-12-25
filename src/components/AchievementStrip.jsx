import React, { useState, useEffect, useRef } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { GraduationCap, Briefcase, FolderGit2, BookOpen } from 'lucide-react';
import { achievementStrip } from '../data/portfolioData';
import { Reveal } from './Reveal';

const iconMap = {
  cgpa: GraduationCap,
  internships: Briefcase,
  projects: FolderGit2,
  ieee: BookOpen,
};

function AnimatedCounter({ target, decimals = 0 }) {
  const [displayValue, setDisplayValue] = useState(
    decimals > 0 ? target.toFixed(decimals) : String(target)
  );
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const shouldReduceMotion = useReducedMotion();
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || hasAnimated.current || shouldReduceMotion) return;
    hasAnimated.current = true;

    const duration = 900;
    const startTime = performance.now();

    let rafId;
    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      setDisplayValue(decimals > 0 ? current.toFixed(decimals) : String(Math.round(current)));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplayValue(decimals > 0 ? target.toFixed(decimals) : String(target));
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, decimals, shouldReduceMotion]);

  return <span ref={ref}>{displayValue}</span>;
}

export function AchievementStrip() {
  return (
    <section aria-label="Key Academic and Engineering Highlights" className="py-10 sm:py-12 relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {achievementStrip.map((item, idx) => {
            const Icon = iconMap[item.id] || GraduationCap;
            return (
              <Reveal
                key={item.id}
                delay={idx * 0.06}
                className="glass-card glass-card-hover rounded-2xl p-5 sm:p-6 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 border border-blue-500/25 flex items-center justify-center text-blue-600 dark:text-cyan-400">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <div>
                  <div className="font-display text-3xl sm:text-4xl font-bold gradient-text">
                    <AnimatedCounter target={item.numericValue} decimals={item.decimals} />
                  </div>
                  <div className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-white">
                    {item.label}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {item.sub}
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
