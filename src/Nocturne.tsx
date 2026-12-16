import {useState, useEffect, type CSSProperties} from 'react';
import {ArrowRight} from 'lucide-react';
import {Monogram,MotionSwitch} from './Signature';

export function Eclipse({enter,paused,toggle}:{enter:()=>void;paused:boolean;toggle:()=>void}){
  const [launch,setLaunch]=useState(false);
  useEffect(()=>{
    if(!launch)return;
    const timer=setTimeout(enter,paused?0:850);
    return ()=>clearTimeout(timer);
  },[launch,enter,paused]);
  return <main className={'eclipse architecture'+(launch?' launch':'')}>
    <header><span><Monogram/> NOCTURNE</span><button onClick={enter}>Skip intro ↗</button></header>
    <div className="cosmos" aria-hidden="true">
      <div className="dust">{Array.from({length:91},(_,i)=><i key={i} style={{left:i*37%101+'%',top:i*i*23%103+'%',animationDelay:-i%7+'s'}}/>)}</div>
      <div className="orbitals"><div className="dial"/><div className="track"/><div className="track second"/>
        <div className="moon"><img src={import.meta.env.BASE_URL+'assets/aradhy-portrait.webp'} alt=""/></div>
      </div>
    </div>
    <h1 aria-label="Aradhy Singhal">{['Aradhy','Singhal'].map((word,j)=><span key={word} aria-hidden="true">{[...word].map((letter,i)=><b key={i} style={{'--i':i+j*4} as CSSProperties}>{letter}</b>)}</span>)}</h1>
    <div className="portal">
      <p className="micro">Aradhy Singhal &nbsp; / &nbsp; Portfolio 2026</p>
      <button className="magnet" onClick={()=>setLaunch(true)}>Enter experience <ArrowRight size={20}/></button>
    </div>
    <footer><span>Sonipat, IN &nbsp; · &nbsp; 29° N 77° E</span><MotionSwitch paused={paused} toggle={toggle}/></footer>
  </main>
}

export function Lab(){
  const [hour,time]=useState(17),[load,demand]=useState(145);
  const peak=hour>=18&&hour<=22, battery=load>160||peak;
  return <section className="lab" id="lab"><div className="wrap section reveal">
    <p className="kicker micro"><span/>Lab / MicroGrid Command</p>
    <h2>Switch the <em>grid.</em></h2>
    <div className="experiment">
      <div><p>Change the hour or demand to explore the project’s dispatch rules. These are sample inputs.</p>
        <label>Hour <strong>{String(hour).padStart(2,'0')}:00</strong><input type="range" min="0" max="23" value={hour} onChange={e=>time(+e.target.value)}/></label>
        <label>Demand <strong>{load} kW</strong><input type="range" min="0" max="250" value={load} onChange={e=>demand(+e.target.value)}/></label>
      </div>
      <div className="dispatch" aria-live="polite">
        <svg viewBox="0 0 400 112" fill="none" aria-hidden="true">
          <path stroke="#51617a" d="M16 20H104L183 56H383M16 92H104L183 56"/>
          <path className="flow" strokeWidth="3" stroke="#8fd8e8" d={battery?'M16 92H104L183 56H383':'M16 20H104L183 56H383'}/>
          <g fill="#d8b98a">{[[16,20],[16,92],[183,56],[383,56]].map(([x,y])=><circle key={x+y} cx={x} cy={y} r="6"/>)}</g>
        </svg>
        <h3>{battery?'Renewable storage':'Main grid'}</h3>
        <p>{peak?'Evening window · 18:00 through 22:00':load>160?'Demand exceeds 160 kW':'Outside peak hours and at or below 160 kW'}</p>
        <strong>{load>=200?'Critical overload · 200 kW or more':''}</strong>
      </div>
    </div>
  </div></section>
}
