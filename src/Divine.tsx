import {useState, useEffect, type CSSProperties} from 'react';
import {ArrowRight} from 'lucide-react';
import {Monogram,MotionSwitch} from './Signature';

import {SearchButton} from './Commands';
import {Sun} from './Sun';

export function Eclipse({enter,paused,toggle}:{enter:()=>void;paused:boolean;toggle:()=>void}){
  const [launch,setLaunch]=useState(false);
  useEffect(()=>{
    if(!launch)return;
    const timer=setTimeout(enter,paused?0:740);
    return ()=>clearTimeout(timer);
  },[launch,enter,paused]);
  return <main aria-label="Portfolio opening" className={'ignition architecture'+(launch?' launch':'')}>
    <header><span><Monogram/> <span className="micro">Aradhy Singhal　 /　 Portfolio</span></span>
       <div><SearchButton/><MotionSwitch paused={paused} toggle={toggle}/><button onClick={enter}>Skip intro ↗</button></div>
    </header>
    <div className="horizon" aria-hidden="true"><Sun/><i/><i/><i/></div>
    <div className="title"><p className="micro">The moment before ignition　 /　 2026</p>
     <h1 aria-label="Divine">{[...'DIVINE'].map((l,i)=><span aria-hidden="true" style={{'--i':i} as CSSProperties} key={i}>{l}</span>)}</h1>
     <p className="subtitle">The art of <em>becoming.</em></p>
    </div>
    <div className="threshold">
     <figure><img src={import.meta.env.BASE_URL+'assets/aradhy-portrait.webp'} alt="Aradhy Singhal"/><figcaption>Aradhy Singhal<small className="micro">AI / ML　·　Sonipat, IN</small></figcaption></figure>
     <button className="enter magnet" onClick={()=>setLaunch(true)}>Enter experience <span><ArrowRight/></span></button>
    </div>
    <div className="curtain" aria-hidden="true"/>
  </main>
}

export function Lab(){
  const [hour,time]=useState(17),[load,demand]=useState(145);
  const peak=hour>=18&&hour<=22, battery=load>160||peak;
  return <section className="lab" id="lab"><div className="wrap section reveal">
    <p className="kicker micro"><span/>03 / Lab　·　MicroGrid Command</p>
    <h2>Dispatch <em>lab</em></h2>
    <div className="experiment">
      <div className="controls"><p>Adjust the sample inputs to see which power source the simulation selects.</p>
        <div className="meter" style={{'--amount':load/250*270+'deg'} as CSSProperties}>
          <span className="micro">Sample demand</span><output>{load} <small>kW</small></output>
          <span className="micro">{String(hour).padStart(2,'0')}:00　 /　 {battery?'Battery':'Grid'}</span>
        </div>
        <label>Hour <strong key={hour}>{String(hour).padStart(2,'0')}:00</strong><input type="range" min="0" max="23" value={hour} aria-valuetext={hour+':00'} onChange={e=>time(+e.target.value)}/></label>
        <label>Demand <strong key={load}>{load} kW</strong><input type="range" min="0" max="250" value={load} aria-valuetext={load+' kW'} onChange={e=>demand(+e.target.value)}/></label>
      </div>
      <div className={'dispatch'+(battery?' battery':'')} aria-live="polite">
        <span className="micro">Simulated dispatch　/　24 hours</span>
        <div className="hours" role="group" aria-label="Select hour at current demand">{Array.from({length:24},(_,i)=><button key={i} aria-label={'Select '+i+':00'} tabIndex={i===hour?0:-1} aria-pressed={i===hour}
          onKeyDown={e=>{
            const direction=['ArrowRight','ArrowDown'].includes(e.key)?1:['ArrowLeft','ArrowUp'].includes(e.key)?-1:0;
            if(!direction)return;
            e.preventDefault();
            const next=(i+direction+24)%24;
            time(next);
            e.currentTarget.parentElement?.querySelectorAll('button')[next].focus();
          }} title={i+':00 · '+(load>160||(i>=18&&i<=22)?'Battery':'Grid')} onClick={()=>time(i)} className={(load>160||(i>=18&&i<=22)?'stored':'')+(hour===i?' chosen':'')}>{String(i).padStart(2,'0')}</button>)}</div>
        <div className="legend micro"><span>00</span><span>06</span><span>12</span><span>18</span><span>23</span></div>
        <div className="source-key micro"><span>Grid</span><span>Battery</span></div>
        <svg viewBox="0 0 400 106" fill="none" aria-hidden="true">
          <g fill="currentColor" fontSize="13"><text x="0" y="24">Grid</text><text x="0" y="90">Battery</text><text x="335" y="57">{load} kW</text></g>
          <path stroke="#AAA39B" d="M70 20H137L192 53H315M70 86H137L192 53"/>
          <path className={load?'flow':''} strokeWidth="3" stroke="var(--source)" d={battery?'M70 86H137L192 53H315':'M70 20H137L192 53H315'}/>
          <g fill="var(--source)"><circle cx="70" cy={battery?86:20} r="6"/><circle cx="315" cy="53" r="6"/></g>
        </svg>
        <h3 key={String(battery)}>{battery?'Battery storage':'Main grid'}</h3>
        <p>{peak?'Evening window · 18:00 through 22:00':load>160?'Demand exceeds 160 kW':'Outside peak hours and at or below 160 kW'}</p>
        <strong>{load>=200?'Critical overload · 200 kW or more':''}</strong>
      </div>
    </div>
  </div></section>
}
