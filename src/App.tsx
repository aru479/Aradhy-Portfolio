import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Menu, X } from 'lucide-react';
import { FEATURED_PROJECTS, PERSONAL_INFO, VERIFIED_SKILLS } from './data/portfolioData';
import { Flight, Mark, Opening, Postmark } from './Flight';
import {
  GithubIcon, PythonIcon, HtmlIcon, CssIcon, MysqlIcon, GitIcon, VscodeIcon, AntigravityIcon
} from './components/common/Icons';

const links = [['Work','missions'],['About','about'],['Toolkit','skills'],['Journey','log']] as const;
const { github, linkedin, email } = PERSONAL_INFO.socials;
const asset = import.meta.env.BASE_URL + 'assets/';

function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [compact, setCompact] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const update = () => {
      setCompact(window.scrollY > 36);
      const ids = [...links.map(([,id]) => id), 'contact'];
      setActive(ids.reverse().find(id => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < innerHeight * .35) || '');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return <header className={'nav' + (compact || open ? ' solid' : '')}
    onKeyDown={e => { if (e.key === 'Escape' && open) { setOpen(false); trigger.current?.focus(); } }}
    onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
    <div className="wrap nav-inner">
      <a className="brand" href="#top" aria-label="Aradhy Singhal home" onClick={() => setOpen(false)}><Mark/>AS<span>.</span></a>
      <button ref={trigger} className="menu" aria-expanded={open} aria-controls="links" onClick={() => setOpen(!open)} aria-label={open?'Close menu':'Open menu'}>{open ? <X/> : <Menu/>}</button>
      <nav id="links" aria-label="Portfolio" className={open ? 'open' : ''}>
        {links.map(([name,id]) => <a key={id} href={'#'+id} aria-current={id === active ? 'location' : undefined} onClick={() => setOpen(false)}>{name}</a>)}
      </nav>
      <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>Get in touch <ArrowUpRight size={16}/></a>
    </div>
  </header>;
}

const prints = [
  {
    image: 'grid-print.svg', alt: 'Power lines crossing a valley at sunset',
    label: 'Energy · Working dashboard', event: 'HackSphere 3.0',
    question: 'When should a microgrid switch to battery power?',
    description: 'An hourly demand forecast helps a simulated microgrid decide when to draw from the grid and when to use storage.',
    approach: 'I used weather and time data to forecast demand. The dashboard applies switching rules to each hour, flags critical loads and shows how much charge remains in a simulated 800 kWh battery.',
    result: 'The local Ridge regression model had a root mean square error of 8.43 kW on held-out data. A 24-hour simulation shows how the switching decisions affect battery reserves. Physical meters and batteries are outside the simulation.'
  },
  {
    image: 'roam-print.svg', alt: 'Signal rings rising from a radio tower over the mountains',
    label: 'Connectivity · Prototype', event: 'Hackervilla, Nainital',
    question: 'Where does a message go when the signal drops?',
    description: 'An offline messaging prototype for travelers that explores how nearby devices could carry a queued message forward.',
    approach: 'At Hackervilla in Nainital, I worked with Team Zero Day Cartel on a simple idea. Give each message an ID and a timestamp, save it locally, then let a nearby peer forward it when a connection becomes available.',
    result: 'The prototype explores how to queue and forward messages. Radio hardware, encryption, field trials and real-world mesh coverage are still open questions.'
  }
];

function Project({ index }: { index: number }) {
  const project = FEATURED_PROJECTS[index];
  const print = prints[index];
  const dialog = useRef<HTMLDialogElement>(null);
  return <article className="project reveal">
    <button className="cover" onClick={() => dialog.current?.showModal()} aria-label={'Read about ' + project.title}>
      <span className="poster">
          <span className="print">
            <img src={asset + print.image} alt={print.alt} loading="lazy" width="1200" height="900"/>
            <svg className="transmission" viewBox="0 0 1200 900" fill="none" aria-hidden="true">
              {index === 0 ? <path pathLength="100" d="M-51 -53Q284 254 556 289Q782 518 948 487Q1047 543 1131 517Q1174 540 1212 531"/>
                : <circle cx="847" cy="176" r="44"/>}
            </svg>
          </span>
        <span className="open-project">View project <ArrowUpRight size={17}/></span>
      </span>
      <span className="project-meta label"><span>0{index+1}</span> {print.label}</span>
      <span className="project-name">{project.title} <ArrowUpRight/></span>
    </button>
    <p>{print.description}</p>
    <dialog className="detail" aria-labelledby={project.id} ref={dialog}
      onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
      <div className="detail-inner">
        <div className="detail-bar"><span className="label">{print.event}</span>
          <button onClick={() => dialog.current?.close()} aria-label="Close project"><X size={21}/></button>
        </div>
        <div className="detail-copy">
          <h3 id={project.id}>{project.title}</h3>
          <p className="question">{print.question}</p>
          <div className="stack">{project.techStack.map(name => <span key={name}>{name}</span>)}</div>
          <h4>How it works</h4><p>{print.approach}</p>
          <h4>{index === 0 ? 'What the model showed' : 'What the prototype covers'}</h4><p>{print.result}</p>
          {project.image && <img src={import.meta.env.BASE_URL + project.image.slice(1)} alt={project.title + ' architecture diagram'} loading="lazy"/>}
          <div className="actions">
            {project.githubUrl && <a className="pill" target="_blank" href={project.githubUrl} rel="noreferrer">Source code <ArrowUpRight size={17}/></a>}
            <a href="#contact" className="inline-link" onClick={() => dialog.current?.close()}>Discuss project <ArrowUpRight size={18}/></a>
          </div>
        </div>
      </div>
    </dialog>
  </article>;
}

function Work() {
  return <section id="missions" className="wrap section">
    <div className="reveal"><p className="label kicker"><span/>01 / Projects</p>
      <h2>Selected work<span>.</span></h2></div>
    <div className="projects">{prints.map((p,i) => <Project key={p.image} index={i}/>)}</div>
  </section>;
}

function About() {
  return <section id="about" className="about">
    <div className="wrap section bio">
      <figure className="portrait reveal">
        <img src={asset + 'aradhy-portrait.webp'} alt="Aradhy Singhal in a pinstripe suit" loading="lazy"/>
        <figcaption className="label">Aradhy Singhal <span>India / 2026</span></figcaption>
        <Postmark/>
      </figure>
      <div className="bio-copy reveal">
        <p className="label kicker"><span/>02 / About me</p><h2>Hi, I’m Aradhy<span>.</span></h2>
        <p>I’m a computer science student at Newton School of Technology, Rishihood University, in Sonipat. My focus is AI and machine learning.</p>
        <p>I like the part of a project where a prediction has to turn into a decision. If demand spikes at six, is there enough charge to make it through the evening? If a phone loses service, where should a message wait?</p>
        <p>Hackathons are where I get to put those questions in front of teammates and build a first answer together.</p>
        <a className="inline-link" target="_blank" rel="noreferrer" href={linkedin}>Connect on LinkedIn <ArrowUpRight size={18}/></a>
      </div>
    </div>
  </section>;
}

const icons = {Python: PythonIcon, HTML: HtmlIcon, CSS: CssIcon, MySQL: MysqlIcon, Git: GitIcon, GitHub: GithubIcon, VSCode: VscodeIcon, Antigravity: AntigravityIcon};
const categories = { all:'All', programming:'Programming', frontend:'Frontend', database:'Database', tools:'Tools' };

function Toolkit() {
  const [selected, setSelected] = useState('all');
  return <section className="wrap section toolkit" id="skills">
    <div className="reveal">
      <p className="label kicker"><span/>03 / Skills</p><h2>My toolkit<span>.</span></h2>
      <div className="filters" role="group" aria-label="Filter skills">
        {Object.entries(categories).map(([id,name]) => <button key={id} aria-pressed={selected === id} onClick={() => setSelected(id)}>{name}</button>)}
      </div>
      <ul key={selected} className="tools" aria-live="polite">
        {VERIFIED_SKILLS.filter(s => selected === 'all' || selected === s.category).map(s => {
          const Icon = icons[s.iconName];
          return <li key={s.id}><Icon className="tool-icon"/><div>{s.name}<small className="label">{categories[s.category]}</small></div></li>;
        })}
      </ul>
    </div>
  </section>;
}

const notes = [
  ['Education', 'B.Tech CSE (AI/ML)', 'Newton School of Technology at Rishihood University, Sonipat.'],
  ['Hackathon', 'HackSphere 3.0', 'Built MicroGrid Command to explore how energy forecasts can guide decisions about storage.'],
  ['Hackathon', 'Hackervilla, Nainital', 'Worked with Team Zero Day Cartel on ROAMNET, a messaging prototype for travelers.'],
  ['Today', 'Independent projects', 'Practicing Python and exploring how machine learning models behave when the data changes.']
];

function Journey() {
  return <section id="log" className="wrap section journey">
    <div className="reveal"><p className="label kicker"><span/>04 / Field notes</p><h2>My journey<span>.</span></h2></div>
    <ol>{notes.map(([type,title,body]) => <li key={title} className="reveal">
      <span className="label">{type}</span><h3>{title}</h3><p>{body}</p>
    </li>)}</ol>
  </section>;
}

function Contact() {
  const [message, setMessage] = useState('');
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = async () => {
    try { await navigator.clipboard.writeText(email); setMessage('Copied'); }
    catch { setMessage('Select the address to copy'); }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMessage(''), 2800);
  };
  return <footer id="contact">
    <div className="wrap">
      <div className="mail reveal">
        <div><p className="label kicker"><span/>05 / Contact</p>
          <h2>Drop a line<span>.</span></h2>
          <p>Have an internship, a hackathon team or an idea in mind? I’d love to hear about it.</p>
          <div className="address">
            <a href={'mailto:' + email}>{email}</a>
            <button onClick={copy} aria-label="Copy email address" title="Copy email">{message === 'Copied' ? <Check size={18}/> : <Copy size={18}/>}</button>
            <span role="status">{message}</span>
          </div>
        </div>
        <img className="mail-plane" src={asset + 'plane.svg'} alt="" loading="lazy"/>
      </div>
      <div className="footer-bar">
        <small>© {new Date().getFullYear()} Aradhy Singhal</small>
        <a href={github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15}/></a>
        <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15}/></a>
        <a href="#top">Back to top <ArrowUp size={15}/></a>
      </div>
    </div>
  </footer>;
}

const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
function readFlag(key: string) {
  try { return sessionStorage.getItem(key) === 'yes'; } catch { return false; }
}
function remember(key: string, value: boolean) {
  try { sessionStorage.setItem(key, value ? 'yes' : 'no'); } catch { /* Storage may be blocked. */ }
}

export function App() {
  const [reduced, setReduced] = useState(motionQuery.matches);
  const [paused, setPaused] = useState(() => readFlag('flight-paused'));
  const [intro, setIntro] = useState(() =>
    (!location.hash || location.hash === '#top') && !motionQuery.matches && !paused && !readFlag('opened')
  );
  const finish = useCallback(() => { remember('opened',true); setIntro(false); }, []);
  useEffect(() => {
    const change = () => { setReduced(motionQuery.matches); if (motionQuery.matches) finish(); };
    motionQuery.addEventListener('change',change);
    return () => motionQuery.removeEventListener('change',change);
  }, [finish]);
  useEffect(() => {
    if (intro) return;
    const id = location.hash.slice(1);
    if (id === 'top') window.scrollTo({ top: 0, behavior: 'instant' });
    else if (id) document.getElementById(id)?.scrollIntoView({behavior:'instant'});
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('waiting');
          observer.unobserve(entry.target);
        }
      });
    }, {rootMargin: '0px 0px 40px'});
    document.querySelectorAll('.reveal').forEach(el => {
      if (el.getBoundingClientRect().top < innerHeight) return;
      el.classList.add('waiting');
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, [intro]);

  return <>
    {intro && <Opening finish={finish}/>}
    <div className={paused || reduced ? 'site still' : 'site'}
      ref={node => { node?.toggleAttribute('inert', intro); }}>
    <a className="skip" href="#main">Skip to content</a>
    <Nav/>
    <main id="main">
      <Flight paused={paused} reduced={reduced} toggle={() => { remember('flight-paused',!paused); setPaused(!paused); }}
        replay={() => {
          if (location.hash) history.replaceState(null, '', '#top');
          window.scrollTo({ top: 0, behavior:'instant' });
          setPaused(false);
          remember('flight-paused',false);
          setIntro(true);
        }}/>
      <Work/><About/><Toolkit/><Journey/>
    </main>
    <Contact/>
    </div>
  </>;
}

export default App;
