import React, { Suspense, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Terminal, Code2, Cpu, Brain, ChevronDown } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../common/Icons';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { Scene3D } from './Scene3D';
import engineeringSvg from '../../assets/engineering_schematic.svg';

export function Hero() {
  // Pre-calculate headline length for animation delays
  const headlineLength = useMemo(() => PERSONAL_INFO.headline.length, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-16 md:pt-36 md:pb-24 flex items-center justify-center overflow-hidden bg-grid-pattern"
    >
      {/* Soft gradient ambient glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-tr from-cobalt-500/15 via-violetAccent-500/10 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-cobalt-400/10 rounded-full blur-2xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left z-10">
            
            {/* Mission & Passion Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-xs font-semibold bg-white dark:bg-stone-900 border border-cobalt-200/80 dark:border-stone-800 shadow-xs mb-7 text-stone-700 dark:text-stone-300"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cobalt-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cobalt-600 dark:bg-cobalt-400" />
              </span>
              <span className="font-mono text-[11px] tracking-wider uppercase font-bold text-cobalt-700 dark:text-cobalt-300">
                {PERSONAL_INFO.badge}
              </span>
            </motion.div>

            {/* Main Name & Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <span className="text-sm font-bold uppercase tracking-widest text-cobalt-600 dark:text-cobalt-400 font-mono mb-2.5 block">
                Engineering & Intelligence
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-stone-900 dark:text-white leading-[1.12]">
                Hi, I'm{' '}
                <span className="bg-gradient-to-r from-cobalt-600 via-cobalt-700 to-violetAccent-600 dark:from-cobalt-400 dark:via-cobalt-300 dark:to-violetAccent-400 bg-clip-text text-transparent">
                  {PERSONAL_INFO.name}
                </span>
              </h1>
            </motion.div>

            {/* Headline with per‑letter reveal */}
            <p className="mt-5 sm:mt-6 text-lg sm:text-xl font-medium text-stone-700 dark:text-stone-200 leading-snug max-w-2xl">
              {PERSONAL_INFO.headline.split('').map((char, i) => (
                <span
                  key={i}
                  className="letter"
                  style={{ '--i': i } as React.CSSProperties}
                >
                  {char}
                </span>
              ))}
            </p>

            {/* Sub‑headline appears after headline */}
            <p
              className="mt-4 sm:mt-5 text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed max-w-xl animate-fade-up is-visible"
              style={{ transitionDelay: `${headlineLength * 0.05 + 0.2}s` }}
            >
              {PERSONAL_INFO.subHeadline}
            </p>

            {/* CTA buttons appear last */}
            <div
              className="mt-9 sm:mt-10 flex flex-wrap items-center gap-4 animate-fade-up is-visible"
              style={{ transitionDelay: `${headlineLength * 0.05 + 0.4}s` }}
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold bg-cobalt-600 hover:bg-cobalt-700 active:bg-cobalt-800 text-white shadow-md hover:shadow-cobalt-glow transition-all duration-200 group"
              >
                <span>Explore Featured Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full text-sm font-semibold border border-stone-300 dark:border-stone-700 hover:border-stone-400 dark:hover:border-stone-600 bg-white/70 dark:bg-stone-900/70 text-stone-800 dark:text-stone-200 hover:bg-stone-50 dark:hover:bg-stone-800 transition-all duration-200 shadow-xs"
              >
                <span>Get in Touch</span>
              </a>

              {/* Verified External Social Links */}
              <div className="flex items-center gap-2 pl-1">
                <a
                  href={PERSONAL_INFO.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Aradhy Singhal GitHub"
                  className="p-3 rounded-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:text-black dark:hover:text-white hover:border-stone-400 dark:hover:border-stone-600 hover:scale-105 transition-all shadow-xs"
                  title="View GitHub (@aru479)"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>

                <a
                  href={PERSONAL_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Aradhy Singhal LinkedIn"
                  className="p-3 rounded-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:text-cobalt-600 dark:hover:text-cobalt-400 hover:border-cobalt-300 dark:hover:border-cobalt-700 hover:scale-105 transition-all shadow-xs"
                  title="Connect on LinkedIn"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Meaningful Professional Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-11 sm:mt-12 pt-7 border-t border-stone-200/80 dark:border-stone-800/80 grid grid-cols-1 sm:grid-cols-3 gap-3.5 w-full max-w-2xl"
            >
              {PERSONAL_INFO.highlights.map((highlight) => (
                <div
                  key={highlight.title}
                  className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/80 dark:bg-stone-900/60 border border-stone-200/80 dark:border-stone-800/80 shadow-xs backdrop-blur-xs hover:border-cobalt-300 dark:hover:border-cobalt-700 transition-colors"
                >
                  <div className="p-2 rounded-xl bg-cobalt-50 dark:bg-cobalt-950/80 text-cobalt-600 dark:text-cobalt-400 shrink-0 mt-0.5">
                    {highlight.icon === 'Brain' && <Brain className="w-4 h-4" />}
                    {highlight.icon === 'Code2' && <Code2 className="w-4 h-4" />}
                    {highlight.icon === 'Cpu' && <Cpu className="w-4 h-4" />}
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs sm:text-sm font-bold text-stone-900 dark:text-white leading-tight">
                      {highlight.title}
                    </span>
                    <span className="text-[11px] text-stone-500 dark:text-stone-400 font-medium mt-1 truncate">
                      {highlight.subtitle}
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Hero: 3D Scene + Engineering SVG */}
          <div className="lg:col-span-5 relative w-full flex items-center justify-center">
            {/* Engineering schematic as a subtle background */}
            <img
              src={engineeringSvg}
              alt="Engineering schematic"
              className="absolute inset-0 w-full h-full object-contain pointer-events-none opacity-20"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="w-full h-[400px] sm:h-[460px] lg:h-[520px] rounded-3xl bg-gradient-to-b from-white/90 to-stone-50/70 dark:from-stone-900/90 dark:to-[#0E131F]/90 border border-stone-200/90 dark:border-stone-800/90 shadow-xl overflow-hidden relative backdrop-blur-sm"
            >
              {/* Interactive Three.js 3D Canvas with Fallback */}
              <Suspense
                fallback={
                  <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-stone-400">
                    <Cpu className="w-10 h-10 animate-spin text-cobalt-500" />
                    <span className="text-xs font-mono">Initializing 3D Neural Scene...</span>
                  </div>
                }
              >
                <Scene3D />
              </Suspense>

              {/* Floating Engineering Micro‑Badge */}
              <div className="absolute top-4 left-4 pointer-events-none">
                <div className="px-3 py-1.5 rounded-xl bg-white/80 dark:bg-stone-950/80 backdrop-blur-md border border-stone-200 dark:border-stone-800 text-stone-800 dark:text-stone-200 text-xs font-mono flex items-center gap-2 shadow-xs">
                  <Terminal className="w-3.5 h-3.5 text-cobalt-600 dark:text-cobalt-400" />
                  <span>python -m ai_inference</span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-12 flex justify-center"
        >
          <a
            href="#about"
            className="flex flex-col items-center gap-1.5 text-xs text-stone-400 hover:text-cobalt-600 dark:hover:text-cobalt-400 transition-colors"
          >
            <span className="font-mono text-[11px] tracking-wider uppercase">Scroll to Explore</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;
