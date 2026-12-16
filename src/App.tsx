import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Menu, X } from 'lucide-react';
import { FEATURED_PROJECTS, PERSONAL_INFO, VERIFIED_SKILLS } from './data/portfolioData';
import { Hero, Monogram, Pointer, Ribbon, MotionSwitch } from './Signature';
import {
  GithubIcon, PythonIcon, HtmlIcon, CssIcon, MysqlIcon, GitIcon, VscodeIcon, AntigravityIcon
} from './components/common/Icons';

import {Commands,SearchButton} from './Commands';
import {Sun} from './Sun';
import {Eclipse, Lab} from './Divine';
import {Atmosphere} from './Atmosphere';

const links = [['About','about'],['Work','missions'],['Lab','lab'],['Toolkit','skills'],['Journey','log']] as const;
const { github, linkedin, email } = PERSONAL_INFO.socials;
const asset = import.meta.env.BASE_URL + 'assets/';

function Nav({paused,toggle}:{paused:boolean;toggle:()=>void}) {
  const menu=useRef<HTMLDialogElement>(null);
  const [current,setCurrent]=useState(0);
  useEffect(()=>{
    const update=()=>setCurrent(destinations.slice(0,7).reduce((a,[,id],i)=>(document.getElementById(id)?.getBoundingClientRect().top??Infinity)<innerHeight*.48?i:a,0));
    update();window.addEventListener('scroll',update,{passive:true});
    return ()=>window.removeEventListener('scroll',update);
  },[]);
  return <>
    <header className="dock">
      <a href="#opening" aria-label="Replay opening"><Monogram/></a>
      <a className="chapter micro" href={'#'+destinations[current][1]}><b key={current}>0{current}</b> {destinations[current][0]}</a>
      <SearchButton/><MotionSwitch paused={paused} toggle={toggle}/>
      <button className="menu" aria-haspopup="dialog" onClick={()=>menu.current?.showModal()}>Index <Menu size={19}/></button>
    </header>
    <dialog className="directory" ref={menu} aria-label="Section index">
      <header><Monogram/><button onClick={()=>menu.current?.close()}>Close <X/></button></header>
      <nav>{destinations.slice(0,7).map(([name,id],i)=><a key={id} href={'#'+id} aria-current={current===i?'location':undefined} onClick={()=>menu.current?.close()}><small className="micro">0{i}</small>{name}<ArrowUpRight/></a>)}</nav>
      <a href="#opening" onClick={()=>menu.current?.close()} className="micro">Replay opening ↗</a>
    </dialog>
  </>;
}

const additional = [
  {
    title: 'BrandGuard', label: 'Team Odyssey · CodeZen India 2026',
    description: 'Our team built a review tool for drafts that might conflict with brand guidelines. It compares claims with approved sources, flags rule violations and gives the final decision to a human reviewer.',
    tools: 'Next.js / TypeScript / Gemini', repo: 'odyssey-governance', live: 'https://odyssey-governance-three.vercel.app/'
  },
  {
    title: 'Social Communication Hub', label: 'Course study tool',
    description: 'A study space for Rishihood University’s Social Communication course. Animated sequences break down topics such as the stages of an interview so students can step through them at their own pace.',
    tools: 'React / Vite / Framer Motion', repo: 'social-communication-hub', live: 'https://aru479.github.io/social-communication-hub/'
  },
  {
    title: 'SAE Study Hub', label: 'Revision tool',
    description: 'A searchable collection of System & AI Essentials lectures and worksheets. Students can review notes, practice with instant feedback and print revision material from the browser.',
    tools: 'HTML / CSS / JavaScript', repo: 'Aradhy-', live: 'https://aru479.github.io/Aradhy-/'
  }
];

const prints = [
  {
    image: 'grid-print.svg', alt: 'Power lines crossing a valley at sunset',
    label: 'Energy · Working dashboard', event: 'HackSphere 3.0',
    question: 'When should a microgrid switch to battery power?',
    description: 'An hourly demand forecast helps a simulated microgrid decide when to draw from the grid and when to use storage.',
    approach: 'The Flask dashboard takes weather and time data and forecasts hourly demand, with a local Ridge regression fallback. The dashboard applies switching rules to each hour, flags critical loads and shows how much charge remains in a simulated 800 kWh battery.',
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
  return <article className="project reveal" id={'project-'+index}>
    <button className="cover" onClick={() => dialog.current?.showModal()} aria-label={'Read about ' + project.title}>
      <span className="poster">
          <span className="print">
            <img src={asset + print.image} alt={print.alt} loading="lazy" width="1200" height="900"/>
            <svg className="transmission" viewBox="0 0 1200 900" fill="none" aria-hidden="true">
              {index === 0 ? <path pathLength="100" d="M-51 -53Q284 254 556 289Q782 518 948 487Q1047 543 1131 517Q1174 540 1212 531"/>
                : <circle cx="847" cy="176" r="44"/>}
            </svg>
          </span>
        <span className="project-event micro">{print.event}</span><span className="open-project"><ArrowUpRight size={23}/></span>
      </span>
          </button>
    <div className="project-info">
      <span className="project-meta micro">P—0{index + 1} &nbsp; / &nbsp; {print.label}</span>
      <h3>{project.title}</h3>
      <p>{print.description}</p>
      <p className="tools-line micro">{project.techStack.slice(0, 3).join('  /  ')}</p>
      <button className="text-link" onClick={() => dialog.current?.showModal()}>Read case study <ArrowUpRight size={18}/></button>
    </div>
    <dialog className="detail" onClose={()=>{if(location.hash==='#project-'+index)history.replaceState(null,'','#missions')}} aria-labelledby={project.id} ref={dialog}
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

const destinations: [string,string][] = [
  ['Home','top'], ...links.map(([name,id]):[string,string]=>[name,id]), ['Contact','contact'],
  ...[...FEATURED_PROJECTS.slice(0,2),...additional].map((p,i):[string,string]=>[p.title,'project-'+i]),
  ['Replay opening','opening']
];

function Work() {
  return <section id="missions" className="wrap section">
    <div className="reveal"><p className="label kicker"><span/>02 / Projects</p>
      <h2>Exhibition <em>01—05</em></h2>
      <nav className="exhibit-nav">{destinations.slice(7,12).map(([name,id],i)=><a key={id} href={'#'+id}><small>0{i+1}</small>{name}</a>)}</nav></div>
    <div className="projects">{prints.map((p,i) => <Project key={p.image} index={i}/>)}</div>
    <div className="archive reveal">
      <h3 className="micro">Collaborations &amp; learning tools</h3>
      {additional.map((item,i) => <details key={item.repo} id={'project-'+(i+2)}>
        <summary><svg className="insignia" aria-hidden="true" viewBox="0 0 200 132" fill="none" stroke="currentColor">
            {Array.from({length:12},(_,j)=> i===0 ? <path key={j} transform={'translate('+j*5+' 0)'} d="M30 25L72 8 114 25Q114 100 72 122Q30 100 30 25Z"/> : i===1 ? <ellipse key={j} cx={36+j*11.5} cy="66" rx="31" ry={25+32*Math.abs(Math.sin(j*.48))}/> : <path key={j} transform={'translate(0 '+j*5+')'} d="M14 8L100 34 186 8V40L100 68 14 40Z"/>)}
          </svg><span className="micro">P—0{i+3}</span>{item.title}<span className="micro">{item.label}</span><b aria-hidden="true">+</b></summary>
        <div className="archive-body">
          <p>{item.description}</p>
          <small className="micro">{item.tools}</small>
          <div className="actions">
            <a href={item.live} target="_blank" rel="noreferrer" className="text-link">Live site <ArrowUpRight size={17}/></a>
            <a href={github + '/' + item.repo} target="_blank" rel="noreferrer" className="inline-link">GitHub <ArrowUpRight size={17}/></a>
          </div>
        </div>
      </details>)}
    </div>
  </section>;
}

function About() {
  return <section id="about" className="about">
    <div className="wrap section bio">
      <div className="bio-title reveal">
        <p className="label kicker"><span/>01 / About me</p>
        <h2>What comes <em>after</em><br/> a prediction?</h2>
        </div><div className="field-photo reveal"><img loading="lazy" src={asset+"aradhy-portrait.webp"} alt="Aradhy Singhal"/><Ribbon/><span className="micro">Sonipat / IN</span>
      </div>
      <div className="bio-copy reveal">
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
      <p className="label kicker"><span/>04 / Skills</p><h2>Working <em>tools</em></h2>
      <div className="filters" role="group" aria-label="Filter skills">
        {Object.entries(categories).map(([id,name]) => <button key={id} aria-pressed={selected === id} onClick={() => setSelected(id)}>{name}</button>)}
      </div>
      <ul key={selected} data-group={selected} className="tools" aria-live="polite">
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
  ['Competition', 'CodeZen India 2026', 'Worked with Team Odyssey on BrandGuard, a tool for reviewing drafts against brand guidelines.'],
  ['Today', 'Independent projects', 'Practicing Python and exploring how machine learning models behave when the data changes.']
];

function Journey() {
  const [page,setPage]=useState(0);
  const [type,title,description]=notes[page];
  return <section id="log" className="wrap section journey">
    <div className="reveal"><p className="label kicker">05 / Journey</p><h2>Field <em>journal</em></h2></div>
    <div className="journal">
      <div className="records">{notes.map(([,name],i)=><button key={name} aria-pressed={page===i} onClick={()=>setPage(i)}><small className="micro">0{i+1}</small>{name}<ArrowUpRight/></button>)}</div>
      <div className="paper" key={page} aria-live="polite">
        <span className="label">{type}　 /　 0{page+1} of 05</span>
        <h3>{title}</h3><p>{description}</p>
        <button className="text-link" onClick={()=>setPage((page+1)%notes.length)}>Next entry ↗</button>
      </div>
    </div>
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
        <div><p className="label kicker"><span/>06 / Contact</p>
          <h2>Get in <em>touch</em></h2>
          <p>Have an internship, a hackathon team or an idea in mind? I’d love to hear about it.</p>
          <div className="address"><span className="micro mail-label">Direct email</span>
            <a href={'mailto:' + email}>{email}</a>
            <button onClick={copy} aria-label="Copy email address" title="Copy email">{message === 'Copied' ? <Check size={18}/> : <Copy size={18}/>}</button>
            <span role="status">{message}</span>
          </div>
        </div>
        <Sun/>
      </div>
      <div className="footer-bar">
        <small>© {new Date().getFullYear()} Aradhy Singhal</small>
        <a href={github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15}/></a>
        <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15}/></a>
        <a href="#opening">Replay opening</a><a href="#top">Back to top <ArrowUp size={15}/></a>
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
  const [route,setRoute]=useState(0);
  const [intro, setIntro] = useState(() => (!location.hash && !readFlag('entered-divine')) || location.hash === '#opening');
  const finish = useCallback(() => { remember('entered-divine',true); window.location.hash = 'top'; }, []);
  const toggle = () => { remember('flight-paused',!paused); setPaused(!paused); };
  useEffect(() => {
    const change = () => setReduced(motionQuery.matches);
    const onRoute = () => {
      setIntro(location.hash==='#opening'||(!location.hash&&!readFlag('entered-divine')));
      setRoute(n=>n+1);
    };
    motionQuery.addEventListener('change',change);
    window.addEventListener('hashchange',onRoute);
    return () => {
      motionQuery.removeEventListener('change',change);
      window.removeEventListener('hashchange',onRoute);
    };
  }, []);
  useEffect(() => {
    const id = location.hash.slice(1);
    if (intro || id === 'top') window.scrollTo({ top: 0, behavior: 'instant' });
    if (intro) return;
    if (id && id !== 'top') document.getElementById(id)?.scrollIntoView({behavior:'instant'});
    if (id === 'top') document.getElementById('main')?.focus({preventScroll:true});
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

  useEffect(()=>{
    if(intro)return;
    const id=location.hash.slice(1);
    const target=document.getElementById(id);
    document.querySelectorAll<HTMLDialogElement>('dialog.detail[open]').forEach(d=>{
      if(!target?.contains(d))d.close();
    });
    if(!target)return;
    if(id.startsWith('project-')){
      if(target instanceof HTMLDetailsElement)target.open=true;
      target.scrollIntoView({block:'start',behavior:'instant'});
      target.querySelector('dialog')?.showModal();
      target.querySelector('summary')?.focus({preventScroll:true});
    }else if(route){
      target.scrollIntoView({block:'start'});
      target.tabIndex=-1;
      target.focus({preventScroll:true});
    }
  },[route,intro]);

  const still = paused || reduced;
  return <div className={still ? 'site still' : 'site'}>
    <Atmosphere still={still} intro={intro}/><Pointer disabled={still}/><Commands items={destinations}/>
    {intro ? <Eclipse enter={finish} paused={still} toggle={toggle}/> : <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav paused={still} toggle={toggle}/>
      <main id="main" tabIndex={-1}>
        <Hero/><About/><Work/><Lab/><Toolkit/><Journey/>
      </main>
      <Contact/>
    </>}
  </div>;
}

export default App;
