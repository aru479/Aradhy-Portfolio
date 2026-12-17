import React from 'react';
import { ArrowUpRight, ArrowUp, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { PERSONAL_INFO } from '../../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-stone-200/80 bg-[#F1F3F7] py-16 text-stone-600 dark:border-stone-800 dark:bg-[#090D15] dark:text-stone-400">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-10 border-b border-stone-200 pb-12 dark:border-stone-800 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-3xl">
            <p className="mb-5 font-mono text-[10px] font-bold uppercase tracking-[.2em] text-[#315BDC] dark:text-[#91a8ff]">The next build starts somewhere</p>
            <h2 className="text-balance text-4xl font-extrabold tracking-[-.06em] text-stone-950 dark:text-white sm:text-5xl md:text-6xl">
              Have an idea?<br /><span className="text-[#315BDC] dark:text-[#91a8ff]">Let's make it real.</span>
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-stone-600 dark:text-stone-400">Open to learning opportunities, thoughtful conversations and building useful things with good people.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a href={PERSONAL_INFO.socials.github} target="_blank" rel="noopener noreferrer" className="footer-link"><GithubIcon className="h-4 w-4" /><span>GitHub</span><ArrowUpRight className="h-3.5 w-3.5" /></a>
            <a href={PERSONAL_INFO.socials.linkedin} target="_blank" rel="noopener noreferrer" className="footer-link"><LinkedinIcon className="h-4 w-4" /><span>LinkedIn</span><ArrowUpRight className="h-3.5 w-3.5" /></a>
            <a href={`mailto:${PERSONAL_INFO.socials.email}`} className="footer-link"><Mail className="h-4 w-4" /><span>Email</span><ArrowUpRight className="h-3.5 w-3.5" /></a>
          </div>
        </div>
        <div className="flex flex-col gap-4 pt-7 text-xs sm:flex-row sm:items-center sm:justify-between">
          <a href="#hero" className="inline-flex items-center gap-2 font-semibold text-stone-900 transition-colors hover:text-[#315BDC] dark:text-white dark:hover:text-[#91a8ff]">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#315BDC] font-mono text-xs font-bold text-white">AS</span>{PERSONAL_INFO.name}
          </a>
          <p className="font-mono text-[9px] uppercase tracking-[.14em]">© {year} {PERSONAL_INFO.name}. All rights reserved.</p>
          <a href="#hero" className="inline-flex items-center gap-2 text-stone-500 transition-colors hover:text-[#315BDC] dark:text-stone-400 dark:hover:text-[#91a8ff]"><ArrowUp className="h-3.5 w-3.5" /> Back to top</a>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
