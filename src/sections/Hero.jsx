import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Mail,
  Github,
  Linkedin,
  Code2,
  MapPin,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { ProfilePhoto } from '../components/ProfilePhoto';

const animatedRoles = personalInfo.roles;

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % animatedRoles.length);
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-20 overflow-hidden"
    >
      {/* Subtle Ambient Background */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-70" />
      <div className="pointer-events-none absolute -top-36 -left-36 h-[28rem] w-[28rem] rounded-full bg-blue-600/15 blur-3xl animate-pulse-slow" />
      <div className="pointer-events-none absolute top-1/4 -right-36 h-[28rem] w-[28rem] rounded-full bg-violet-600/15 blur-3xl animate-pulse-slow" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Academic & Location Badge */}
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2.5 rounded-full border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
              </span>
              <span>{personalInfo.statusBadge}</span>
              <span className="hidden sm:inline text-slate-400">·</span>
              <span className="hidden sm:inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                <MapPin className="h-3 w-3 text-blue-500 dark:text-cyan-400" />
                Pune, India
              </span>
            </div>

            {/* Name & Core Identity */}
            <div className="space-y-3">
              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
                <span className="block text-sm sm:text-base font-mono font-medium uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400 mb-2">
                  Hello, I&apos;m
                </span>
                <span className="gradient-text">ATHARV MANGESH GHODAKE</span>
              </h1>

              <p className="font-display text-sm sm:text-base lg:text-lg font-semibold tracking-wide text-slate-700 dark:text-slate-200">
                {personalInfo.headline}
              </p>

              {/* Animated Professional Role */}
              <div className="flex items-center justify-center lg:justify-start gap-2.5 pt-1 min-h-[2.25rem]">
                <span className="text-xs sm:text-sm font-mono text-blue-500 dark:text-cyan-400">
                  &gt;_
                </span>
                <div className="relative h-7 overflow-hidden flex items-center">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={animatedRoles[roleIndex]}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.28 }}
                      className="font-mono text-sm sm:text-base font-semibold text-blue-600 dark:text-cyan-400"
                    >
                      {animatedRoles[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            <p className="max-w-xl mx-auto lg:mx-0 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              {personalInfo.intro}
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 hover:brightness-110 hover:-translate-y-0.5 transition-all"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={personalInfo.resumePath}
                download="Atharv_Mangesh_Ghodake_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-white/15 bg-white/85 dark:bg-white/[0.04] px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-blue-500/50 hover:bg-slate-100 dark:hover:bg-white/[0.08] hover:-translate-y-0.5 transition-all"
              >
                <Download className="h-4 w-4 text-blue-500 dark:text-cyan-400" />
                Download Resume
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-white/15 bg-transparent px-5 py-3 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-violet-500/50 hover:-translate-y-0.5 transition-all"
              >
                <Mail className="h-4 w-4" />
                Contact Me
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex items-center justify-center lg:justify-start gap-3 pt-2">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mr-1">
                Connect
              </span>
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 rounded-xl glass-card glass-card-hover text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-cyan-400"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-xl glass-card glass-card-hover text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-cyan-400"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href={personalInfo.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode Profile"
                className="p-2.5 rounded-xl glass-card glass-card-hover text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-cyan-400"
              >
                <Code2 className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Right Profile Photo Area */}
          <div className="lg:col-span-5 flex justify-center">
            <ProfilePhoto />
          </div>
        </div>
      </div>
    </section>
  );
}
