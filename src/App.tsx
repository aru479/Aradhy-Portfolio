import React, { useCallback, useState } from 'react';
import './folio.css';
import './folio-lab.css';
import './folio-dark.css';
import './intro.css';
import PortfolioIntro from './components/PortfolioIntro';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowDownRight, ArrowUpRight, Mail, Sparkles, MapPin, GraduationCap, ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './components/common/Icons';
import { PERSONAL_INFO, FEATURED_PROJECTS, VERIFIED_SKILLS, EDUCATION_DATA, HACKATHONS_DATA } from './data/portfolioData';
import { ProjectModal } from './components/projects/ProjectModal';
import { Project } from './types';

const rise = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } };

function Eyebrow({ children, number }: { children: React.ReactNode; number: string }) {
  return <div className="folio-eyebrow"><span>{number}</span><i />{children}</div>;
}

function App() {
  const [introComplete, setIntroComplete] = useState(false);
  const finishIntro = useCallback(() => setIntroComplete(true), []);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [demoHour, setDemoHour] = useState(19);
  const [demoDemand, setDemoDemand] = useState(172);
  const projects = FEATURED_PROJECTS;
  const storageMode = demoDemand > 160 || (demoHour >= 18 && demoHour <= 22);
  const overload = demoDemand >= 200;

  return (
    <div className="folio-shell">
      {!introComplete && <PortfolioIntro onComplete={finishIntro} />}
      <header className="folio-nav">
        <a className="folio-mark" href="#top" aria-label="Aradhy home"><span>AS</span><i> / </i><small>PORTFOLIO</small></a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a><a href="#lab">Lab</a><a href="#approach">Approach</a><a href="#toolkit">Toolkit</a><a href="#journey">Journey</a>
        </nav>
        <a className="folio-nav-cta" href="#contact">Let's talk <ArrowUpRight size={14}/></a>
      </header>

      <main id="top">
        <section className="folio-hero">
          <div className="folio-hero-grid" />
          <div className="folio-hero-inner">
            <div className="folio-hero-meta"><span><b className="live-dot"/> AVAILABLE FOR COLLABORATION</span><span>INDIA · 2026—30</span></div>
            <div className="folio-hero-title">
              <p className="folio-overline">A STUDENT OF CODE. A BUILDER OF IDEAS.</p>
              <h1>Curiosity,<br/><em>made</em> <span>tangible.</span></h1>
              <div className="folio-hero-bottom">
                <p>I'm <strong>Aradhy Singhal</strong> — a Computer Science student exploring AI/ML and building thoughtful software for real-world problems.</p>
                <a href="#work" className="folio-round-link" aria-label="Explore selected work"><ArrowDown size={22}/></a>
              </div>
            </div>
            <div className="folio-hero-art" aria-label="Abstract generative graphic">
              <div className="art-coordinate">FIG. 001 / SYSTEMS IN MOTION</div>
              <div className="art-vertical">IDEA → EXPERIMENT → BUILD → LEARN</div>
              <div className="art-orbit orbit-a"/><div className="art-orbit orbit-b"/><div className="art-orbit orbit-c"/>
              <div className="art-axis axis-x"/><div className="art-axis axis-y"/>
              <div className="art-core"><span>AS</span><small>BUILD / 01</small></div>
              <div className="art-index">28° 59' N<br/>77° 01' E</div>
            </div>
            <div className="folio-hero-foot"><span>SCROLL TO EXPLORE</span><span>DESIGNING THROUGH DOING <b>↘</b></span></div>
          </div>
        </section>

        <div className="folio-ticker" aria-label="Areas of interest"><div>ARTIFICIAL INTELLIGENCE <b>✳</b> SOFTWARE ENGINEERING <b>✳</b> PRODUCT THINKING <b>✳</b> EXPERIMENTATION <b>✳</b> ARTIFICIAL INTELLIGENCE <b>✳</b> SOFTWARE ENGINEERING <b>✳</b> PRODUCT THINKING <b>✳</b> EXPERIMENTATION <b>✳</b></div></div>

        <section id="approach" className="folio-section folio-intro">
          <div className="folio-section-side"><Eyebrow number="01">THE PERSON</Eyebrow><span className="side-note">A LITTLE CONTEXT</span></div>
          <div className="folio-intro-main">
            <h2>I don't want to just<br/>learn technology. I want<br/><em>to put it to work.</em></h2>
            <div className="folio-intro-copy"><p>{PERSONAL_INFO.bioParagraphs[0]}</p><p>{PERSONAL_INFO.bioParagraphs[1]}</p><a href={PERSONAL_INFO.socials.linkedin} target="_blank" rel="noreferrer" className="folio-text-link">A little more about me <ArrowUpRight size={15}/></a></div>
          </div>
          <div className="folio-principles">
            <div><span>01</span><strong>Start with the problem.</strong><p>Understand the need before reaching for a tool.</p></div>
            <div><span>02</span><strong>Make ideas testable.</strong><p>Turn a concept into something real, even if it starts small.</p></div>
            <div><span>03</span><strong>Learn in the open.</strong><p>Iterate, document what changed, and keep improving.</p></div>
          </div>
        </section>

        <section id="work" className="folio-section folio-work">
          <div className="folio-work-heading"><div><Eyebrow number="02">SELECTED WORK</Eyebrow><h2>Built to be<br/><em>put to work.</em></h2></div><p>Two projects. Different problems. One consistent habit: learn by building, test assumptions, and be honest about what works today versus what comes next.</p></div>
          <div className="folio-project-list">
            {projects.map((project, index) => (
              <motion.article key={project.id} className="folio-project" initial="hidden" whileInView="visible" viewport={{ once: true, amount: .15 }} variants={rise} transition={{ duration: .65, delay: index * .08 }}>
                <div className="folio-project-visual">
                  <div className="project-visual-top"><span>CASE STUDY / 0{index + 1}</span><span>{project.category}</span></div>
                  {project.image ? <img src={project.image.startsWith('/') ? `${import.meta.env.BASE_URL}${project.image.slice(1)}` : project.image} alt={`${project.title} system diagram`} loading="lazy"/> : <div className="project-visual-fallback">0{index + 1}</div>}
                  <span className="project-visual-caption">ARADHY SINGHAL / ENGINEERING NOTES</span>
                </div>
                <div className="folio-project-info">
                  <div className="project-meta"><span className={project.status === 'Working' ? 'status-working' : 'status-prototype'}><i/>{project.status}</span><span>0{index + 1} — 0{projects.length}</span></div>
                  <h3>{project.title}</h3><p className="project-tagline">{project.tagline}</p><p className="project-summary">{project.summary}</p>
                  {project.metrics && <div className="project-metrics">{project.metrics.map(metric => <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}</div>}
                  <div className="project-tech">{project.techStack.slice(0, 6).map(tech => <span key={tech}>{tech}</span>)}</div>
                  <div className="project-actions"><button onClick={() => setSelectedProject(project)}>Explore case study <ArrowUpRight size={15}/></button>{project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer">Source code <ExternalLink size={13}/></a>}</div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="lab" className="folio-lab">
          <div className="lab-inner">
            <div className="lab-heading">
              <Eyebrow number="03">INTERACTIVE EXPERIMENT</Eyebrow>
              <h2>Give the grid<br/><em>a decision.</em></h2>
              <p>A small, explorable slice of MicroGrid Command. Change the hour and demand to see how its current dispatch rules respond. This is a demonstration of the software logic, not a live power system.</p>
              <div className="lab-note"><span>MODEL NOTE</span><p>Storage mode is selected above 160 kW or during the 18:00–22:00 evening window. A separate alert is raised at 200 kW.</p></div>
            </div>
            <div className="lab-console">
              <div className="lab-console-top"><span><i/> MICROGRID COMMAND / SIMULATION</span><span>LOCAL DEMO · 01</span></div>
              <div className="lab-controls">
                <label className="lab-control"><span>TIME OF DAY <strong>{String(demoHour).padStart(2,'0')}:00</strong></span><input type="range" min="0" max="23" value={demoHour} onChange={e => setDemoHour(Number(e.target.value))}/><small><span>00:00</span><span>23:00</span></small></label>
                <label className="lab-control"><span>DEMAND LOAD <strong>{demoDemand} kW</strong></span><input type="range" min="0" max="250" step="1" value={demoDemand} onChange={e => setDemoDemand(Number(e.target.value))}/><small><span>0 kW</span><span>250 kW</span></small></label>
              </div>
              <div className="lab-result" aria-live="polite">
                <div className="lab-result-symbol"><span>{storageMode ? '↗' : '↘'}</span></div>
                <div className="lab-result-copy"><span className="lab-result-label">RECOMMENDED SOURCE</span><h3>{storageMode ? 'Renewable storage' : 'Main grid'}</h3><p>{storageMode ? 'Route demand to the battery storage simulation.' : 'Keep the main grid as the selected source.'}</p></div>
                <div className="lab-result-status"><span className={overload ? 'alert-on' : 'alert-off'}><i/>{overload ? 'CRITICAL LOAD ALERT' : 'LOAD WITHIN ALERT LIMIT'}</span><strong>{demoDemand} <small>kW</small></strong></div>
              </div>
              <div className="lab-meter"><span style={{width: `${(demoDemand / 250) * 100}%`}}/></div>
              <div className="lab-console-foot"><span>DISPATCH THRESHOLD / 160 kW</span><span>ALERT THRESHOLD / 200 kW</span></div>
            </div>
          </div>
        </section>

        <section id="toolkit" className="folio-section folio-toolkit">
          <div className="toolkit-heading"><Eyebrow number="04">CURRENT TOOLKIT</Eyebrow><h2>Tools in the<br/><em>workshop.</em></h2><p>Technologies I've worked with in coursework, experiments and projects. No inflated skill bars — just an honest snapshot of what I'm using and learning.</p></div>
          <div className="toolkit-grid">{VERIFIED_SKILLS.map((skill, i) => <div className="toolkit-item" key={skill.id}><span>0{i + 1}</span><strong>{skill.name}</strong><small>{skill.categoryLabel}</small><ArrowUpRight size={15}/></div>)}</div>
          <div className="toolkit-foot"><span>ALWAYS IN PROGRESS</span><span>FOUNDATIONS FIRST. CURIOSITY ALWAYS.</span></div>
        </section>

        <section id="journey" className="folio-section folio-journey">
          <div className="journey-heading"><Eyebrow number="05">THE JOURNEY</Eyebrow><h2>Learning by<br/><em>showing up.</em></h2></div>
          <div className="journey-content">
            <div className="journey-education"><span className="journey-label"><GraduationCap size={15}/> EDUCATION / 2026—2030</span><h3>{EDUCATION_DATA.degree}</h3><p>{EDUCATION_DATA.field}</p><strong>{EDUCATION_DATA.institution}</strong><span className="journey-location"><MapPin size={13}/>{EDUCATION_DATA.location}</span></div>
            <div className="journey-events"><span className="journey-label"><Sparkles size={15}/> HACKATHONS & BUILDS</span>{HACKATHONS_DATA.map((event, i) => <div className="journey-event" key={event.id}><span className="event-number">0{i + 1}</span><div><h3>{event.name}</h3><p>{event.summary}</p><span className="event-project">PROJECT / {event.projectBuilt}</span></div><ArrowUpRight size={16}/></div>)}</div>
          </div>
        </section>

        <section id="contact" className="folio-contact">
          <div className="contact-top"><Eyebrow number="06">OPEN CHANNEL</Eyebrow><span>GOOD WORK STARTS WITH A CONVERSATION.</span></div>
          <h2>Have a problem<br/>worth <em>solving?</em></h2>
          <div className="contact-bottom"><p>I'm always up for thoughtful conversations, learning opportunities and building useful things with curious people.</p><a href={`mailto:${PERSONAL_INFO.socials.email}`} className="contact-email">Say hello <ArrowUpRight size={18}/></a></div>
        </section>
      </main>

      <footer className="folio-footer"><a href="#top" className="footer-signature">AS<span> / </span>ARADHY SINGHAL</a><div className="footer-socials"><a href={PERSONAL_INFO.socials.github} target="_blank" rel="noreferrer"><GithubIcon className="h-[15px] w-[15px]"/> GITHUB</a><a href={PERSONAL_INFO.socials.linkedin} target="_blank" rel="noreferrer"><LinkedinIcon className="h-[15px] w-[15px]"/> LINKEDIN</a><a href={`mailto:${PERSONAL_INFO.socials.email}`}><Mail size={15}/> EMAIL</a></div><span>© {new Date().getFullYear()} / BUILT WITH INTENTION.</span></footer>
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}

export default App;
