import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { ThemeToggle } from './ThemeToggle';

const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Hackathons', href: '#hackathons' },
  { name: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    let frame = 0;
    const handleScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 20);
        const position = window.scrollY + window.innerHeight * 0.32;
        const sections = ['hero', 'about', 'skills', 'projects', 'education', 'hackathons', 'contact'];
        let active = 'hero';
        for (const id of sections) {
          const element = document.getElementById(id);
          if (element && element.offsetTop <= position) active = id;
        }
        setActiveSection(active);
        frame = 0;
      });
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', handleKey);
    };
  }, [mobileMenuOpen]);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${isScrolled
        ? 'bg-warm-50/90 dark:bg-[#151612]/90 backdrop-blur-xl shadow-sm border-b border-stone-200/80 dark:border-stone-800/80 py-3'
        : 'bg-transparent py-5'}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <a href="#hero" onClick={closeMenu} className="group flex items-center gap-2.5 text-stone-900 dark:text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cobalt-600 to-violetAccent-600 font-mono text-sm font-bold text-white shadow-sm transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105">AS</span>
            <span className="flex flex-col">
              <span className="font-extrabold tracking-tight group-hover:text-cobalt-600 dark:group-hover:text-cobalt-400">{PERSONAL_INFO.name}</span>
              <span className="text-[10px] font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">CSE · AI/ML</span>
            </span>
          </a>

          <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-1 rounded-full border border-stone-200/70 bg-white/65 p-1.5 backdrop-blur-md dark:border-stone-800/70 dark:bg-stone-900/55">
            {NAV_LINKS.map((link) => {
              const active = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  aria-current={active ? 'location' : undefined}
                  className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-colors duration-200 ${active
                    ? 'bg-cobalt-600 text-white shadow-sm'
                    : 'text-stone-600 hover:bg-stone-100 hover:text-stone-950 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-white'}`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          <div className="hidden xl:flex items-center gap-2">
            <a href={PERSONAL_INFO.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="rounded-full p-2 text-stone-600 transition-colors hover:bg-stone-100 hover:text-stone-950 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-white"><GithubIcon className="h-4 w-4" /></a>
            <a href={PERSONAL_INFO.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="rounded-full p-2 text-stone-600 transition-colors hover:bg-stone-100 hover:text-cobalt-700 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-cobalt-300"><LinkedinIcon className="h-4 w-4" /></a>
            <ThemeToggle />
            <a href="#contact" className="ml-1 inline-flex items-center gap-2 rounded-full bg-cobalt-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-cobalt-700"><Send className="h-3.5 w-3.5" /> Let’s Connect</a>
          </div>

          <div className="flex items-center gap-2 xl:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="rounded-xl border border-stone-200 bg-white/80 p-2.5 text-stone-700 shadow-sm transition-colors hover:border-cobalt-300 hover:text-cobalt-700 dark:border-stone-700 dark:bg-stone-900/80 dark:text-stone-200"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-x-0 top-full border-b border-stone-200 bg-warm-50/98 px-4 py-5 shadow-lg backdrop-blur-xl dark:border-stone-800 dark:bg-[#151612]/98 xl:hidden"
          >
            <nav aria-label="Mobile navigation" className="mx-auto flex max-w-7xl flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const active = activeSection === link.href.slice(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={closeMenu}
                    aria-current={active ? 'location' : undefined}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${active
                      ? 'bg-cobalt-50 text-cobalt-700 dark:bg-cobalt-950/50 dark:text-cobalt-300'
                      : 'text-stone-700 hover:bg-stone-100 dark:text-stone-200 dark:hover:bg-stone-800'}`}
                  >
                    {link.name}<span className="font-mono text-xs text-stone-400">↗</span>
                  </a>
                );
              })}
              <div className="mt-3 flex items-center justify-between border-t border-stone-200 pt-4 dark:border-stone-800">
                <div className="flex items-center gap-2">
                  <a href={PERSONAL_INFO.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="rounded-lg border border-stone-200 p-2.5 text-stone-700 dark:border-stone-700 dark:text-stone-200"><GithubIcon className="h-4 w-4" /></a>
                  <a href={PERSONAL_INFO.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="rounded-lg border border-stone-200 p-2.5 text-stone-700 dark:border-stone-700 dark:text-stone-200"><LinkedinIcon className="h-4 w-4" /></a>
                </div>
                <a href="#contact" onClick={closeMenu} className="rounded-full bg-cobalt-600 px-4 py-2.5 text-xs font-bold text-white">Get in touch</a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
