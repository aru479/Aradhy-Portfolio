import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight,
  Code2, Mail, Menu, X, Database, GraduationCap,
  Radio, Sparkles, Workflow, Globe2, Command, Terminal, Layers3,
} from 'lucide-react';
import { PERSONAL_INFO, VERIFIED_SKILLS } from './data/portfolioData';
import { GithubIcon, LinkedinIcon, PythonIcon, HtmlIcon, CssIcon, MysqlIcon, GitIcon, VscodeIcon, AntigravityIcon } from './components/common/Icons';

const navItems = [
  ['About', '#about'], ['Missions', '#missions'], ['Skills', '#skills'],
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
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setTime(new Date()), 60000);
    return () => window.clearInterval(timer);
  }, []);
  const clock = time.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false });
  return (
    <section className="mission-hero" id="top">
      <StarField />
      <div className="hero-topline mono"><span><i className="live-dot" /> PERSONAL PORTFOLIO / 2026</span><span>SONIPAT, INDIA · {clock} IST</span></div>
      <div className="hero-main">
        <div className="hero-copy">
          <p className="hero-coordinate mono"><span>00 — SYSTEM OVERVIEW</span><span>28°59′ N / 77°01′ E</span></p>
          <p className="hero-pretitle mono">B.TECH CSE (AI/ML) · STUDENT BUILDER</p>
          <h1 className="hero-name"><span>Aradhy</span><em>Singhal.</em></h1>
          <div className="hero-summary-rule"><span /></div>
          <p className="hero-lede">I’m learning to build intelligent software — from predictive systems to practical tools that solve real problems.</p>
          <div className="hero-details mono"><span>PYTHON / SOFTWARE / AI·ML</span><span>NEWTON SCHOOL OF TECHNOLOGY</span></div>
          <div className="hero-ctas">
            <a className="btn-primary" href="#missions">EXPLORE MISSIONS <ArrowUpRight size={15} /></a>
            <a className="btn-text" href="#contact">GET IN TOUCH <ArrowDownRight size={15} /></a>
          </div>
          <div className="hero-social-row">
            <a href={PERSONAL_INFO.socials.github} target="_blank" rel="noopener noreferrer"><GithubIcon className="w-4 h-4" /> GITHUB <ArrowUpRight size={12} /></a>
            <a href={PERSONAL_INFO.socials.linkedin} target="_blank" rel="noopener noreferrer"><LinkedinIcon className="w-4 h-4" /> LINKEDIN <ArrowUpRight size={12} /></a>
          </div>
        </div>
        <HeroVisual />
      </div>
      <a href="#about" className="scroll-cue mono"><span className="scroll-cue-mark"><ArrowDown size={15} /></span><span>SCROLL TO EXPLORE</span><span className="scroll-cue-line" /></a>
      <div className="hero-index mono">01 / 06</div>
    </section>
  );
}

function SectionIntro({ index, tag, title, subtitle }: { index: string; tag: string; title: React.ReactNode; subtitle: string }) {
  return (
    <header className="section-intro">
      <p className="mono section-eyebrow"><span>{index}</span><i />{tag}</p>
      <div className="section-heading-row"><h2>{title}</h2><p>{subtitle}</p></div>
    </header>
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
        <div className="mission-metric"><b>{mission.metric}</b><span className="mono">{mission.metricLabel}</span></div>
        <div className="mission-stack">{mission.stack.map(item => <span key={item}>{item}</span>)}</div>
        <button className="mission-expand mono" onClick={() => setExpanded(v => !v)} aria-expanded={expanded}>{expanded ? 'CLOSE DETAILS' : 'VIEW SYSTEM DETAILS'} <span>{expanded ? '−' : '+'}</span></button>
        <AnimatePresence>
          {expanded && <motion.div className="mission-details" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}><ul>{mission.highlights.map(item => <li key={item}>{item}</li>)}</ul></motion.div>}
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
  return (
    <section id="skills" className="dark-section skills-section">
      <div className="section-wrap">
        <SectionIntro index="03" tag="TECHNICAL ARSENAL / CURRENT TOOLKIT" title={<>Tools of the <em>trade.</em></>} subtitle="A grounded snapshot of technologies I have actively used. No proficiency scores, no inflated claims." />
        <div className="skills-constellation">
          <svg className="constellation-lines" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
            <path d="M110 100L360 210L610 80L870 180M110 100L130 390L360 210L430 420L610 80L870 180L860 410L430 420" />
          </svg>
          <div className="skills-center"><span className="mono">CURRENT TOOLKIT</span><b>08</b><span className="mono">VERIFIED SKILLS</span></div>
          {VERIFIED_SKILLS.map((skill, index) => (
            <motion.div className={`skill-node skill-node-${index + 1}`} key={skill.id} initial={{ opacity: 0, scale: .88 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: .45, delay: index * .06 }}>
              <span className="skill-icon">{skillIcons[skill.iconName]}</span>
              <b>{skill.name}</b>
              <small>{skillDescriptions[skill.name] || skill.tag}</small>
            </motion.div>
          ))}
        </div>
        <div className="skills-categories mono"><span>PROGRAMMING / 01</span><span>FRONTEND / 02</span><span>DATABASE / 01</span><span>DEVELOPMENT TOOLS / 04</span></div>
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
      <IntroOverlay />
      <SiteNav />
      <main id="main-content">
        <Hero />
        <About />
        <Missions />
        <Skills />
        <FlightLog />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
