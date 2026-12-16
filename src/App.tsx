import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, ArrowRight, Mail, Menu, X, GraduationCap, Sparkles } from 'lucide-react';
import { PERSONAL_INFO, VERIFIED_SKILLS } from './data/portfolioData';
import { GithubIcon, LinkedinIcon, PythonIcon, HtmlIcon, CssIcon, MysqlIcon, GitIcon, VscodeIcon, AntigravityIcon } from './components/common/Icons';

const navItems = [['About','#about'],['Missions','#missions'],['Skills','#skills'],['Flight log','#log'],['Contact','#contact']] as const;
const ease = [0.22,1,0.36,1] as const;

function useProgress() {
  const [progress,setProgress]=useState(0);
  useEffect(()=>{
    let raf=0;
    const update=()=>{if(raf)return;raf=requestAnimationFrame(()=>{const max=document.documentElement.scrollHeight-innerHeight;setProgress(max>0?scrollY/max:0);raf=0;});};
    update();addEventListener('scroll',update,{passive:true});addEventListener('resize',update);
    return()=>{removeEventListener('scroll',update);removeEventListener('resize',update);cancelAnimationFrame(raf);};
  },[]);
  return progress;
}

function SiteNav(){
  const [open,setOpen]=useState(false),[active,setActive]=useState('top'),[scrolled,setScrolled]=useState(false);
  useEffect(()=>{
    const update=()=>{setScrolled(scrollY>30);let current='top';for(const id of ['about','missions','skills','log','contact']){const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<innerHeight*.45)current=id;}setActive(current);};
    update();addEventListener('scroll',update,{passive:true});return()=>removeEventListener('scroll',update);
  },[]);
  useEffect(()=>{if(!open)return;const prev=document.body.style.overflow;document.body.style.overflow='hidden';const esc=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false);};addEventListener('keydown',esc);return()=>{document.body.style.overflow=prev;removeEventListener('keydown',esc);};},[open]);
  return <header className={`editorial-nav ${scrolled?'is-scrolled':''}`}>
    <a className="editorial-brand" href="#top" aria-label="Aradhy Singhal home"><span className="brand-symbol">AS<span>.</span></span><span><b>ARADHY SINGHAL</b><small>CSE / AI·ML</small></span></a>
    <nav className="editorial-links" aria-label="Primary navigation">{navItems.map(([label,href])=><a key={href} href={href} className={active===href.slice(1)?'active':''}>{label}</a>)}</nav>
    <a className="editorial-talk" href="#contact">LET’S TALK <ArrowUpRight size={14}/></a>
    <button className="editorial-menu" onClick={()=>setOpen(v=>!v)} aria-label={open?'Close menu':'Open menu'} aria-expanded={open}>{open?<X/>:<Menu/>}</button>
    <AnimatePresence>{open&&<motion.div className="editorial-mobile" initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}><nav>{navItems.map(([label,href],i)=><a key={href} href={href} onClick={()=>setOpen(false)}><small>0{i+1}</small>{label}<ArrowUpRight size={16}/></a>)}</nav><span>ARADHY SINGHAL · INDIA</span></motion.div>}</AnimatePresence>
  </header>;
}

function OpeningScreen({onEnter}:{onEnter:()=>void}){
 const lines=['ARADHY','SINGHAL'];
 const letters=(s:string,delay:number)=>s.split('').map((ch,i)=><motion.span key={i} className="opening-letter" initial={{y:'115%',opacity:0,rotateX:-65}} animate={{y:0,opacity:1,rotateX:0}} transition={{duration:.72,delay:delay+i*.045,ease}}>{ch}</motion.span>);
 return <motion.div className="opening-screen" initial={{opacity:1}} exit={{opacity:0,filter:'blur(10px)'}} transition={{duration:.75,ease}} aria-label="Portfolio opening">
  <div className="opening-grain"/><div className="opening-grid"/>
  <div className="opening-top mono"><span>AS<span className="opening-dot">.</span> / PERSONAL PORTFOLIO</span><span>INDEPENDENTLY BUILT · 2026</span></div>
  <div className="opening-center opening-layout">
   <div className="opening-copy">
    <motion.div className="opening-symbol" initial={{scale:.72,opacity:0,rotate:-28}} animate={{scale:1,opacity:1,rotate:0}} transition={{duration:1.1,ease,delay:.1}}><span>AS</span><i/><b/><em/></motion.div>
    <p className="opening-eyebrow mono"><span/> A STUDENT OF CODE. CURIOUS ABOUT WHAT CONNECTS.</p>
    <h1 className="opening-title"><span>{letters(lines[0],.25)}</span><span className="opening-outline">{letters(lines[1],.52)}</span></h1>
    <motion.p className="opening-subtitle" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:1.35,duration:.7}}>Follow a question. Make it work. See what breaks.</motion.p>
    <motion.button className="opening-enter mono" onClick={onEnter} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:1.6,duration:.6}}>ENTER PORTFOLIO <ArrowUpRight size={15}/></motion.button>
   </div>
   <motion.figure className="opening-portrait" initial={{opacity:0,y:30,scale:.96}} animate={{opacity:1,y:0,scale:1}} transition={{duration:1.05,delay:.4,ease}}>
    <div className="opening-portrait-glow"/>
    <div className="opening-portrait-frame"><img src={`${import.meta.env.BASE_URL}assets/aradhy-portrait.webp`} alt="Aradhy Singhal in a dark pinstripe suit" fetchPriority="high"/></div>
    <figcaption className="mono"><span>ARADHY SINGHAL</span><span>THE BUILDER / 001</span></figcaption>
   </motion.figure>
  </div>
  <div className="opening-bottom mono"><span>COMPUTER SCIENCE / AI·ML</span><span>SCROLL LESS. EXPLORE MORE. <i/></span><button onClick={onEnter}>SKIP INTRO ↗</button></div>
 </motion.div>;
}

function Hero(){
 const [pointer,setPointer]=useState({x:0,y:0});
 return <section className="editorial-hero studio-hero" id="top" onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();setPointer({x:(e.clientX-r.left)/r.width-.5,y:(e.clientY-r.top)/r.height-.5});}}>
  <div className="hero-atmosphere" aria-hidden="true"/>
  <div className="studio-grid-overlay" aria-hidden="true"/>
  <div className="hero-index mono"><span><i/> INDEPENDENT BUILDER / INDIA</span><span>PORTFOLIO — 2026</span></div>
  <div className="studio-hero-layout">
   <div className="studio-copy">
    <div className="hero-mainline mono"><span>COMPUTER SCIENCE / AI·ML</span><span>29° N / 77° E</span></div>
    <p className="studio-pretitle mono"><Sparkles size={13}/> I BUILD TO MAKE COMPLEX SYSTEMS LEGIBLE.</p>
    <h1 className="studio-name"><span>ARADHY</span><em>SINGHAL<span>.</span></em></h1>
    <div className="studio-role mono">B.TECH / CSE · AI & MACHINE LEARNING</div>
    <p className="studio-lede">From energy dashboards to offline-first messaging, I build small systems to explore big constraints—and show clearly what they can and cannot do.</p>
    <div className="hero-actions"><a className="hero-primary" href="#missions">EXPLORE MY WORK <ArrowUpRight size={15}/></a><a className="hero-secondary" href="#about">GET TO KNOW ME <ArrowDownRight size={15}/></a></div>
    <div className="studio-bottomline mono"><span>ENERGY / RESILIENCE / SYSTEMS</span><span>SCROLL TO EXPLORE ↓</span></div>
   </div>
   <div className="studio-art" style={{'--px':`${pointer.x*18}px`,'--py':`${pointer.y*18}px`} as React.CSSProperties} aria-label="Abstract visual representing ideas and connected systems">
    <div className="studio-art-label mono"><span>FIG. 01 / SYSTEMS IN MOTION</span><span>AS—001</span></div>
    <div className="studio-art-stage">
     <div className="studio-aura aura-one"/><div className="studio-aura aura-two"/>
     <div className="studio-ring ring-outer"/><div className="studio-ring ring-mid"/><div className="studio-ring ring-inner"/>
     <div className="studio-orbit orbit-a"/><div className="studio-orbit orbit-b"/>
     <div className="studio-relay-orbit" aria-hidden="true"><span className="studio-relay-object"><svg viewBox="0 0 28 18" role="presentation"><path d="M3 3.5h20a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5H3A1.5 1.5 0 0 1 1.5 13V5A1.5 1.5 0 0 1 3 3.5ZM24.5 7H27v4h-2.5"/><path className="relay-charge" d="m13.5 4.7-4 5h3l-1 3.5 4.5-5.7h-3.2l.7-2.8Z"/></svg></span></div>
     <div className="studio-core"><span>AS</span><i>BUILD / 001</i></div>
     <div className="studio-node node-a"/><div className="studio-node node-b"/><div className="studio-node node-c"/>
     <div className="studio-cross cross-a"/><div className="studio-cross cross-b"/>
     <div className="studio-coordinate coordinate-a mono">DEMAND<br/>→ DISPATCH</div><div className="studio-coordinate coordinate-b mono">QUEUE<br/>→ RELAY</div>
    </div>
    <div className="studio-art-foot mono"><span>TWO QUESTIONS, STILL OPEN</span><span>ALWAYS IN PROGRESS <i/></span></div>
    <div className="studio-sideword mono">CREATIVE ENGINEERING</div>
   </div>
  </div>
  <div className="hero-edge mono"><span>LEARN / BUILD / REFINE</span><span>01 — 05</span></div>
 </section>;
}

function About(){
  return <section id="about" className="editorial-section about-editorial"><div className="editorial-wrap">
    <header className="editorial-section-head"><p className="eyebrow mono"><span>01</span><i/> ABOUT / THE BUILDER</p><motion.div className="section-title-row" initial={{opacity:0,y:24,filter:'blur(8px)'}} whileInView={{opacity:1,y:0,filter:'blur(0px)'}} viewport={{once:true,amount:.25}} transition={{duration:.85,ease}}><h2>Hi, I’m <em>Aradhy.</em></h2><p>I start with a constraint, then build small experiments that make it easier to reason about.</p></motion.div></header>
    <div className="about-editorial-grid"><div className="about-copy"><p className="mono tiny-kicker">A SHORT INTRODUCTION</p><motion.p className="about-statement" initial={{opacity:0,y:22,filter:'blur(8px)'}} whileInView={{opacity:1,y:0,filter:'blur(0px)'}} viewport={{once:true,amount:.35}} transition={{duration:.8,ease}}>I’m interested in software that helps people reason about <em>systems they can’t see all at once.</em></motion.p><motion.p className="about-body" initial={{opacity:0,y:18,filter:'blur(7px)'}} whileInView={{opacity:1,y:0,filter:'blur(0px)'}} viewport={{once:true,amount:.35}} transition={{duration:.8,delay:.08,ease}}>One project explores how a microgrid might balance demand, storage and critical loads. Another starts with a different constraint: what if the network disappears? I’m learning by building prototypes, checking assumptions, and being clear about what is simulated and what still needs real-world testing.</motion.p><motion.p className="about-signature" initial={{opacity:0,y:15}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.35}} transition={{duration:.8,delay:.16,ease}}>Make the invisible legible.</motion.p></div><div className="about-data"><div className="data-top mono">PROFILE / 2026 <span>INDIA</span></div><div className="data-row"><small>PROGRAM</small><b>B.Tech CSE (AI/ML)</b></div><div className="data-row"><small>INSTITUTION</small><b>Newton School of Technology</b></div><div className="data-row"><small>UNIVERSITY</small><b>Rishihood University</b></div><div className="data-row"><small>LOCATION</small><b>Sonipat, Haryana</b></div><div className="data-row"><small>MODE</small><b><i/> LEARNING / BUILDING</b></div></div></div>
    <div className="about-principle-row"><div><small>01 / PRINCIPLE</small><b>Name the constraint.</b><p>Understand what limits the system before choosing a tool.</p></div><div><small>02 / PRINCIPLE</small><b>Make a model.</b><p>Turn an idea into something that can be inspected and questioned.</p></div><div><small>03 / PRINCIPLE</small><b>Show the boundary.</b><p>Be clear about what works, what is simulated, and what remains open.</p></div></div>
  </div></section>;
}

const missions=[
 {number:'01',name:'MicroGrid Command',descriptor:'ENERGY / INTELLIGENCE',status:'WORKING IMPLEMENTATION',statusClass:'working',summary:'A dashboard exploring hourly energy-demand forecasting, grid-versus-storage dispatch decisions, and battery state-of-charge simulation.',flow:'FORECAST → DISPATCH → SIMULATE',metric:'8.43 kW',metricLabel:'LOCAL FALLBACK / HOLD-OUT RMSE',stack:['Python','Flask','Scikit-learn','Zoho Catalyst'],image:`${import.meta.env.BASE_URL}assets/projects/microgrid/microgrid_diagram.svg`,github:'https://github.com/aru479/MicroGrid-Command',problem:'Microgrids need a way to anticipate demand and reason about when to draw from the grid or a battery. Static switching can miss changing load conditions and battery constraints.',approach:['Prepare chronological telemetry and engineered time features','Run a local Ridge regression fallback for hourly demand forecasts','Apply dispatch thresholds and critical-load alerts','Simulate battery state of charge across a 24-hour horizon'],boundary:'This is a software dashboard and simulation. The battery is modelled, and physical smart-meter / IoT hardware is not connected.'},
 {number:'02',name:'ROAMNET',descriptor:'CONNECTIVITY / RESILIENCE',status:'HACKATHON PROTOTYPE',statusClass:'prototype',summary:'A prototype concept for resilient traveler communication in low-connectivity environments, exploring offline-first messaging and store-and-forward relaying.',flow:'COMPOSE → QUEUE → RELAY',metric:'OFFLINE',metricLabel:'FIRST / PROTOTYPE FOCUS',stack:['Python','React','WebSockets','Ad-hoc concepts'],image:`${import.meta.env.BASE_URL}assets/projects/roamnet/roamnet_diagram.svg`,github:'',problem:'When cellular service disappears, travelers may be unable to send an update or emergency message through centralized services.',approach:['Draft messages locally without an active connection','Represent messages as structured packets with IDs and timestamps','Queue messages for later forwarding','Explore a store-and-forward relay model between nearby peers'],boundary:'ROAMNET remains a hackathon prototype. Radio hardware, real-world mesh coverage, encryption and field testing are not implemented.'}
];
function Missions(){
 const [expanded,setExpanded]=useState<number|null>(null);
 return <section id="missions" className="editorial-section missions-editorial"><div className="editorial-wrap"><header className="editorial-section-head"><p className="eyebrow mono"><span>02</span><i/> SELECTED WORK / PROJECTS</p><motion.div className="section-title-row" initial={{opacity:0,y:24,filter:'blur(8px)'}} whileInView={{opacity:1,y:0,filter:'blur(0px)'}} viewport={{once:true,amount:.25}} transition={{duration:.85,ease}}><h2>Selected <em>missions.</em></h2><p>Different problems. One continuous process of learning by building.</p></motion.div></header>
 <div className="mission-list">{missions.map((m,i)=><motion.article key={m.number} className="mission-entry" initial={{opacity:0,y:26}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.65,delay:i*.08,ease}}><div className="mission-entry-top mono"><span>CASE / {m.number}</span><span className={`entry-status ${m.statusClass}`}><i/>{m.status}</span></div><div className="mission-entry-main"><div className="mission-entry-title"><p className="mono">{m.descriptor}</p><h3>{m.name}</h3><p>{m.summary}</p><span className="mono mission-flow">{m.flow}</span></div><div className="mission-entry-visual"><img src={m.image} alt={`${m.name} architecture diagram`} loading="lazy"/><span className="mono">FIG / {m.number}</span></div><div className="mission-entry-info"><div className="entry-metric"><b>{m.metric}</b><small className="mono">{m.metricLabel}</small></div><div className="entry-stack">{m.stack.map(x=><span key={x}>{x}</span>)}</div><button className="entry-details mono" onClick={()=>setExpanded(expanded===i?null:i)}>{expanded===i?'CLOSE NOTES −':'OPEN FIELD NOTES +'} </button><div className="entry-links">{m.github?<a href={m.github} target="_blank" rel="noreferrer">SOURCE CODE <ArrowUpRight size={14}/></a>:<span>PROTOTYPE / REPOSITORY NOT LISTED</span>}<a href="#contact">DISCUSS <ArrowRight size={13}/></a></div></div></div>
 {expanded===i&&<motion.div className="entry-notes" initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}}><div><small className="mono">THE PROBLEM</small><p>{m.problem}</p></div><div><small className="mono">APPROACH</small><ol>{m.approach.map((s,j)=><li key={s}><b>0{j+1}</b>{s}</li>)}</ol></div><div><small className="mono">SCOPE / LIMITS</small><p>{m.boundary}</p></div></motion.div>}
 </motion.article>)}</div></div></section>;
}

const iconMap:Record<string,React.ReactNode>={Python:<PythonIcon/>,HTML:<HtmlIcon/>,CSS:<CssIcon/>,MySQL:<MysqlIcon/>,Git:<GitIcon/>,GitHub:<GithubIcon/>,'Visual Studio Code':<VscodeIcon/>,Antigravity:<AntigravityIcon/>};
function Skills(){
 const [filter,setFilter]=useState('All');const categories=['All','Programming','Frontend','Database','Tools'];
 const meta:Record<string,string>={Python:'Programming',HTML:'Frontend',CSS:'Frontend',MySQL:'Database',Git:'Tools',GitHub:'Tools','Visual Studio Code':'Tools',Antigravity:'Tools'};
 const visible=VERIFIED_SKILLS.filter(s=>filter==='All'||meta[s.name]===filter);
 return <section id="skills" className="editorial-section skills-editorial"><div className="editorial-wrap"><header className="editorial-section-head"><p className="eyebrow mono"><span>03</span><i/> CURRENT TOOLKIT</p><motion.div className="section-title-row" initial={{opacity:0,y:24,filter:'blur(8px)'}} whileInView={{opacity:1,y:0,filter:'blur(0px)'}} viewport={{once:true,amount:.25}} transition={{duration:.85,ease}}><h2>What I work <em>with.</em></h2><p>A factual snapshot of languages, web foundations and tools I have used in projects and learning.</p></motion.div></header>
 <div className="skills-filter mono"><span>TOOLS / {String(visible.length).padStart(2,'0')}</span><div>{categories.map(c=><button key={c} className={filter===c?'selected':''} onClick={()=>setFilter(c)}>{c}</button>)}</div></div>
 <div className="skills-editorial-grid">{visible.map((s,i)=><motion.div key={s.id} className="skill-entry" layout initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.25,delay:i*.025}}><small className="mono">0{VERIFIED_SKILLS.findIndex(x=>x.id===s.id)+1}</small><span className="skill-symbol">{iconMap[s.iconName]||<span>↗</span>}</span><div><h3>{s.name}</h3><p>{meta[s.name]}</p></div><ArrowUpRight size={15}/></motion.div>)}</div><p className="skills-note mono">TOOLS I HAVE USED — NOT A CLAIM OF EXPERTISE.</p>
 </div></section>;
}

const logItems=[
 {date:'2026 — CURRENT',kind:'EDUCATION',title:'B.Tech CSE (AI/ML)',text:'Studying at Newton School of Technology, Rishihood University, Sonipat.'},
 {date:'HACKATHON',kind:'PROJECT',title:'HackSphere 3.0',text:'Developed MicroGrid Command, an energy-demand forecasting and storage-dispatch project.'},
 {date:'HACKATHON',kind:'PROJECT',title:'Hackervilla · Nainital',text:'Worked with Team Zero Day Cartel on ROAMNET, an offline traveler-connectivity prototype.'},
 {date:'ONGOING',kind:'FOCUS',title:'Independent building & learning',text:'Strengthening programming foundations and exploring software, data and AI/ML through projects.'}
];
function FlightLog(){return <section id="log" className="editorial-section log-editorial"><div className="editorial-wrap"><header className="editorial-section-head"><p className="eyebrow mono"><span>04</span><i/> FLIGHT LOG / LEARNING RECORD</p><motion.div className="section-title-row" initial={{opacity:0,y:24,filter:'blur(8px)'}} whileInView={{opacity:1,y:0,filter:'blur(0px)'}} viewport={{once:true,amount:.25}} transition={{duration:.85,ease}}><h2>The work is <em>ongoing.</em></h2><p>A short record of the academic path, hackathon work and learning shaping my current direction.</p></motion.div></header>
 <div className="log-editorial-layout"><aside><p className="mono">FIELD NOTES / 2026</p><b>Not a list of titles. A record of what I’m learning to do.</b><span>NST × RISHIHOOD</span></aside><ol>{logItems.map((x,i)=><motion.li key={x.title} initial={{opacity:0,y:24,filter:'blur(7px)'}} whileInView={{opacity:1,y:0,filter:'blur(0px)'}} viewport={{once:true,amount:.3}} transition={{duration:.75,delay:i*.08,ease}}><span className="log-number mono">0{i+1}</span><div><p className="mono">{x.date}<small>{x.kind}</small></p><h3>{x.title}</h3><p>{x.text}</p></div></motion.li>)}</ol></div>
 </div></section>;}

function Contact(){
 const [copied,setCopied]=useState(false);const email=PERSONAL_INFO.socials.email;
 const copy=async()=>{try{await navigator.clipboard.writeText(email);setCopied(true);window.setTimeout(()=>setCopied(false),2000);}catch{setCopied(false);}};
 return <section id="contact" className="editorial-contact"><div className="editorial-wrap">
  <p className="eyebrow mono"><span>05</span><i/> CONTACT / OPEN CHANNEL</p>
  <p className="contact-overline mono">HAVE A GOOD PROBLEM TO SOLVE?</p>
  <motion.h2 initial={{opacity:0,y:28,filter:'blur(9px)'}} whileInView={{opacity:1,y:0,filter:'blur(0px)'}} viewport={{once:true,amount:.4}} transition={{duration:.9,ease}}>Let’s talk<span>.</span></motion.h2>
  <motion.div className="contact-lower" initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.3}} transition={{duration:.8,delay:.08,ease}}>
   <p>Open to conversations about internships, hackathon collaborations, software projects and ideas worth exploring.</p>
   <div className="contact-address"><a href={`mailto:${email}`}>{email}</a><button className="mono" onClick={copy}>{copied?'COPIED ✓':'COPY EMAIL +'}</button></div>
  </motion.div>
  <motion.div className="contact-socials" initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.3}} transition={{duration:.8,delay:.16,ease}}>
   <a href={PERSONAL_INFO.socials.github} target="_blank" rel="noreferrer"><GithubIcon/> GITHUB <ArrowUpRight size={13}/></a>
   <a href={PERSONAL_INFO.socials.linkedin} target="_blank" rel="noreferrer"><LinkedinIcon/> LINKEDIN <ArrowUpRight size={13}/></a>
   <a href={`mailto:${email}`}><Mail size={16}/> EMAIL <ArrowUpRight size={13}/></a>
  </motion.div>
  <div className="contact-end mono"><span>END OF TRANSMISSION / BEGINNING OF SOMETHING ELSE</span><span>AS / 2026</span></div>
 </div></section>;
}

function Footer(){return <footer className="editorial-footer"><div className="editorial-wrap"><a href="#top"><b>AS<span>.</span></b> ARADHY SINGHAL</a><p className="mono">DESIGNED WITH INTENT · BUILT WITH CURIOSITY</p><a className="mono" href="#top">BACK TO TOP ↑</a><small>© {new Date().getFullYear()} Aradhy Singhal. All rights reserved.</small></div></footer>;}

export function App(){
 const progress=useProgress();
 const [showIntro,setShowIntro]=useState(true);
 const enter=()=>setShowIntro(false);
 return <div className="editorial-site"><div className="editorial-progress"><span style={{transform:`scaleX(${progress})`}}/></div><a className="skip-link" href="#main">Skip to content</a><SiteNav/><main id="main"><Hero/><About/><Missions/><Skills/><FlightLog/><Contact/></main><Footer/><AnimatePresence>{showIntro&&<OpeningScreen key="opening" onEnter={enter}/>}</AnimatePresence></div>;
}
export default App;
