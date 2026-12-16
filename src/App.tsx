import {lazy,Suspense,useState,useRef,useEffect,type CSSProperties,type ReactNode} from 'react';
import {Compass,BookOpen,Map,Blocks,Backpack,Mail,Milestone,Pause,Play,X,Pickaxe,Plus,Minus,RotateCcw,Hand,Settings,Command,ArrowRight} from 'lucide-react';
import {Commands} from './Commands';
import {Content,projectNames} from './Codex';
import {realms,stops,gates,realmFor,colors} from './realms';
const Scene=lazy(()=>import('./Scene'));
const entries:[string,string][]=[...realms.slice(0,4).map((n,i):[string,string]=>[n,gates[i]]),['About','about'],['Work','missions'],['Lab','lab'],['Toolkit','skills'],['Journey','log'],['Contact','contact'],['Prototypes','experiments'],...projectNames.map((n,i):[string,string]=>[n,'project-'+i]),['Replay introduction','opening']];
const valid=new Set([...entries.map(e=>e[1]),...stops.flat().map(e=>e[1]),'unknown']);
const media=matchMedia('(prefers-reduced-motion: reduce)');
function route(){
 const hash=location.hash.slice(1);
 if(hash)return valid.has(hash)?hash:'top';
 try{return sessionStorage.getItem('aradhycraft')?'top':'opening'}catch{return 'opening'}
}
function Sheet({children,close}:{children:ReactNode;close:()=>void}){
 const ref=useRef<HTMLDialogElement>(null);
 useEffect(()=>{ref.current?.showModal()},[]);
 return <dialog ref={ref} aria-label="World guide" onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===e.currentTarget)close()}}>
  <div className="sheet"><header><span>AS　/　ARADHYCRAFT</span><button onClick={close} aria-label="Close"><X/></button></header>{children}</div>
 </dialog>
}
const control=(detail:string)=>window.dispatchEvent(new CustomEvent('craft-control',{detail}));
function Secret(){
 const [keys,set]=useState([false,true,false]);
 return <><small>Unknown / The hidden seal</small><h2>Light the seal</h2><p>Each rune switches itself and its neighbours. Light all three.</p>
 <div className="runes">{keys.map((k,i)=><button key={i} aria-label={'Rune '+(i+1)} aria-pressed={k} onClick={()=>set(keys.map((v,j)=>Math.abs(j-i)<2?!v:v))}>◆</button>)}</div>
 {keys.every(Boolean)&&<><h3>AS · Seal restored</h3><p>Secret found. Follow the signal back to the workshop.</p><a href="#experiments">Enter the workshop →</a></>}</>
}
export default function App(){
 const [id,setId]=useState(route),[reduced,reduce]=useState(media.matches),[paused,pause]=useState(false);
 const [quality,qualitySet]=useState(innerWidth<650?0:navigator.hardwareConcurrency>=8?2:1);
 const [modal,show]=useState(''),[fallback,fail]=useState(false),[next,travel]=useState(''),[focus,aim]=useState(-1);
 const r=realmFor(id),intro=id==='opening',still=paused||reduced,reader=!intro&&!gates.includes(id);
 const go=(to:string)=>{show('');if(to!=='opening')try{sessionStorage.setItem('aradhycraft','1')}catch{}location.hash=to;setId(to);aim(-1);travel('')};
 useEffect(()=>{
  const change=()=>{show('');setId(route());travel('');aim(-1)};
  const motion=()=>reduce(media.matches);
  window.addEventListener('hashchange',change);media.addEventListener('change',motion);
  return ()=>{window.removeEventListener('hashchange',change);media.removeEventListener('change',motion)}
 },[]);
 function visit(to:string,index=-1){
  if(still||fallback)return go(to);
  show('');aim(index);travel(to)
 }
 useEffect(()=>{if(!next)return;const timer=setTimeout(()=>go(next),still?0:focus>=0?610:800);return ()=>clearTimeout(timer)},[next,still]);
 const mode=modal||(reader?'reader':'');
 const close=()=>{if(reader)go(gates[r]);else show('')};
 const hot=[['Book','about',BookOpen],['Projects','missions',Blocks],['Lab','lab',Pickaxe],['Inventory','skills',Backpack],['Journey','log',Milestone],['Contact','contact',Mail]] as const;
 return <main className={'universe realm'+r+(intro?' intro':'')+(still?' still':'')+(fallback?' flat':'')+(next?' crossing to'+realmFor(next):'')} style={{'--accent':colors[r]} as CSSProperties}>
  <Commands items={entries}/>
  <div className="stage">
   {!fallback&&<Suspense fallback={<div className="loading">Building terrain…</div>}><Scene realm={r} intro={intro} still={still} quality={quality} focus={focus} leaving={!!next&&focus<0} fallback={()=>fail(true)}/></Suspense>}
   {fallback&&<div className="pixelHills" aria-hidden="true"/>}
   <div className="markers" hidden={intro||!!next}>
    {stops[r].map(([name,to],i)=><button data-pin="" key={to} onClick={()=>visit(to,i)}><b>{i+1}</b>{name}</button>)}
    <button data-pin="" className="portal" onClick={()=>visit(gates[(r+1)%4])}>◇ {realms[(r+1)%4]}</button>
   </div>
  </div>
  <header className="hud">
   <button className="seal" aria-label="AS · inspect the strange rune" title="A strange rune…" onClick={()=>visit('unknown')}>AS</button>
   <div><small>AradhyCraft</small><strong>{intro?'Beyond Reality':realms[r]}</strong></div>
   <div className="spacer"/>
   {!reduced&&<button title={paused?'Resume motion':'Pause motion'} aria-label={paused?'Resume motion':'Pause motion'} onClick={()=>pause(!paused)}>{paused?<Play/>:<Pause/>}</button>}
   <button aria-label="World settings" onClick={()=>show('settings')}><Settings/></button>
   {intro?<button onClick={()=>go('top')}>Skip intro ↗</button>:<button onClick={()=>show('map')}><Map/> Map</button>}
  </header>
  {intro?<><div className="opening"><small>✦　 Beyond Reality　 ✦</small><h1>Aradhy <em>Singhal</em></h1></div>
    <button className="play" onClick={()=>visit('top')}>Enter the world <ArrowRight/></button></>:<>
   {!fallback&&<aside>{([['in','Zoom in',Plus],['out','Zoom out',Minus],['reset','Reset view',RotateCcw],['wave','Wave',Hand]] as const).map(([key,name,Icon])=><button key={key} title={name} aria-label={name} onClick={()=>control(key)}><Icon/></button>)}</aside>}
   <footer><span>{fallback?'Quick access · choose a destination':'Drag to orbit　·　Select a landmark　·　WASD to walk'}</span>
   <nav aria-label="Hotbar"><button title="Realm compass" onClick={()=>show('compass')}><Compass/>Travel</button>
   {hot.map(([label,to,Icon])=><button key={to} onClick={()=>go(to)}><Icon/>{label}</button>)}
   <button title="Search (Ctrl / Cmd + K)" onClick={()=>window.dispatchEvent(new Event('portfolio-search'))}><Command/>Search</button></nav></footer>
  </>}
  {next&&focus<0&&<div className="rift" aria-hidden="true"/>}
  {mode&&<Sheet key={mode+id} close={close}>
    {mode==='reader'?(id==='cipher'?<Secret/>:<Content id={id}/>):mode==='settings'?<>
     <h2>World settings</h2><p>Drag or use the arrow keys to orbit. Walk around the arrival terrace with WASD, hold Shift to run and press R to reset. Select a marker to visit a landmark.</p>
     <small>Rendering</small><div className="choices">{['Low','Medium','High','Quick access'].map((label,i)=><button key={label} aria-pressed={fallback?i===3:i===quality} onClick={()=>{fail(i===3);if(i!==3)qualitySet(i)}}>{label}</button>)}</div>
     <a href="#opening" onClick={()=>show('')}>Replay intro →</a></>:<>
     <small>AradhyCraft / Fast travel</small><h2>{mode==='map'?'World map':'Realm compass'}</h2>
     {realms.slice(0,4).map((name,i)=><section className="mapRow" key={name}>
      <button style={{color:colors[i]}} onClick={()=>visit(gates[i])}>0{i+1}　{name} <ArrowRight/></button>
      {mode==='map'&&<div>{stops[i].map(([label,to])=><button key={to} onClick={()=>go(to)}>{label}</button>)}</div>}
     </section>)}
    </>}
  </Sheet>}
 </main>
}
