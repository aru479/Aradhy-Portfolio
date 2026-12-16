import {useState, useEffect, type CSSProperties} from 'react';
import {ArrowRight} from 'lucide-react';
import {Monogram,MotionSwitch} from './Signature';

import {Sun} from './Sun';

export function Eclipse({enter,paused,toggle}:{enter:()=>void;paused:boolean;toggle:()=>void}){
  const [launch,setLaunch]=useState(false);
  useEffect(()=>{
    if(!launch)return;
    const timer=setTimeout(enter,paused?0:740);
    return ()=>clearTimeout(timer);
  },[launch,enter,paused]);
  return <main aria-label="Portfolio opening" className={'eclipse architecture'+(launch?' launch':'')}>
    <header className="micro"><span><Monogram/> Apotheosis</span><button onClick={enter}>Skip intro ↗</button></header>
    <div className="embers" aria-hidden="true">{Array.from({length:65},(_,i)=><i key={i} style={{left:i*37%101+'%',top:i*i*23%103+'%',animationDelay:-i%13+'s'}}/>)}</div>
    <Sun portrait/>
    <aside className="micro" aria-hidden="true"><span>Fig. 01　/　Eclipse</span><span>Portfolio　/　2026</span></aside>
    <div className="credits">
      <p className="micro">Born from the void</p>
      <h1 aria-label="Aradhy Singhal">{['Aradhy','Singhal'].map((word,j)=><span key={word} aria-hidden="true">{[...word].map((letter,i)=><b key={i} style={{'--i':i+j*6} as CSSProperties}>{letter}</b>)}</span>)}</h1>
      <button className="portal magnet" onClick={()=>setLaunch(true)}><span>Enter experience</span><ArrowRight size={19}/></button>
    </div>
    <footer className="micro"><span>Sonipat, IN　 /　 29° N 77° E</span><MotionSwitch paused={paused} toggle={toggle}/></footer>
  </main>
}

export function Lab(){
  const [hour,time]=useState(17),[load,demand]=useState(145);
  const peak=hour>=18&&hour<=22, battery=load>160||peak;
  return <section className="lab" id="lab"><div className="wrap section reveal">
    <p className="kicker micro"><span/>03 / Lab　·　MicroGrid Command</p>
    <h2>Switch the <em>grid.</em></h2>
    <div className="experiment">
      <div><p>Adjust the sample inputs to see which power source the simulation selects.</p>
        <label>Hour <strong>{String(hour).padStart(2,'0')}:00</strong><input type="range" min="0" max="23" value={hour} aria-valuetext={hour+':00'} onChange={e=>time(+e.target.value)}/></label>
        <label>Demand <strong>{load} kW</strong><input type="range" min="0" max="250" value={load} aria-valuetext={load+' kW'} onChange={e=>demand(+e.target.value)}/></label>
      </div>
      <div className={'dispatch'+(battery?' battery':'')} aria-live="polite">
        <span className="micro">Simulated dispatch　/　24 hours</span>
        <div className="hours" aria-hidden="true">{Array.from({length:24},(_,i)=><i key={i} className={(load>160||(i>=18&&i<=22)?'stored':'')+(hour===i?' chosen':'')}/>)}</div>
        <div className="legend micro"><span>00</span><span>06</span><span>12</span><span>18</span><span>23</span></div>
        <svg viewBox="0 0 400 106" fill="none" aria-hidden="true">
          <g fill="currentColor" fontSize="13"><text x="0" y="24">Grid</text><text x="0" y="90">Battery</text><text x="335" y="57">{load} kW</text></g>
          <path stroke="#AAA39B" d="M70 20H137L192 53H315M70 86H137L192 53"/>
          <path className={load?'flow':''} strokeWidth="3" stroke="var(--source)" d={battery?'M70 86H137L192 53H315':'M70 20H137L192 53H315'}/>
          <g fill="var(--source)"><circle cx="70" cy={battery?86:20} r="6"/><circle cx="315" cy="53" r="6"/></g>
        </svg>
        <h3>{battery?'Battery storage':'Main grid'}</h3>
        <p>{peak?'Evening window · 18:00 through 22:00':load>160?'Demand exceeds 160 kW':'Outside peak hours and at or below 160 kW'}</p>
        <strong>{load>=200?'Critical overload · 200 kW or more':''}</strong>
      </div>
    </div>
  </div></section>
}
