import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import profileImage from '../assets/profile.webp';

export function ProfilePhoto() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-72 sm:w-80 lg:w-[23rem] group"
    >
      {/* Soft Ambient Glow Behind Portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[2.25rem] bg-gradient-to-tr from-blue-600/25 via-violet-600/20 to-cyan-500/20 blur-2xl opacity-75 group-hover:opacity-95 transition-opacity duration-500"
      />

      {/* Subtle Blue/Violet Gradient Border */}
      <div className="relative rounded-[2rem] p-[2px] bg-gradient-to-br from-blue-500/80 via-violet-500/75 to-cyan-400/70 shadow-2xl shadow-blue-950/30">
        <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-[calc(2rem-2px)] bg-charcoal">
          <img
            src={profileImage}
            alt="Atharv Mangesh Ghodake"
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover object-[50%_14%] transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />

          {/* Subtle Bottom Vignette for Natural Dark Integration */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-obsidian/75 via-obsidian/20 to-transparent"
          />
        </div>
      </div>
    </motion.div>
  );
}
