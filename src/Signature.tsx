import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowDown, ArrowUpRight, Pause, Play } from 'lucide-react';
import { PERSONAL_INFO } from './data/portfolioData';

const photo = import.meta.env.BASE_URL + 'assets/aradhy-portrait.webp';

export function Monogram() {
  return <svg viewBox="0 0 68 42" width="60" height="38" fill="none" className="monogram" aria-hidden="true">
    <path d="M3 38 21 4h4l16 34M13 26h18M60 6H44a8 8 0 0 0 0 16h8a8 8 0 0 1 0 16H36" stroke="currentColor" strokeWidth="5"/>
    <path fill="#315CFF" d="M61 32h6v6h-6z"/>
  </svg>;
}

// Each contour is a cross-section of the same twisted ribbon.
const contours = Array.from({length: 44}, (_, i) => {
  const t = i / 43;
  return 'M-70 ' + (260 + t * 95) +
    ' C135 ' + (184 - t * 240) + ' 330 ' + (290 + t * 190) + ' 550 ' + (230 + t * 60) +
    ' S780 ' + (-18 - t * 120) + ' 1040 ' + (84 + t * 184);
});
export function Ribbon() {
  return <svg className="ribbon" viewBox="0 0 1000 430" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.15">
    {contours.map((d,i) => <path key={i} d={d} opacity={.42 + i / 82}/>)}
  </svg>;
}

function Portrait({ cover = false }: { cover?: boolean }) {
  return <figure className={'portrait ' + (cover ? 'cover-photo' : 'main-photo')}>
    <div className="photo-mask">
      <img width="420" height="624" fetchPriority="high" src={photo} alt="Aradhy Singhal wearing a pinstripe suit"/>
    </div>
    <div className="plate-lines" aria-hidden="true"><i/><i/><i/><i/></div>
    <figcaption className="micro"><span>Fig. 01 &nbsp; / &nbsp; Portrait</span><span>AS—26</span></figcaption>
  </figure>;
}

function Word({ word }: {word: string}) {
  return <span className="word" aria-hidden="true">{[...word].map((l,i) =>
    <span key={i} style={{'--letter':i} as CSSProperties}>{l}</span>)}</span>;
}

function LocalTime() {
  const format = () => new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'});
  const [time,setTime] = useState(format);
  useEffect(() => {
    const clock = window.setInterval(() => setTime(format()), 15000);
    return () => clearInterval(clock);
  }, []);
  return <span className="time micro">Sonipat, IN <b/> {time} IST</span>;
}

export function MotionSwitch({paused,toggle}:{paused:boolean;toggle:()=>void}) {
  const title = paused ? 'Resume motion' : 'Pause motion';
  return <button className="motion-switch" onClick={toggle} title={title} aria-label={title}>
    {paused ? <Play size={16}/> : <Pause size={16}/>}
  </button>;
}

export function Signature({enter,paused,toggle}:{enter:()=>void; paused:boolean; toggle:()=>void}) {
  const [closing, setClosing] = useState(false);
  useEffect(() => {
    if (!closing) return;
    const timer = window.setTimeout(enter, paused ? 0 : 790);
    return () => clearTimeout(timer);
  },[closing,enter,paused]);
  return <main aria-label="Portfolio opening" className={'signature architecture' + (closing ? ' closing' : '')}>
    <div className="signature-head">
      <div className="identity"><Monogram/><span className="micro">Portfolio &nbsp; / &nbsp; 2026</span></div>
      <LocalTime/>
    </div>
    <div className="signature-stage">
      <div className="registration" aria-hidden="true"/>
      <Portrait cover/>
      <div className="signature-copy">
        <p className="micro index-label"><i/> The digital signature</p>
        <h1 aria-label="Aradhy Singhal."><Word word="Aradhy"/><em><Word word="Singhal"/><b>.</b></em></h1>
        <p className="intro">I’m a computer science student building software for energy forecasting and offline communication.</p>
        <button className="enter magnet" onClick={() => setClosing(true)}>Enter portfolio <ArrowUpRight size={22}/></button>
      </div>
      <Ribbon/>
    </div>
    <div className="signature-foot micro">
      <span>Computer science &nbsp; / &nbsp; AI &amp; ML</span>
      <div className="scale" aria-hidden="true"/><span className="coordinates">29° N &nbsp; 77° E</span>
      <MotionSwitch paused={paused} toggle={toggle}/>
    </div>
    <div className="shutter" aria-hidden="true"><Monogram/></div>
  </main>;
}

export function Hero() {
  return <section id="top" className="hero architecture" aria-labelledby="hero-heading">
    <div className="wrap hero-content">
      <div className="hero-copy">
        <p className="micro index-label"><i/> Developer &amp; student</p>
        <h1 id="hero-heading" aria-label="Aradhy Singhal"><Word word="Aradhy"/> <Word word="Singhal"/></h1>
        <p className="headline">{PERSONAL_INFO.headline}</p>
        <p className="lead">I’m exploring what happens after a prediction. My current focus is turning demand forecasts into decisions about battery storage.</p>
        <a className="text-link" href="#missions">Explore selected work <ArrowDown size={18}/></a>
      </div>
      <div className="hero-plate"><Ribbon/><Portrait/></div>
    </div>
    <div className="wrap hero-base micro"><a href="#about"><ArrowDown size={16}/> Scroll to explore</a><LocalTime/></div>
  </section>;
}

export function Pointer({disabled}:{disabled:boolean}) {
  const circle = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const cursor = circle.current;
    if (!cursor || disabled) return;
    const fine = matchMedia('(hover:hover) and (pointer:fine)');
    let last: HTMLElement | null = null;
    const reset = () => { if (last) last.style.translate = ''; last = null; };
    const leave = () => { cursor.hidden = true; reset(); };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !fine.matches) return leave();
      const {clientX:x,clientY:y} = event;
      const target = event.target as Element;
      const project = target.closest('.poster');
      cursor.hidden = false;
      cursor.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
      cursor.className = project ? 'cursor view' : target.closest('button,a') ? 'cursor link' : 'cursor';
      const magnet = target.closest<HTMLElement>('.magnet');
      if (magnet !== last) reset();
      if (magnet) {
        last = magnet;
        const box = magnet.getBoundingClientRect();
        magnet.style.translate = (x - box.left - box.width/2)*.07 + 'px ' + (y - box.top - box.height/2)*.14 + 'px';
      }
      const surface = target.closest<HTMLElement>('.architecture');
      if (surface) {
        surface.style.setProperty('--pan', (x / innerWidth - .5) * 24 + 'px');
        surface.style.setProperty('--tilt', (y / innerHeight - .5) * 17 + 'px');
      }
    };
    document.addEventListener('pointermove',move,{passive:true});
    document.addEventListener('pointerleave',leave);
    window.addEventListener('blur',leave);
    return () => {
      leave();
      document.removeEventListener('pointermove',move);
      document.removeEventListener('pointerleave',leave);
      window.removeEventListener('blur',leave);
    };
  },[disabled]);
  return <div hidden ref={circle} className="cursor" aria-hidden="true"><span>Open ↗</span></div>;
}
