import React, { useState, useEffect, Suspense, lazy } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PERSONAL_INFO } from '../../data/portfolioData';

const Scene3D = lazy(() => import('./Scene3D'));

const signalNotes = [
  { label: '01 · MICROGRID', text: 'Forecast demand. Test a dispatch decision.', link: '#projects' },
  { label: '02 · ROAMNET', text: 'Queue a message. Explore store-and-forward.', link: '#projects' },
  { label: '03 · MY METHOD', text: 'Prototype the idea. Label what is still a question.', link: '#about' },
];

function RevealLine({ text, start = 0 }: { text: string; start?: number }) {
  return <span className="hero-title-line" aria-hidden="true">{Array.from(text).map((character, index) => <span key={index} className="hero-letter" style={{ animationDelay: `${start + index * 22}ms` }}>{character === ' ' ? '\u00a0' : character}</span>)}</span>;
}

export function Hero() {
  const [sceneReady, setSceneReady] = useState(false);
  const [signalIndex, setSignalIndex] = useState(0);
  useEffect(() => {
    if (!window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)').matches) return;
    const timer = window.setTimeout(() => setSceneReady(true), 650);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setSignalIndex((index) => (index + 1) % signalNotes.length), 4200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="relative isolate min-h-[min(900px,100svh)] overflow-hidden bg-grid-pattern pt-28 pb-16 md:pt-32 md:pb-20">
      <div className="hero-ambient hero-ambient-one" aria-hidden="true" />
      <div className="hero-ambient hero-ambient-two" aria-hidden="true" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="hero-copy lg:col-span-7">
            <div className="hero-eyebrow"><span className="hero-eyebrow-dot" /><span>ARADHY SINGHAL <span className="text-stone-300">/</span> FIELD NOTES FOR BUILDING</span></div>
            <p className="mt-7 font-mono text-xs font-bold uppercase tracking-[.22em] text-cobalt-700 dark:text-cobalt-300">B.Tech CSE (AI/ML) · Student Builder</p>
            <h1 aria-label="I follow the question. Then make it work." className="hero-title mt-4 text-[clamp(2.7rem,5.8vw,5.4rem)] font-extrabold tracking-[-.055em] text-stone-950 dark:text-white">
              <span className="hero-title-dark"><RevealLine text="I follow the question." /></span>
              <span className="hero-title-accent"><RevealLine text="Then make it work." start={430} /></span>
            </h1>
            <p className="hero-role mt-6 max-w-2xl text-lg font-semibold leading-snug text-stone-700 dark:text-stone-200 sm:text-xl">{PERSONAL_INFO.headline}</p>
            <p className="hero-subtitle mt-4 max-w-xl text-sm leading-7 text-stone-600 dark:text-stone-400">A microgrid dashboard taught me to think in forecasts and trade-offs. ROAMNET made me curious about messages that need to travel without a network. I’m here to keep following questions like those.</p>
            <div className="hero-actions mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-cobalt-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-cobalt-600/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-cobalt-700 hover:shadow-xl">Explore my work <span aria-hidden="true">↗</span></a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white/80 px-5 py-3.5 text-sm font-semibold text-stone-800 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-cobalt-300 hover:text-cobalt-700 dark:border-stone-700 dark:bg-stone-900/70 dark:text-stone-100 dark:hover:border-cobalt-700">Let’s connect <span aria-hidden="true">↘</span></a>
            </div>
            <div className="hero-socials mt-7 flex items-center gap-3">
              <a href={PERSONAL_INFO.socials.github} target="_blank" rel="noopener noreferrer" aria-label="Open GitHub profile" className="hero-social-link">GitHub ↗</a>
              <span className="h-1 w-1 rounded-full bg-stone-300 dark:bg-stone-700" />
              <a href={PERSONAL_INFO.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Open LinkedIn profile" className="hero-social-link">LinkedIn ↗</a>
            </div>
            <div className="mt-11 grid max-w-xl grid-cols-1 gap-3 border-t border-stone-200/80 pt-6 dark:border-stone-800 sm:grid-cols-3">
              <div className="hero-proof-item"><span className="text-cobalt-600">◎</span><span>AI / ML exploration</span></div>
              <div className="hero-proof-item"><span className="text-cobalt-600">⌘</span><span>Software projects</span></div>
              <div className="hero-proof-item"><span className="text-cobalt-600">✳</span><span>Hackathon builds</span></div>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="hero-visual-panel">
              <svg className="hero-schematic" viewBox="0 0 640 560" fill="none" role="img" aria-label="Engineering schematic with connected signal paths and system nodes">
                <defs>
                  <pattern id="hero-grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" stroke="#94A3B8" strokeOpacity=".18" /></pattern>
                  <radialGradient id="hero-core-glow"><stop stopColor="#D97D58" stopOpacity=".34" /><stop offset=".55" stopColor="#748C5D" stopOpacity=".15" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
                  <linearGradient id="hero-line-gradient" x1="90" y1="90" x2="550" y2="470"><stop stopColor="#E9A585" /><stop offset=".55" stopColor="#B84E2E" /><stop offset="1" stopColor="#748C5D" /></linearGradient>
                </defs>
                <rect width="640" height="560" rx="32" fill="url(#hero-grid)" />
                <circle cx="322" cy="278" r="220" fill="url(#hero-core-glow)" />
                <g stroke="#64748B" strokeOpacity=".34"><circle cx="322" cy="278" r="178" strokeDasharray="3 9" /><circle cx="322" cy="278" r="132" strokeDasharray="2 8" /><path d="M322 38V518M82 278H562M152 108L492 448M492 108L152 448" /></g>
                <g className="hero-signal-paths" stroke="url(#hero-line-gradient)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M72 170H174L224 220H282" /><path d="M566 152H478L428 202H374" /><path d="M90 390H180L230 340H282" /><path d="M550 410H468L418 360H374" /><path d="M322 62V132L292 162" /><path d="M322 498V424L352 394" /><path d="M110 278H188L226 278" /><path d="M534 278H456L418 278" /></g>
                <g fill="#F8FAFC" stroke="#B84E2E" strokeWidth="2"><circle cx="72" cy="170" r="7" /><circle cx="566" cy="152" r="7" /><circle cx="90" cy="390" r="7" /><circle cx="550" cy="410" r="7" /><circle cx="322" cy="62" r="7" /><circle cx="322" cy="498" r="7" /></g>
                <g fill="#B84E2E"><circle cx="282" cy="220" r="4" /><circle cx="374" cy="202" r="4" /><circle cx="282" cy="340" r="4" /><circle cx="374" cy="360" r="4" /></g>
                <g className="hero-orbit-mark" stroke="#748C5D" strokeWidth="1.6" strokeOpacity=".82"><ellipse cx="322" cy="278" rx="92" ry="36" transform="rotate(-28 322 278)" /><ellipse cx="322" cy="278" rx="92" ry="36" transform="rotate(48 322 278)" /></g>
                <g fill="#FFFFFF" stroke="#B84E2E" strokeWidth="2.5"><circle cx="322" cy="278" r="54" /><circle cx="322" cy="278" r="40" fill="#FDF2EC" strokeOpacity=".6" /></g>
                <circle cx="322" cy="278" r="8" fill="#B84E2E" />
                <g fill="#64748B" fontFamily="ui-monospace,monospace" fontSize="10" letterSpacing="1.5"><text x="72" y="150">NOTICE</text><text x="512" y="132">MODEL</text><text x="90" y="370">DECIDE</text><text x="500" y="390">LEARN</text><text x="340" y="58">01 / QUESTION</text><text x="340" y="500">02 / BUILD</text></g>
              </svg>
              <div className="hero-visual-topline"><span>FIELD INSTRUMENT / IDEA TO MODEL</span><span className="hero-visual-index">AS—001</span></div>
              <div className="signal-note" aria-live="polite" aria-atomic="true">
                <span className="signal-note-dot" />
                <AnimatePresence mode="wait" initial={false}>
                  <motion.a href={signalNotes[signalIndex].link} key={signalIndex} initial={{ opacity: 0, y: 8, filter: 'blur(5px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -7, filter: 'blur(4px)' }} transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}>
                    <span>{signalNotes[signalIndex].label}</span><strong>{signalNotes[signalIndex].text}</strong><em>FOLLOW THE SIGNAL ↗</em>
                  </motion.a>
                </AnimatePresence>
              </div>
              <div className="signal-steps" role="group" aria-label="Explore the build process">
                {signalNotes.map((note, index) => <button key={note.label} type="button" onClick={() => setSignalIndex(index)} aria-label={`Show step ${index + 1}: ${note.label}`} aria-pressed={signalIndex === index}><span /></button>)}
              </div>
              <div className="hero-core-layer">
                {sceneReady ? <Suspense fallback={<div className="hero-core-fallback" aria-hidden="true" /> }><Scene3D /></Suspense> : <div className="hero-core-fallback" aria-hidden="true" />}
              </div>
              <div className="hero-visual-caption"><div><span className="hero-caption-kicker">BUILD LOOP / 01</span><strong>Notice → model → make → learn</strong></div><span className="hero-caption-mark">AS / INDIA</span></div>
            </div>
            <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[.18em] text-stone-400 dark:text-stone-500">Ideas → Systems → Practical outcomes</p>
          </div>
        </div>
        <div className="mt-12 flex items-center justify-center"><a href="#about" className="hero-scroll-link"><span className="hero-scroll-line" />Scroll to explore</a></div>
      </div>
    </section>
  );
}

export default Hero;
