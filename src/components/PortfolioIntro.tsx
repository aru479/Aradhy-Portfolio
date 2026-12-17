import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import ParticleWordCanvas from './ParticleWordCanvas';

const RevolvingScene = lazy(() => import('./RevolvingScene'));

type IntroProps = { onComplete: () => void };

export default function PortfolioIntro({ onComplete }: IntroProps) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [wordFormed, setWordFormed] = useState(false);
  const done = useRef(false);
  const formedAt = useRef<number | null>(null);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(media.matches);
    if (media.matches) {
      setProgress(100);
      setWordFormed(true);
      const immediateFinish = window.setTimeout(() => {
        if (done.current) return;
        done.current = true;
        setLeaving(true);
        window.setTimeout(onComplete, 450);
      }, 950);
      return () => window.clearTimeout(immediateFinish);
    }

    const start = performance.now();
    let frame = 0;
    let finishTimer = 0;

    const finish = () => {
      if (done.current) return;
      done.current = true;
      setProgress(100);
      setLeaving(true);
      finishTimer = window.setTimeout(onComplete, 820);
    };

    const tick = (now: number) => {
      const elapsed = now - start;
      const assemble = Math.min(1, Math.max(0, (elapsed - 350) / 3550));
      const hold = wordFormed && formedAt.current !== null
        ? Math.min(1, Math.max(0, (now - formedAt.current - 650) / 1450))
        : 0;
      const total = Math.max(assemble * 76, hold * 24 + 76 * (wordFormed ? 1 : 0));
      setProgress(Math.round(Math.min(100, total)));

      if (wordFormed && formedAt.current !== null && now - formedAt.current > 2350) {
        finish();
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    const failsafe = window.setTimeout(finish, 9000);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(failsafe);
      window.clearTimeout(finishTimer);
    };
  }, [onComplete, wordFormed]);

  const handleWordFormed = () => {
    formedAt.current = performance.now();
    setWordFormed(true);
  };

  const enter = () => {
    if (done.current) return;
    done.current = true;
    setProgress(100);
    setLeaving(true);
    window.setTimeout(onComplete, 820);
  };

  return (
    <AnimatePresence>
      {!leaving && (
        <motion.div className="intro-stage" initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.018, filter: 'blur(10px)' }} transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }} aria-label="Portfolio introduction" role="region">
          <div className="intro-scene" aria-hidden="true">
            {!leaving && (
              <Suspense fallback={<div className="intro-scene-fallback" />}>
                <RevolvingScene />
              </Suspense>
            )}
          </div>
          <div className="intro-object-halo" aria-hidden="true" />
          <div className="intro-object-shadow" aria-hidden="true" />
          <div className="intro-atmosphere" />
          <div className="intro-vignette" />
          <div className="intro-grain" />

          <header className="intro-topline">
            <span className="intro-brand"><i /> AS / FIELDNOTES</span>
            <span>INDEPENDENT DIGITAL SPACE <b>·</b> 2026</span>
          </header>

          <div className="intro-side intro-side-left"><span>OBJECT STUDY / 001</span><i /><span>ARADHY SINGHAL</span></div>
          <div className="intro-side intro-side-right"><span>CURIOUS BY NATURE</span><i /><span>BUILT TO EXPLORE</span></div>

          <main className="intro-center">
            <div className="intro-object-index" aria-hidden="true"><span>OBJECT / 001</span><i /> ROTATING CORE IN MOTION</div>
            <motion.div className="intro-orbit-label" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.75 }}>
              <span>COMPUTER SCIENCE</span><i /><span>AI / ML EXPLORATION</span>
            </motion.div>

            <motion.div
              className={`intro-title-anchor ${reduced || wordFormed ? 'is-formed' : 'is-forming'}`}
              aria-label="Aradhy Singhal"
              initial={{ opacity: 1 }}
            >
              <ParticleWordCanvas active={!reduced} onFormed={handleWordFormed} />
              <motion.span
                className="intro-title-ghost"
                aria-hidden="true"
                animate={{ opacity: reduced ? 0.12 : wordFormed ? 0.18 : 0, filter: wordFormed || reduced ? 'blur(0px)' : 'blur(8px)', scale: wordFormed || reduced ? 1 : 0.985 }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
              >ARADHY SINGHAL</motion.span>
              <motion.span
                className="intro-title-outline"
                aria-hidden="true"
                initial={false}
                animate={{
                  opacity: reduced ? 1 : (wordFormed && formedAt.current !== null ? 1 : 0),
                  y: reduced || wordFormed ? 0 : 9,
                  filter: reduced || wordFormed ? 'blur(0px)' : 'blur(12px)'
                }}
                transition={{ delay: reduced ? 0 : 0.72, duration: reduced ? 0 : 0.9, ease: [0.16, 1, 0.3, 1] }}
              >ARADHY SINGHAL</motion.span>
              <motion.span className="intro-title-kicker" aria-hidden="true"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: wordFormed ? 1 : 0, y: wordFormed ? 0 : 8 }}
                transition={{ delay: 0.18, duration: 0.65 }}
              >ARADHY SINGHAL / 2026</motion.span>
            </motion.div>

            <motion.div className="intro-name-sub" initial={{ opacity: 0, y: 12 }} animate={{ opacity: wordFormed ? 1 : 0, y: wordFormed ? 0 : 12 }} transition={{ delay: 0.2, duration: 0.7 }}>
              <span>COMPUTER SCIENCE / AI &amp; ML</span><i /><span>DESIGNING THROUGH DOING</span>
            </motion.div>
            <motion.p className="intro-statement" initial={{ opacity: 0 }} animate={{ opacity: wordFormed ? 1 : 0 }} transition={{ delay: 0.42, duration: 0.75 }}>
              A student of code. A builder of ideas.
            </motion.p>
          </main>

          {!reduced && <div className="intro-scene-caption"><span>FIELD / 001</span><i /><span>PARTICLES IN FORMATION</span></div>}
          {reduced && <div className="intro-reduced-mark">AS / 01</div>}

          <div className="intro-bottom">
            <div className="intro-progress-block">
              <div className="intro-progress-label"><span>FORMING THE EXPERIENCE</span><strong>{String(progress).padStart(2, '0')}<small>%</small></strong></div>
              <div className="intro-progress-track"><motion.span animate={{ width: `${progress}%` }} transition={{ ease: 'linear', duration: 0.12 }} /></div>
              <small>{progress < 30 ? 'GATHERING THE FIELD' : progress < 70 ? 'FORMING THE WORDMARK' : 'SYSTEMS ALIGNED'}</small>
            </div>
            <button className="intro-skip" onClick={enter}>SKIP INTRO <span>↗</span></button>
          </div>
          <div className="intro-corner-mark">FIELDNOTES / VOL. 01</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
