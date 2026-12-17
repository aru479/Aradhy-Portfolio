import { useEffect, useId, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, MapPin, Pause, Play, RotateCcw } from 'lucide-react';
import { GithubIcon } from './components/common/Icons';
import { PERSONAL_INFO } from './data/portfolioData';
import { Landscape } from './Landscape';

const plane = import.meta.env.BASE_URL + 'assets/plane.svg';

export function Mark() {
  return <svg viewBox="0 0 42 39" fill="currentColor" aria-hidden="true" className="mark">
    <path d="M1 12 41 1 16 20Z"/><path d="m16 20 25-19-20 31-2-9Z" fill="#f95629"/>
    <path d="M21 23 41 1 32 37Z"/>
  </svg>;
}

export function Postmark() {
  const ring = useId();
  return <svg className="postmark" viewBox="0 0 198 140" aria-hidden="true" fill="none" stroke="currentColor">
    <defs><path id={ring} d="M70 70m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0"/></defs>
    <circle cx="70" cy="70" r="65" strokeWidth="2.5"/>
    <circle cx="70" cy="70" r="60"/><circle cx="70" cy="70" r="38" strokeWidth="2"/>
    <text fill="currentColor" stroke="none" fontSize="13" fontWeight="700" letterSpacing="2.35">
      <textPath href={'#' + ring} textLength="286">ARADHY SINGHAL ✳ PORTFOLIO ✳ </textPath>
    </text>
    <path d="m42 77 19-19 10 10 10-12 17 21Zm19-19 3-5 10 11M51 84h40" strokeWidth="2.8"/>
    {[0,1,2,3].map(i=><path key={i} transform={'translate(0 ' + (i * 10) + ')'} d="M108 50c40-22 50 27 89 3" strokeWidth="2.5"/>)}
  </svg>;
}

export function Opening({ finish }: { finish: () => void }) {
  useEffect(() => {
    const timer = window.setTimeout(finish, 2600);
    const skip = (e: KeyboardEvent) => { if (e.key === 'Escape' || e.key === 'Enter') finish(); };
    window.addEventListener('keydown', skip);
    window.addEventListener('wheel', finish, { once: true, passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', skip);
      window.removeEventListener('wheel', finish);
    };
  }, [finish]);

  return <div className="opening" onTouchMove={finish}>
    <div className="airmail-band"/>
    <div className="stamp-wrap" aria-hidden="true">
      <div className="stamp-edge"><div className="stamp">
        <div className="stamp-art"><i/><b/><em/></div>
        <div className="stamp-title"><strong>Aradhy Singhal</strong><Mark/></div>
        <div className="label">India &nbsp; / &nbsp; Portfolio &nbsp; 2026</div>
      </div></div>
      <Postmark/>
      <img className="stamp-plane" alt="" src={plane}/>
    </div>
    <button className="skip-intro label" onClick={finish}>Skip intro <ArrowUpRight size={16}/></button>
  </div>;
}

function Birds() {
  return <svg className="birds" viewBox="0 0 180 85" fill="currentColor" aria-hidden="true">
    {['translate(3 44) rotate(6)','translate(56 18) scale(.75)','translate(85 61) rotate(15) scale(.57)','translate(125 35) scale(.44)'].map(t =>
      <g transform={t} key={t}><path d="M0 0Q13 0 20 7Q26 0 41 0Q28 2 20 12Q11 3 0 0Z"/></g>)}
  </svg>;
}

function Clock() {
  const format = new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'});
  const [time, setTime] = useState(() => format.format(new Date()));
  useEffect(() => {
    const timer = setInterval(() => setTime(format.format(new Date())), 10000);
    return () => clearInterval(timer);
  }, []);
  return <span className="place label"><MapPin size={15}/> Sonipat, India <i/>{time} IST</span>;
}

type FlightProps = { paused: boolean; toggle: () => void; replay: () => void; reduced: boolean };
export function Flight({ paused, toggle, replay, reduced }: FlightProps) {
  const [launched, setLaunched] = useState(false);
  const sky = useRef<HTMLElement>(null);
  const steer = (x: number, y: number) => {
    sky.current?.style.setProperty('--drift-x', x * 26 + 'px');
    sky.current?.style.setProperty('--drift-y', y * 22 + 'px');
  };
  useEffect(() => {
    if (paused || reduced) { setLaunched(false); steer(0, 0); }
  }, [paused, reduced]);

  return <section id="top" aria-labelledby="name" className="sky" ref={sky}
    onPointerMove={event => {
      if (paused || reduced || event.pointerType !== 'mouse') return;
      const box = event.currentTarget.getBoundingClientRect();
      steer((event.clientX - box.left) / box.width - .5, (event.clientY - box.top) / box.height - .5);
    }} onPointerLeave={() => steer(0,0)}>
    <div className="sky-art">
      <div className="sun"/>
      <div className="clouds" aria-hidden="true"><span/><span/><span/></div>
      <Birds/>
      <Landscape/>
      <div className="airspace">
        <svg className="trail" viewBox="0 0 600 400" fill="none" aria-hidden="true">
          <path d="M4 397C145 380 303 270 226 206C153 145 93 288 229 279C335 272 380 170 556 99" stroke="currentColor" strokeWidth="2.2" strokeDasharray="8 9" strokeLinecap="round"/>
        </svg>
        <div className="aircraft">
          <button className={'fly' + (launched ? ' launched' : '')} disabled={paused || reduced}
            aria-label="Fly the paper plane again" title="Fly the paper plane again"
            onClick={() => setLaunched(true)}
            onAnimationEnd={e => { if (e.animationName === 'fly-again') setLaunched(false); }}>
            <img src={plane} alt="" width="600" height="340" fetchPriority="high" draggable="false"/>
          </button>
        </div>
      </div>
    </div>
    <div className="wrap hero-copy">
      <p className="label kicker"><span/> Computer science &nbsp;/&nbsp; AI &amp; ML</p>
      <h1 id="name"><span>Aradhy</span> <span>Singhal<span className="period">.</span></span></h1>
      <p className="lead">I build software for unpredictable conditions, from changing power demand to a disappearing signal.</p>
      <div className="actions">
        <a className="pill" href="#missions">Explore work <ArrowDown size={18}/></a>
        <a className="inline-link" target="_blank" rel="noreferrer" href={PERSONAL_INFO.socials.github}><GithubIcon className="icon"/>GitHub <ArrowUpRight size={16}/></a>
      </div>
    </div>
    <div className="sky-bottom wrap">
      <Clock/>
      {!reduced && <div className="motion-controls">
        <button onClick={replay} aria-label="Replay opening" title="Replay opening"><RotateCcw size={16}/></button>
        <button onClick={toggle} aria-label={paused ? 'Resume motion' : 'Pause motion'} title={paused ? 'Resume motion' : 'Pause motion'}>
          {paused ? <Play size={15} fill="currentColor"/> : <Pause size={15} fill="currentColor"/>}
        </button>
      </div>}
    </div>
  </section>;
}
