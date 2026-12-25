import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SectionDivider } from './components/SectionDivider';
import { AchievementStrip } from './components/AchievementStrip';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Experience } from './sections/Experience';
import { Projects } from './sections/Projects';
import { CodingProfiles } from './sections/CodingProfiles';
import { Research } from './sections/Research';
import { Education } from './sections/Education';
import { Certifications } from './sections/Certifications';
import { CurrentlyLearning } from './sections/CurrentlyLearning';
import { Contact } from './sections/Contact';

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('atharv-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('atharv-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-obsidian dark:text-slate-100 transition-colors duration-300">
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main className="flex-1">
        <Hero />
        <AchievementStrip />
        <SectionDivider />
        <About />
        <SectionDivider />
        <Skills />
        <SectionDivider />
        <Experience />
        <SectionDivider />
        <Projects />
        <SectionDivider />
        <CodingProfiles />
        <SectionDivider />
        <Research />
        <SectionDivider />
        <Education />
        <SectionDivider />
        <Certifications />
        <SectionDivider />
        <CurrentlyLearning />
        <SectionDivider />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
