import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Code2, Mail, Menu, X, Database, GraduationCap, Radio, Sparkles, Workflow, Globe2, Command, Terminal, Layers3 } from 'lucide-react';
import { PERSONAL_INFO, VERIFIED_SKILLS } from './data/portfolioData';
import { GithubIcon, LinkedinIcon, PythonIcon, HtmlIcon, CssIcon, MysqlIcon, GitIcon, VscodeIcon, AntigravityIcon } from './components/common/Icons';

const navItems = [
  ['About', '#about'], ['Missions', '#project-instrument'], ['Skills', '#skills'],
  ['Flight log', '#log'], ['Contact', '#contact'],
] as const;

const easing = [0.22, 1, 0.36, 1] as const;

function useReducedMotionPreference() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener?.('change', update);
    return () => media.removeEventListener?.('change', update);
  }, []);
  return reduced;
}

function IntroOverlay() {
  const reduced = useReducedMotionPreference();
  const [visible, setVisible] = useState(() => {
    try { return !sessionStorage.getItem('aradhy-intro-seen'); } catch { return false; }
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible || reduced) {
      setVisible(false);
      return;
    }
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const value = Math.min(100, ((now - start) / 2600) * 100);
      setProgress(value);
      if (value >= 100) {
        setTimeout(() => setVisible(false), 220);
        try { sessionStorage.setItem('aradhy-intro-seen', '1'); } catch {}
      } else {
        frame = requestAnimationFrame(tick);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible, reduced]);

  const skip = () => {
    setVisible(false);
    try { sessionStorage.setItem('aradhy-intro-seen', '1'); } catch {}
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="intro-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: easing } }}
          aria-label="Portfolio introduction"
          role="dialog"
          aria-modal="true"
        >
          <div className="intro-grid" aria-hidden="true" />
          <div className="intro-orbit intro-orbit-one" aria-hidden="true" />
          <div className="intro-orbit intro-orbit-two" aria-hidden="true" />
          <div className="intro-inner">
            <div className="intro-mark">
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <circle cx="60" cy="60" r="42" />
                <ellipse cx="60" cy="60" rx="54" ry="18" transform="rotate(-32 60 60)" />
                <path d="M60 13V107M13 60H107" />
                <circle cx="99" cy="34" r="4" />
                <circle cx="60" cy="60" r="7" />
              </svg>
            </div>
            <p className="mono intro-kicker">ARADHY SINGHAL / PERSONAL SYSTEMS</p>
            <h1 className="intro-title">Curiosity into<br /><em>engineering.</em></h1>
            <div className="intro-progress"><span style={{ transform: `scaleX(${progress / 100})` }} /></div>
            <div className="intro-bottom mono"><span>INITIALIZING PORTFOLIO</span><span>{String(Math.round(progress)).padStart(3, '0')}%</span></div>
            <button className="intro-skip mono" onClick={skip}>SKIP INTRO <ArrowUpRight size={13} /></button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function MotionEnhancements() {
  const [cursorEnabled, setCursorEnabled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setCursorEnabled(fine.matches && !reduced.matches);
    sync();
    fine.addEventListener?.('change', sync);
    reduced.addEventListener?.('change', sync);
    return () => {
      fine.removeEventListener?.('change', sync);
      reduced.removeEventListener?.('change', sync);
    };
  }, []);

  useEffect(() => {
    if (!cursorEnabled) return;
    const dot = document.querySelector<HTMLElement>('.cursor-dot');
    const ring = document.querySelector<HTMLElement>('.cursor-ring');
    if (!dot || !ring) return;

    let x = -100, y = -100, rx = -100, ry = -100, frame = 0;
    let scale = 1;
    const move = (event: PointerEvent) => {
      x = event.clientX; y = event.clientY;
      dot.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
      document.body.classList.add('has-custom-cursor');
      document.body.classList.remove('cursor-hidden');
    };
    const animate = () => {
      rx += (x - rx) * .18;
      ry += (y - ry) * .18;
      ring.style.transform = `translate3d(${rx}px,${ry}px,0) translate(-50%,-50%) scale(${scale})`;
      frame = requestAnimationFrame(animate);
    };
    const hoverOn = (event: Event) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest('a,button,[role="button"],.mission-card,.toolkit-card')) {
        scale = 1.55;
        document.body.classList.add('cursor-hover');
      }
    };
    const hoverOff = (event: Event) => {
      const next = (event as PointerEvent).relatedTarget as HTMLElement | null;
      if (next?.closest('a,button,[role="button"],.mission-card,.toolkit-card')) return;
      scale = 1;
      document.body.classList.remove('cursor-hover');
    };
    const leave = () => document.body.classList.add('cursor-hidden');
    const enter = () => document.body.classList.remove('cursor-hidden');

    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerover', hoverOn, true);
    document.addEventListener('pointerout', hoverOff, true);
    document.addEventListener('pointerleave', leave);
    document.addEventListener('pointerenter', enter);
    animate();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', hoverOn, true);
      document.removeEventListener('pointerout', hoverOff, true);
      document.removeEventListener('pointerleave', leave);
      document.removeEventListener('pointerenter', enter);
      document.body.classList.remove('has-custom-cursor','cursor-hover','cursor-hidden');
    };
  }, [cursorEnabled]);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(max > 0 ? window.scrollY / max : 0);
        raf = 0;
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <>
    <div className="scroll-progress" aria-hidden="true"><span style={{ transform: `scaleX(${scrollProgress})` }} /></div>
    {cursorEnabled && <><div className="cursor-dot" aria-hidden="true"/><div className="cursor-ring" aria-hidden="true"/></>}
  </>;
}
function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('about');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        const marker = window.scrollY + window.innerHeight * 0.34;
        const sections = ['about', 'missions', 'skills', 'log', 'contact'];
        let current = 'about';
        for (const id of sections) {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= marker) current = id;
        }
        setActive(current);
        raf = 0;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = previous; window.removeEventListener('keydown', onKey); };
  }, [menuOpen]);

  return (
    <header className={`mission-nav ${scrolled ? 'is-scrolled' : ''}`}>
      <a href="#top" className="nav-brand" aria-label="Aradhy Singhal, home">
        <span className="nav-brand-mark"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="16" /><ellipse cx="22" cy="22" rx="21" ry="7" transform="rotate(-28 22 22)" /><circle cx="38" cy="12" r="2.5" /></svg></span>
        <span><b>ARADHY SINGHAL</b><small className="mono">CSE / AI·ML</small></span>
      </a>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {navItems.map(([label, href]) => (
          <a key={href} href={href} className={active === href.slice(1) ? 'active' : ''}>{label}</a>
        ))}
      </nav>
      <div className="nav-actions">
        <a className="nav-contact mono" href="#contact">LET’S TALK <ArrowUpRight size={13} /></a>
        <button className="mobile-menu-button" onClick={() => setMenuOpen(v => !v)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.div className="mobile-nav-panel" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .2 }}>
            <nav aria-label="Mobile navigation">
              {navItems.map(([label, href], i) => <a key={href} href={href} onClick={() => setMenuOpen(false)}><span className="mono">0{i + 1}</span>{label}<ArrowUpRight size={15} /></a>)}
            </nav>
            <p className="mono">ARADHY SINGHAL · INDIA</p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function StarField() {
  return (
    <svg className="star-field" viewBox="0 0 1440 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {Array.from({ length: 90 }, (_, i) => {
        const x = (i * 137.51 + 29) % 1440;
        const y = (i * 83.17 + 13) % 1000;
        const r = i % 13 === 0 ? 1.7 : i % 4 === 0 ? 1.1 : .65;
        return <circle key={i} cx={x} cy={y} r={r} fill="#CFDBFF" opacity={i % 3 === 0 ? .72 : .34} />;
      })}
    </svg>
  );
}

function HeroVisual() {
  return (
    <div className="hero-system-visual">
      <div className="system-label mono"><span>SYS / 001</span><span>LIVE SCHEMATIC</span></div>
      <svg viewBox="0 0 620 620" role="img" aria-label="Abstract engineering system schematic with connected nodes">
        <defs>
          <radialGradient id="systemGlow"><stop stopColor="#527EFF" stopOpacity=".25" /><stop offset="1" stopColor="#527EFF" stopOpacity="0" /></radialGradient>
          <linearGradient id="systemStroke" x1="90" y1="100" x2="530" y2="530"><stop stopColor="#83B5FF" /><stop offset=".58" stopColor="#597CFF" /><stop offset="1" stopColor="#C8A4FF" /></linearGradient>
          <pattern id="systemGrid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#A9B7D2" strokeOpacity=".15" /></pattern>
        </defs>
        <rect width="620" height="620" fill="url(#systemGrid)" />
        <circle cx="310" cy="310" r="250" fill="url(#systemGlow)" />
        <g className="system-rings"><circle cx="310" cy="310" r="226" /><circle cx="310" cy="310" r="174" /><circle cx="310" cy="310" r="118" /></g>
        <g className="system-axes"><path d="M310 22V598M22 310H598M106 106L514 514M514 106L106 514" /></g>
        <g className="system-circuits" stroke="url(#systemStroke)">
          <path d="M52 170H166L222 226H262" /><path d="M568 166H454L398 222H358" />
          <path d="M52 444H166L222 388H262" /><path d="M568 444H454L398 388H358" />
          <path d="M310 48V130L280 160" /><path d="M310 572V490L340 460" />
          <path d="M84 310H190L226 310" /><path d="M536 310H430L394 310" />
        </g>
        <g className="system-points"><circle cx="52" cy="170" r="7" /><circle cx="568" cy="166" r="7" /><circle cx="52" cy="444" r="7" /><circle cx="568" cy="444" r="7" /><circle cx="310" cy="48" r="7" /><circle cx="310" cy="572" r="7" /></g>
        <g className="system-hub"><circle cx="310" cy="310" r="74" /><circle cx="310" cy="310" r="55" /><path d="M310 266V354M266 310H354M279 279L341 341M341 279L279 341" /><circle cx="310" cy="310" r="10" /></g>
        <g className="system-labels mono"><text x="35" y="148">INPUT</text><text x="525" y="145">MODEL</text><text x="35" y="468">CONTROL</text><text x="520" y="468">OUTPUT</text><text x="330" y="45">NODE / A</text><text x="330" y="588">NODE / B</text></g>
      </svg>
      <div className="system-readout mono"><span>FIG 01</span><span>IDEA → MODEL → SYSTEM</span><span>AS / 2026</span></div>
      <div className="system-orbit orbit-a" /><div className="system-orbit orbit-b" />
    </div>
  );
}

function Hero() {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  return (
    <section className="mission-hero atlas-hero" id="top" onPointerMove={e => {
      const r = e.currentTarget.getBoundingClientRect();
      setPointer({ x: ((e.clientX - r.left) / r.width - .5) * 2, y: ((e.clientY - r.top) / r.height - .5) * 2 });
    }}>
      <StarField />
      <div className="atlas-hero-top mono"><span><i className="live-dot" /> INDEPENDENT BUILDER / INDIA</span><span>PORTFOLIO INDEX — 2026</span></div>
      <div className="atlas-hero-grid">
        <div className="atlas-hero-copy">
          <p className="atlas-hero-kicker mono"><span>COMPUTER SCIENCE</span><span>01 — 05</span></p>
          <h1 className="atlas-title">Ideas<br/><em>into</em><br/>systems<span>.</span></h1>
          <div className="atlas-hero-rule"><span/></div>
          <p className="atlas-intro">I’m <strong>Aradhy Singhal</strong> — a B.Tech CSE (AI/ML) student exploring software, data and intelligent systems by building things that work.</p>
          <div className="atlas-hero-bottom">
            <a className="atlas-cta" href="#project-instrument">EXPLORE THE WORK <ArrowUpRight size={17}/></a>
            <div className="atlas-socials">
              <a href={PERSONAL_INFO.socials.github} target="_blank" rel="noopener noreferrer">GITHUB <ArrowUpRight size={12}/></a>
              <a href={PERSONAL_INFO.socials.linkedin} target="_blank" rel="noopener noreferrer">LINKEDIN <ArrowUpRight size={12}/></a>
            </div>
          </div>
        </div>
        <div className="atlas-hero-art" style={{ '--px': `${pointer.x * 12}px`, '--py': `${pointer.y * 12}px` } as React.CSSProperties}>
          <div className="atlas-art-frame">
            <div className="atlas-art-top mono"><span>FIELD NOTE / 001</span><span>AS — CSE·AI/ML</span></div>
            <svg viewBox="0 0 560 620" className="atlas-portrait" aria-label="Abstract orbital technical illustration" role="img">
              <defs>
                <linearGradient id="atlasLine" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#c8d5ff"/><stop offset=".5" stopColor="#829fff"/><stop offset="1" stopColor="#d0a8ff"/></linearGradient>
                <radialGradient id="atlasCore"><stop stopColor="#d4dfff" stopOpacity=".34"/><stop offset="1" stopColor="#829fff" stopOpacity="0"/></radialGradient>
              </defs>
              <g className="atlas-constellation">
                <circle cx="280" cy="300" r="225"/><circle cx="280" cy="300" r="178"/><circle cx="280" cy="300" r="132"/>
                <ellipse cx="280" cy="300" rx="236" ry="88" transform="rotate(-32 280 300)"/>
                <ellipse cx="280" cy="300" rx="236" ry="88" transform="rotate(58 280 300)"/>
                <path d="M280 42V558M22 300H538M98 118L462 482M462 118L98 482"/>
              </g>
              <circle cx="280" cy="300" r="125" fill="url(#atlasCore)"/>
              <g className="atlas-orbit-path"><path d="M45 190L155 190L212 247L280 247L348 315L455 315"/><path d="M88 440L180 440L226 394L280 394L330 344L486 344"/></g>
              <g className="atlas-node"><circle cx="45" cy="190" r="6"/><circle cx="455" cy="315" r="7"/><circle cx="88" cy="440" r="5"/><circle cx="486" cy="344" r="6"/><circle cx="280" cy="42" r="5"/><circle cx="280" cy="558" r="5"/></g>
              <g className="atlas-monogram"><circle cx="280" cy="300" r="76"/><circle cx="280" cy="300" r="62"/><text x="280" y="318" textAnchor="middle">AS</text></g>
              <g className="atlas-coordinate mono"><text x="24" y="70">29° N</text><text x="445" y="540">77° E</text><text x="24" y="575">BUILD / 001</text></g>
            </svg>
            <div className="atlas-art-bottom mono"><span>LEARN → BUILD → REFINE</span><span>SONIPAT / IN</span></div>
          </div>
          <div className="atlas-side-note mono">A PERSONAL INDEX OF EXPERIMENTS, SYSTEMS & QUESTIONS.</div>
          <div className="atlas-stamp">AS<span>2026</span></div>
        </div>
      </div>
      <div className="atlas-hero-foot mono"><span>SCROLL TO EXPLORE</span><span>SCROLL / DISCOVER / CONNECT ↓</span></div>
    </section>
  );
}

function FocusStrip() {
  const items = [
    { index: '01', title: 'Software', note: 'Foundations & problem solving' },
    { index: '02', title: 'AI / ML', note: 'Data & predictive systems' },
    { index: '03', title: 'Product', note: 'Experiments & iteration' },
  ];
  return (
    <section className="focus-strip" aria-label="Current areas of focus">
      <div className="focus-strip-inner">
        <p className="mono focus-strip-label">CURRENTLY EXPLORING</p>
        {items.map(item => <div className="focus-item" key={item.index}><span className="mono">{item.index}</span><div><b>{item.title}</b><small>{item.note}</small></div><ArrowUpRight size={14}/></div>)}
      </div>
    </section>
  );
}

function ProjectInstrument() {
  const [active, setActive] = useState(0);
  const [detailOpen, setDetailOpen] = useState(false);
  const mission = missions[active];
  const projectHref = mission.github || '#contact';
  return (
    <section className="project-instrument" id="project-instrument">
      <div className="instrument-wrap">
        <div className="instrument-heading">
          <p className="mono"><span>02 / PROJECT INDEX</span><i/> INTERACTIVE FIELD NOTES</p>
          <h2>Work in<br/><em>progress.</em></h2>
          <p>Two problems I’ve explored by turning ideas into working software and prototypes. Select a project to inspect the thinking behind it.</p>
        </div>
        <div className={`instrument-console instrument-${mission.accent}`}>
          <div className="instrument-tabs" role="tablist" aria-label="Select project">
            {missions.map((item, index) => <button key={item.number} role="tab" aria-selected={active === index} className={active === index ? 'active' : ''} onClick={() => { setActive(index); setDetailOpen(false); }}><span className="mono">0{index + 1}</span>{item.name}<ArrowUpRight size={14}/></button>)}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={mission.number} className="instrument-display" initial={{ opacity: 0, y: 18, filter: 'blur(5px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }} transition={{ duration: .42, ease: easing }}>
              <div className="instrument-visual">
                <div className="instrument-visual-meta mono"><span>FIG / {mission.number}</span><span>{mission.code}</span></div>
                <div className="instrument-art-glow"/>
                <img src={mission.image} alt={`${mission.name} architecture diagram`} loading="lazy"/>
                <div className="instrument-visual-foot mono"><span>{mission.outcome}</span><span>FIELD STUDY</span></div>
                <div className="instrument-vertical mono">SYSTEMS / EXPERIMENTS</div>
              </div>
              <div className="instrument-copy">
                <div className="instrument-status mono"><span className={`status-pill ${mission.statusClass}`}><i/>{mission.status}</span><span>0{active + 1} / 02</span></div>
                <p className="instrument-domain mono">{mission.descriptor}</p>
                <h3>{mission.name}</h3>
                <p className="instrument-summary">{mission.summary}</p>
                <div className="instrument-metric"><b>{mission.metric}</b><span className="mono">{mission.metricLabel}</span></div>
                <div className="instrument-stack">{mission.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
                <div className="instrument-actions">
                  <button onClick={() => setDetailOpen(v => !v)} className="instrument-detail mono">{detailOpen ? 'HIDE NOTES −' : 'OPEN FIELD NOTES +'}</button>
                  <a href={projectHref} target={mission.github ? '_blank' : undefined} rel={mission.github ? 'noopener noreferrer' : undefined} className="instrument-repo">{mission.github ? 'SOURCE CODE' : 'DISCUSS PROJECT'} <ArrowUpRight size={15}/></a>
                </div>
                <AnimatePresence>
                  {detailOpen && <motion.div className="instrument-notes" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                    <div><span className="mono">THE PROBLEM</span><p>{mission.problem}</p></div>
                    <div><span className="mono">APPROACH</span><ol>{mission.approach.map((step, i) => <li key={step}><b>0{i + 1}</b>{step}</li>)}</ol></div>
                    <div className="instrument-boundary"><span className="mono">SCOPE / LIMITS</span><p>{mission.boundary}</p></div>
                  </motion.div>}
                </AnimatePresence>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="instrument-bottom mono"><span>SELECT A CASE STUDY TO CHANGE THE DISPLAY</span><span>AS / PROJECT ARCHIVE</span></div>
        </div>
      </div>
    </section>
  );
}


function SectionIntro({ index, tag, title, subtitle }: { index: string; tag: string; title: React.ReactNode; subtitle: string }) {
  return (
    <motion.header className="section-intro" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .35 }} transition={{ duration: .72, ease: easing }}>
      <p className="mono section-eyebrow"><span>{index}</span><i />{tag}</p>
      <div className="section-heading-row"><h2>{title}</h2><p>{subtitle}</p></div>
    </motion.header>
  );
}

function About() {
  return (
    <section id="about" className="dark-section about-section">
      <div className="section-wrap">
        <SectionIntro index="01" tag="ABOUT / THE BUILDER" title={<>Hi, I’m <em>Aradhy.</em></>} subtitle="A student builder, learning through code, experimentation and hands-on projects." />
        <div className="about-grid">
          <div className="about-manifesto">
            <p className="mono tiny-label">A SHORT INTRODUCTION / 001</p>
            <p className="about-statement">I’m a computer science student interested in the space where <em>software, data and intelligent systems</em> meet.</p>
            <p className="about-body-copy">My current focus is strengthening programming fundamentals, exploring AI/ML, and building practical applications. Hackathons and personal projects help me learn how to take an idea from a problem statement to a working prototype.</p>
            <p className="about-signature">Curious by default. Better with every build.</p>
          </div>
          <div className="about-facts">
            <div className="fact-orbit" aria-hidden="true"><span /><span /><span /><i /></div>
            <p className="mono tiny-label">PROFILE DATA / LIVE PARAMETERS</p>
            <div className="fact-row"><span className="mono">PROGRAM</span><b>B.Tech CSE (AI/ML)</b></div>
            <div className="fact-row"><span className="mono">INSTITUTION</span><b>Newton School of Technology</b></div>
            <div className="fact-row"><span className="mono">UNIVERSITY</span><b>Rishihood University</b></div>
            <div className="fact-row"><span className="mono">LOCATION</span><b>Sonipat, Haryana, India</b></div>
            <div className="fact-row"><span className="mono">CURRENT MODE</span><b><i className="live-dot" /> LEARNING / BUILDING</b></div>
          </div>
        </div>
        <div className="about-principles">
          <div><span className="mono">01 / PRINCIPLE</span><b>Understand the problem.</b><p>Start with the real need before reaching for a framework or model.</p></div>
          <div><span className="mono">02 / PRINCIPLE</span><b>Build, test, iterate.</b><p>Make ideas tangible, examine what works, and improve what does not.</p></div>
          <div><span className="mono">03 / PRINCIPLE</span><b>Learn in public.</b><p>Use projects and hackathons as opportunities to collaborate and grow.</p></div>
        </div>
      </div>
    </section>
  );
}

const missions = [
  {
    number: '01', code: 'ENERGY / INTELLIGENCE', name: 'MicroGrid Command',
    descriptor: 'ENERGY DEMAND FORECASTING & STORAGE DISPATCH',
    status: 'WORKING IMPLEMENTATION', statusClass: 'status-working',
    summary: 'A dashboard exploring hourly energy-demand forecasting, grid-versus-storage dispatch decisions, and battery state-of-charge simulation.',
    outcome: 'Forecast → Dispatch → Simulate',
    metric: '8.43 kW', metricLabel: 'LOCAL FALLBACK / HOLD-OUT RMSE',
    stack: ['Python', 'Flask', 'Scikit-learn', 'Zoho Catalyst'],
    image: `${import.meta.env.BASE_URL}assets/projects/microgrid/microgrid_diagram.svg`,
    github: 'https://github.com/aru479/MicroGrid-Command',
    highlights: ['Hourly demand forecasting pipeline', 'Rule-based grid and storage dispatch', 'Battery state-of-charge simulation'],
    context: 'Built for HackSphere 3.0 around the challenge of balancing fluctuating demand with renewable generation and battery availability.',
    problem: 'Microgrids need a way to anticipate demand and reason about when to draw from the grid or a battery. Static switching can miss changing load conditions and battery constraints.',
    approach: ['Prepare chronological telemetry and engineered time features', 'Run a local Ridge regression fallback for hourly demand forecasts', 'Apply dispatch thresholds and critical-load alerts', 'Simulate battery state of charge across a 24-hour horizon'],
    boundary: 'This is a software dashboard and simulation. The battery is modelled, and physical smart-meter / IoT hardware is not connected.',
    accent: 'blue'
  },
  {
    number: '02', code: 'CONNECTIVITY / RESILIENCE', name: 'ROAMNET',
    descriptor: 'RESILIENT OFFLINE TRAVELER CONNECTIVITY',
    status: 'HACKATHON PROTOTYPE', statusClass: 'status-prototype',
    summary: 'A prototype concept for resilient traveler communication in low-connectivity environments, exploring offline-first messaging and store-and-forward relaying.',
    outcome: 'Compose → Queue → Relay',
    metric: 'OFFLINE', metricLabel: 'FIRST / PROTOTYPE FOCUS',
    stack: ['Python', 'React', 'WebSockets', 'Ad-hoc concepts'],
    image: `${import.meta.env.BASE_URL}assets/projects/roamnet/roamnet_diagram.svg`,
    github: '',
    highlights: ['Offline message drafting concept', 'Local buffer and queue exploration', 'Peer-to-peer relay architecture concept'],
    context: 'Created with Team Zero Day Cartel at Hackervilla in Nainital as a response to communication gaps during remote travel.',
    problem: 'When cellular service disappears, travelers may be unable to send an update or emergency message through centralized services.',
    approach: ['Draft messages locally without an active connection', 'Represent messages as structured packets with IDs and timestamps', 'Queue messages for later forwarding', 'Explore a store-and-forward relay model between nearby peers'],
    boundary: 'ROAMNET remains a hackathon prototype. Radio hardware, real-world mesh coverage, encryption and field testing are not implemented.',
    accent: 'violet'
  }
];

function MissionCard({ mission, index }: { mission: typeof missions[number]; index: number }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <motion.article className={`mission-card mission-${mission.accent}`} initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: .65, delay: index * .12, ease: easing }}>
      <div className="mission-visual">
        <div className="mission-visual-top mono"><span>MISSION / {mission.number}</span><span>{mission.code}</span></div>
        <div className="mission-orbit-ring" /><div className="mission-orbit-ring ring-two" />
        <img src={mission.image} alt={`${mission.name} system architecture diagram`} loading="lazy" decoding="async" />
        <div className="mission-visual-bottom mono"><span>ARCHITECTURE VIEW</span><span>FIG / 0{index + 1}</span></div>
      </div>
      <div className="mission-content">
        <div className="mission-meta mono"><span className={`status-pill ${mission.statusClass}`}><i />{mission.status}</span><span>{mission.number} / 02</span></div>
        <p className="mono mission-descriptor">{mission.descriptor}</p>
        <h3>{mission.name}</h3>
        <p className="mission-summary">{mission.summary}</p>
        <p className="mission-flow mono">{mission.outcome}</p>
        <p className="mission-context-line">{mission.context}</p>
        <div className="mission-metric"><b>{mission.metric}</b><span className="mono">{mission.metricLabel}</span></div>
        <div className="mission-stack">{mission.stack.map(item => <span key={item}>{item}</span>)}</div>
        <button className="mission-expand mono" onClick={() => setExpanded(v => !v)} aria-expanded={expanded}>{expanded ? 'CLOSE DETAILS' : 'VIEW SYSTEM DETAILS'} <span>{expanded ? '−' : '+'}</span></button>
        <AnimatePresence>
          {expanded && <motion.div className="mission-details case-study" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
            <p className="mono case-context">{mission.context}</p>
            <div className="case-block"><span className="mono">THE PROBLEM</span><p>{mission.problem}</p></div>
            <div className="case-block"><span className="mono">HOW I APPROACHED IT</span><ol>{mission.approach.map((item, i) => <li key={item}><b>0{i + 1}</b>{item}</li>)}</ol></div>
            <div className="case-block case-boundary"><span className="mono">SCOPE / HONEST LIMITS</span><p>{mission.boundary}</p></div>
            <div className="case-block"><span className="mono">IMPLEMENTED HIGHLIGHTS</span><ul>{mission.highlights.map(item => <li key={item}>{item}</li>)}</ul></div>
          </motion.div>}
        </AnimatePresence>
        <div className="mission-actions">
          {mission.github ? <a href={mission.github} target="_blank" rel="noopener noreferrer" className="mission-link">VIEW REPOSITORY <ArrowUpRight size={14} /></a> : <span className="mission-note mono">REPOSITORY LINK NOT LISTED</span>}
          <a href="#contact" className="mission-link mission-link-muted">DISCUSS PROJECT <ArrowRight size={14} /></a>
        </div>
      </div>
    </motion.article>
  );
}

function Missions() {
  return (
    <section id="missions" className="dark-section missions-section">
      <div className="section-wrap">
        <SectionIntro index="02" tag="SELECTED WORK / PROJECT MISSIONS" title={<>Built to <em>explore.</em></>} subtitle="Two projects. Different problems. One continuous process of learning by building." />
        <div className="missions-grid">{missions.map((mission, index) => <MissionCard mission={mission} index={index} key={mission.number} />)}</div>
        <p className="missions-foot mono"><span>02 MISSIONS / DOCUMENTED</span><span>MORE EXPERIMENTS IN PROGRESS</span></p>
      </div>
    </section>
  );
}

const skillIcons: Record<string, React.ReactNode> = {
  Python: <PythonIcon />, HTML: <HtmlIcon />, CSS: <CssIcon />, MySQL: <MysqlIcon />,
  Git: <GitIcon />, GitHub: <GithubIcon />, 'Visual Studio Code': <VscodeIcon />, Antigravity: <AntigravityIcon />,
};
const skillDescriptions: Record<string, string> = {
  Python: 'Programming and problem solving',
  HTML: 'Web document structure',
  CSS: 'Styling and responsive layouts',
  MySQL: 'Relational database fundamentals',
  Git: 'Version control workflows',
  GitHub: 'Repository collaboration',
  'Visual Studio Code': 'Development environment',
  Antigravity: 'AI-assisted development tool',
};

function Skills() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Programming', 'Frontend', 'Database', 'Tools'];
  const skillMeta: Record<string, { category: string; note: string }> = {
    Python: { category: 'Programming', note: 'Programming language' },
    HTML: { category: 'Frontend', note: 'Semantic structure' },
    CSS: { category: 'Frontend', note: 'Responsive styling' },
    MySQL: { category: 'Database', note: 'Relational database' },
    Git: { category: 'Tools', note: 'Version control' },
    GitHub: { category: 'Tools', note: 'Repositories & collaboration' },
    'Visual Studio Code': { category: 'Tools', note: 'Code editor' },
    Antigravity: { category: 'Tools', note: 'AI-assisted development' },
  };
  const visible = VERIFIED_SKILLS.filter(skill => filter === 'All' || skillMeta[skill.name]?.category === filter);
  return (
    <section id="skills" className="dark-section skills-section">
      <div className="section-wrap">
        <SectionIntro index="03" tag="TOOLS / CURRENT TOOLKIT" title={<>A growing <em>toolbox.</em></>} subtitle="A factual snapshot of the languages, web foundations and tools I have used in projects and learning." />
        <div className="toolkit-head"><span className="mono">TECHNOLOGIES / {String(visible.length).padStart(2, '0')}</span><span className="mono">FILTER BY CATEGORY ↓</span></div>
        <div className="toolkit-filters" role="group" aria-label="Filter skills">
          {categories.map(category => <button key={category} className={filter === category ? 'selected' : ''} onClick={() => setFilter(category)}>{category}<span>{category === 'All' ? '08' : String(VERIFIED_SKILLS.filter(s => skillMeta[s.name]?.category === category).length).padStart(2, '0')}</span></button>)}
        </div>
        <motion.div layout className="toolkit-grid">
          <AnimatePresence mode="popLayout">
            {visible.map((skill, index) => (
              <motion.article layout key={skill.id} className="toolkit-card" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={{ duration: .24, delay: index * .025 }}>
                <span className="toolkit-card-index mono">0{VERIFIED_SKILLS.findIndex(s => s.id === skill.id) + 1}</span>
                <span className="toolkit-card-icon">{skillIcons[skill.iconName]}</span>
                <div><h3>{skill.name}</h3><p>{skillMeta[skill.name]?.note}</p></div>
                <span className="toolkit-card-category mono">{skillMeta[skill.name]?.category}</span>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
        <p className="toolkit-foot mono">TOOLS I HAVE USED — NOT A CLAIM OF EXPERTISE.</p>
      </div>
    </section>
  );
}

const logItems = [
  { date: '2026 — CURRENT', title: 'B.Tech CSE (AI/ML)', text: 'Studying at Newton School of Technology, Rishihood University, Sonipat.' , kind: 'EDUCATION' },
  { date: 'HACKATHON', title: 'HackSphere 3.0', text: 'Developed MicroGrid Command, an energy-demand forecasting and storage-dispatch project.', kind: 'PROJECT' },
  { date: 'HACKATHON', title: 'Hackervilla · Nainital', text: 'Worked with Team Zero Day Cartel on ROAMNET, an offline traveler-connectivity prototype.', kind: 'PROJECT' },
  { date: 'ONGOING', title: 'Independent building & learning', text: 'Strengthening programming foundations and exploring software, data and AI/ML through projects.', kind: 'FOCUS' },
];

function FlightLog() {
  return (
    <section id="log" className="dark-section log-section">
      <div className="section-wrap">
        <SectionIntro index="04" tag="FLIGHT LOG / LEARNING RECORD" title={<>A work in <em>progress.</em></>} subtitle="A short record of the academic path, hackathon work and learning that shape my current direction." />
        <div className="log-layout">
          <div className="log-side-note"><p className="mono tiny-label">FIELD NOTES / 2026</p><p>Not a list of titles. A record of what I’m learning to do.</p><div className="log-stamp"><GraduationCap size={25} /><span className="mono">NST × RISHIHOOD</span></div></div>
          <ol className="flight-timeline">
            {logItems.map((item, index) => <motion.li key={item.title} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: .5, delay: index * .08 }}>
              <div className="timeline-marker"><span>{String(index + 1).padStart(2, '0')}</span></div>
              <div className="timeline-content"><p className="mono timeline-date">{item.date} <span>{item.kind}</span></p><h3>{item.title}</h3><p>{item.text}</p></div>
            </motion.li>)}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const email = PERSONAL_INFO.socials.email;
  const copy = async () => {
    try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 2200); }
    catch { setCopied(false); }
  };
  return (
    <section id="contact" className="dark-section contact-section">
      <div className="contact-planet" aria-hidden="true"><span /><i /><b /></div>
      <div className="section-wrap contact-wrap">
        <p className="mono section-eyebrow"><span>05</span><i />CONTACT / OPEN CHANNEL</p>
        <p className="contact-overline mono">HAVE A GOOD PROBLEM TO SOLVE?</p>
        <h2>Let’s make<br /><em>something matter.</em></h2>
        <p className="contact-lede">Open to conversations about internships, hackathon collaborations, software projects and ideas worth exploring.</p>
        <div className="contact-channel"><a href={`mailto:${email}`}>{email}</a><button onClick={copy} className="mono">{copied ? 'COPIED ✓' : 'COPY EMAIL +'}</button></div>
        <div className="contact-socials"><a href={PERSONAL_INFO.socials.github} target="_blank" rel="noopener noreferrer"><GithubIcon className="w-[18px] h-[18px]" /> GITHUB <ArrowUpRight size={14} /></a><a href={PERSONAL_INFO.socials.linkedin} target="_blank" rel="noopener noreferrer"><LinkedinIcon className="w-[18px] h-[18px]" /> LINKEDIN <ArrowUpRight size={14} /></a><a href={`mailto:${email}`}><Mail size={18} /> EMAIL <ArrowUpRight size={14} /></a></div>
        <div className="contact-endline mono"><span>END OF TRANSMISSION / BEGINNING OF SOMETHING ELSE</span><span>AS / 2026</span></div>
      </div>
    </section>
  );
}

function Footer() {
  return <footer className="mission-footer"><div className="section-wrap"><a href="#top" className="footer-brand"><span>AS</span> ARADHY SINGHAL</a><p className="mono">DESIGNED WITH INTENT · BUILT WITH CURIOSITY</p><a href="#top" className="back-top mono">BACK TO TOP ↑</a><small>© {new Date().getFullYear()} Aradhy Singhal. All rights reserved.</small></div></footer>;
}

export function App() {
  return (
    <div className="mission-control-site">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <MotionEnhancements />
      <IntroOverlay />
      <SiteNav />
      <main id="main-content">
        <Hero />
        <FocusStrip />
        <About />
        <ProjectInstrument />
        <Skills />
        <FlightLog />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
