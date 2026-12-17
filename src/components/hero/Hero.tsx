import React from 'react';
import { ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../common/Icons';
import { PERSONAL_INFO } from '../../data/portfolioData';

export function Hero() {
  return (
    <section id="hero" className="editorial-hero relative overflow-hidden">
      <div className="hero-grid-lines" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 pb-20 pt-32 sm:px-8 lg:px-10 lg:pb-28 lg:pt-40">
        <div className="hero-kicker mb-9 flex items-center gap-3">
          <span className="hero-kicker-dot" />
          <span>INDEPENDENTLY CURIOUS. INTENTIONALLY BUILT.</span>
          <span className="hero-kicker-rule" />
          <span className="hidden sm:inline">PORTFOLIO / 2026</span>
        </div>
        <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_.75fr] lg:gap-12">
          <div className="relative z-10">
            <p className="mb-5 text-xs font-bold uppercase tracking-[.2em] text-cobalt-700 dark:text-cobalt-300">Hello, I'm Aradhy Singhal</p>
            <h1 className="editorial-title">I build things<br /><span>that make sense.</span></h1>
            <p className="mt-8 max-w-2xl text-base leading-8 text-stone-600 dark:text-stone-300 sm:text-lg">
              A B.Tech CSE student exploring AI/ML, software engineering and the space where thoughtful ideas become useful products.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#projects" className="editorial-primary">Explore selected work <ArrowUpRight size={16} /></a>
              <a href="#contact" className="editorial-secondary">Start a conversation <ArrowDownRight size={16} /></a>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-semibold text-stone-500 dark:text-stone-400">
              <a href={PERSONAL_INFO.socials.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-cobalt-700 dark:hover:text-cobalt-300"><GithubIcon className="h-[15px] w-[15px]" /> GitHub <ArrowUpRight size={12} /></a>
              <a href={PERSONAL_INFO.socials.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-cobalt-700 dark:hover:text-cobalt-300"><LinkedinIcon className="h-[15px] w-[15px]" /> LinkedIn <ArrowUpRight size={12} /></a>
              <span className="h-1 w-1 rounded-full bg-stone-300 dark:bg-stone-700" />
              <span className="inline-flex items-center gap-2"><Sparkles size={14} className="text-cobalt-600" /> Always learning by building</span>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[440px]">
            <div className="portrait-frame">
              <div className="portrait-frame-top"><span>FIG. 01</span><span>THE BUILDER</span></div>
              <div className="portrait-art" role="img" aria-label="Abstract cobalt editorial artwork representing a digital engineering blueprint">
                <div className="portrait-art-grid" />
                <div className="portrait-art-ring portrait-art-ring-one" />
                <div className="portrait-art-ring portrait-art-ring-two" />
                <div className="portrait-art-cross portrait-art-cross-one" />
                <div className="portrait-art-cross portrait-art-cross-two" />
                <div className="portrait-art-core"><span>AS</span></div>
                <span className="portrait-art-coord portrait-art-coord-a">28° 59' N</span>
                <span className="portrait-art-coord portrait-art-coord-b">77° 01' E</span>
                <span className="portrait-art-label">THOUGHT / FORM / FUNCTION</span>
              </div>
              <div className="portrait-caption">
                <div><span>ARADHY SINGHAL</span><strong>Student · Developer · Builder</strong></div>
                <span className="portrait-stamp">AS / 26</span>
              </div>
            </div>
            <div className="portrait-side-note" aria-hidden="true">IDEAS INTO IMPLEMENTATION <span>↙</span></div>
            <div className="portrait-index" aria-hidden="true">01—04</div>
          </div>
        </div>
        <div className="hero-bottomline mt-20 flex flex-col gap-4 border-t border-stone-200/80 pt-5 dark:border-stone-800 sm:flex-row sm:items-center sm:justify-between">
          <span>BASED IN INDIA · OPEN TO LEARNING & COLLABORATION</span>
          <a href="#about" className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[.16em] text-stone-500 transition-colors hover:text-cobalt-700 dark:text-stone-400 dark:hover:text-cobalt-300">Scroll to discover <ArrowDownRight size={15} /></a>
        </div>
      </div>
    </section>
  );
}
export default Hero;
