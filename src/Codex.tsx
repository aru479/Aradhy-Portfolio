import {useRef,useState,useEffect} from 'react';
import {Check,Copy,ArrowUpRight} from 'lucide-react';
import { FEATURED_PROJECTS, PERSONAL_INFO, VERIFIED_SKILLS } from './data/portfolioData';
import {GithubIcon, PythonIcon, HtmlIcon, CssIcon, MysqlIcon, GitIcon, VscodeIcon, AntigravityIcon} from './components/common/Icons';
import {Lab} from './Lab';
const {github,linkedin,email}=PERSONAL_INFO.socials;
const asset=import.meta.env.BASE_URL+'assets/';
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

function About() {
  return <section id="about" className="about">
    <div className="wrap section bio">
      <div className="bio-title reveal">
        <p className="label kicker"><span/>Overworld / Player book</p>
        <h2>Aradhy Singhal</h2>
        </div><div className="field-photo reveal"><img loading="lazy" src={asset+"aradhy-portrait.webp"} alt="Aradhy Singhal"/><span className="micro">Sonipat / IN</span>
      </div>
      <div className="bio-copy reveal">
        <p>{PERSONAL_INFO.headline}</p><p>I’m a computer science student at Newton School of Technology, Rishihood University, in Sonipat. My focus is AI and machine learning.</p>
        <p>I’m exploring what happens after a prediction. My current focus is turning demand forecasts into decisions about battery storage.</p><p>I like the part of a project where a prediction has to turn into a decision. If demand spikes at six, is there enough charge to make it through the evening? If a phone loses service, where should a message wait?</p>
        <p>Hackathons are where I get to put those questions in front of teammates and build a first answer together.</p>
        <a className="inline-link" target="_blank" rel="noreferrer" href={linkedin}>Connect on LinkedIn <ArrowUpRight size={18}/></a>
      </div>
    </div>
  </section>;
}

const icons = {Python: PythonIcon, HTML: HtmlIcon, CSS: CssIcon, MySQL: MysqlIcon, Git: GitIcon, GitHub: GithubIcon, VSCode: VscodeIcon, Antigravity: AntigravityIcon};
const categories = { all:'All', programming:'Programming', frontend:'Frontend', database:'Database', tools:'Tools' };

function Toolkit() {
  const [item,choose]=useState('');
  const [selected, setSelected] = useState('all');
  return <section className="wrap section toolkit" id="skills">
    <div className="reveal">
      <p className="label kicker"><span/>Forge / Inventory</p><h2>Tool inventory</h2>
      <div className="filters" role="group" aria-label="Filter skills">
        {Object.entries(categories).map(([id,name]) => <button key={id} aria-pressed={selected === id} onClick={() => {setSelected(id);choose('')}}>{name}</button>)}
      </div>
      <ul key={selected} data-group={selected} className="tools" aria-live="polite">
        {VERIFIED_SKILLS.filter(s => selected === 'all' || selected === s.category).map(s => {
          const Icon = icons[s.iconName];
          return <li key={s.id}><button title={s.name+" / "+categories[s.category]} onClick={()=>choose(s.name)}><Icon className="tool-icon"/><div>{s.name}<small className="label">{categories[s.category]}</small></div></button></li>;
        })}
      </ul><p role="status">{item?'Equipped · '+item:'Select a tool to equip it.'}</p>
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

function Journey({start}:{start:number}) {
  const [page,setPage]=useState(start);
  const [type,title,description]=notes[page];
  return <section id="log" className="wrap section journey">
    <div className="reveal"><p className="label kicker">The End / Advancements</p><h2>Field <em>journal</em></h2></div>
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
  return <section id="contact">
    <div className="wrap">
      <div className="mail reveal">
        <div><p className="label kicker"><span/>The End / Contact</p>
          <h2>Get in <em>touch</em></h2>
          <p>Have an internship, a hackathon team or an idea in mind? I’d love to hear about it.</p>
          <div className="address"><span className="micro mail-label">Direct email</span>
            <a href={'mailto:' + email}>{email}</a>
            <button onClick={copy} aria-label="Copy email address" title="Copy email">{message === 'Copied' ? <Check size={18}/> : <Copy size={18}/>}</button>
            <span role="status">{message}</span>
          </div>
        </div>

      </div>
      <div className="footer-bar">
        <small>© {new Date().getFullYear()} Aradhy Singhal</small>
        <a href={github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15}/></a>
        <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15}/></a>
        <a href="#opening">Replay opening</a><a href="#top">Return to spawn </a>
      </div>
    </div>
  </section>;
}

export const projectNames=[...FEATURED_PROJECTS.slice(0,2),...additional].map(p=>p.title);
function Project({i}:{i:number}){
 const p=FEATURED_PROJECTS[i],print=prints[i],other=additional[i-2];
 const names=['Energy Citadel','Signal Archipelago','Archive Fortress','Knowledge Library','Learning Vault'];
 return <article>
  <small>Nether / {names[i]}</small><h2>{projectNames[i]}</h2>
  {print?<><img className="print" src={asset+print.image} alt={print.alt}/>
   <small>{print.event} · {print.label}</small><h3>{print.question}</h3><p>{print.description}</p>
   <div className="tags">{p.techStack.map(t=><span key={t}>{t}</span>)}</div>
   <h3>How it works</h3><p>{print.approach}</p><p>{print.result}</p>
   {p.image&&<img className="diagram" src={import.meta.env.BASE_URL+p.image.slice(1)} alt={p.title+' technical diagram'}/>}
   {p.githubUrl&&<a href={p.githubUrl} target="_blank" rel="noreferrer">Source code ↗</a>}
   {i===0&&<a href="#lab">Try the simulation →</a>}<a href="#contact">Discuss project</a>
  </>:<>
   <div className={'relic art'+i} aria-hidden="true">{Array.from({length:11},(_,j)=><i key={j} style={{transform:'translateX('+((j-5)*11)+'px) rotate('+(j-5)*(i+1)*3+'deg)'}}/>)}</div>
   <small>{other.label}</small><p>{other.description}</p><h3>{other.tools}</h3>
   <a href={other.live} target="_blank" rel="noreferrer">Live site ↗</a><a href={github+'/'+other.repo} target="_blank" rel="noreferrer">GitHub ↗</a>
  </>}
  <hr/><a href={'#project-'+((i+1)%5)}>Next · {projectNames[(i+1)%5]} →</a>
 </article>
}
export function Content({id}:{id:string}){
 if(id==='about')return <About/>;
 if(id==='contact')return <Contact/>;
 if(id==='lab')return <Lab/>;
 if(id==='skills')return <Toolkit/>;
 if(id==='experiments')return <><small>Forge / Experiments</small><h2>Prototypes</h2><a href="#lab">Dispatch rules simulation →</a><a href="#project-1">ROAMNET · offline queue prototype →</a></>;
 if(id.startsWith('project-'))return <Project i={Number(id.slice(-1))}/>;
 return <Journey start={id.startsWith('note-')?Number(id.slice(-1)):0}/>;
}
