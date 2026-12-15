import React from 'react';
import { ArrowUpRight, ArrowUp, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { PERSONAL_INFO } from '../../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-stone-200/80 bg-[#F7F6F2] py-16 text-stone-600 dark:border-stone-800 dark:bg-[#080C14] dark:text-stone-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-stone-200 pb-12 dark:border-stone-800 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-3xl">
            <p className="mb-5 font-mono text-[11px] font-semibold uppercase tracking-[.24em] text-cobalt-700 dark:text-cobalt-300">A note to the curious</p>
            <h2 className="text-balance text-4xl font-extrabold tracking-[-.05em] text-stone-950 dark:text-white sm:text-5xl md:text-6xl">
              Build with curiosity.<br />
              <span className="text-cobalt-600 dark:text-cobalt-400">Ship with care.</span>
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-stone-600 dark:text-stone-400">
              Learning by building, exploring intelligent systems, and turning thoughtful ideas into useful software.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a href={PERSONAL_INFO.socials.github} target="_blank" rel="noopener noreferrer" className="footer-link"><GithubIcon className="h-4 w-4" /><span>GitHub</span><ArrowUpRight className="h-3.5 w-3.5" /></a>
            <a href={PERSONAL_INFO.socials.linkedin} target="_blank" rel="noopener noreferrer" className="footer-link"><LinkedinIcon className="h-4 w-4" /><span>LinkedIn</span><ArrowUpRight className="h-3.5 w-3.5" /></a>
            <a href={`mailto:${PERSONAL_INFO.socials.email}`} className="footer-link"><Mail className="h-4 w-4" /><span>Email</span><ArrowUpRight className="h-3.5 w-3.5" /></a>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-7 text-xs sm:flex-row sm:items-center sm:justify-between">
          <a href="#hero" className="inline-flex items-center gap-2 font-semibold text-stone-900 transition-colors hover:text-cobalt-700 dark:text-white dark:hover:text-cobalt-300">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cobalt-600 font-mono text-xs font-bold text-white">AS</span>
            {PERSONAL_INFO.name}
          </a>
          <p className="font-mono text-[10px] uppercase tracking-[.14em]">© {year} {PERSONAL_INFO.name}. All rights reserved.</p>
          <a href="#hero" className="inline-flex items-center gap-2 text-stone-500 transition-colors hover:text-cobalt-700 dark:text-stone-400 dark:hover:text-cobalt-300"><ArrowUp className="h-3.5 w-3.5" /> Back to top</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
