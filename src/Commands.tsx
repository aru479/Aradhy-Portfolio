import {useEffect, useRef, useState} from 'react';
import {Search, ArrowUpRight, X} from 'lucide-react';

export function Commands({items}:{items:readonly (readonly [string,string])[]}) {
  const dialog=useRef<HTMLDialogElement>(null);
  const [query,search]=useState('');
  const [index,select]=useState(0);
  const results=items.filter(([name])=>name.toLowerCase().includes(query.trim().toLowerCase()));
  useEffect(()=>{
    const open=()=>{
      if(document.querySelector('dialog[open]'))return;
      search('');select(0);
      dialog.current?.showModal();
      dialog.current?.querySelector('input')?.focus();
    };
    const key=(e:KeyboardEvent)=>{
      if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){
        e.preventDefault();
        if(dialog.current?.open)dialog.current.close();else open();
      }
    };
    window.addEventListener('keydown',key);
    window.addEventListener('portfolio-search',open);
    return ()=>{window.removeEventListener('keydown',key);window.removeEventListener('portfolio-search',open)};
  },[]);
  useEffect(()=>{dialog.current?.querySelector('[aria-selected=true]')?.scrollIntoView({block:'nearest'})},[index,query]);
  function go(id:string){
    dialog.current?.close();
    document.dispatchEvent(new Event('command-selected'));
    if(location.hash==='#'+id)window.dispatchEvent(new Event('hashchange'));
    else location.hash=id;
  }
  return <dialog ref={dialog} className="commands" aria-label="Portfolio search" onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}>
    <div><header><Search size={20}/><input type="text" placeholder="Find a section or project" role="combobox" aria-label="Search portfolio" aria-expanded="true" aria-controls="results" aria-activedescendant={results.length?'result-'+index:undefined}
      value={query} onChange={e=>{search(e.target.value);select(0)}} onKeyDown={e=>{
        if(!results.length)return;
        if(e.key==='Enter')go(results[index][1]);
        if(['ArrowUp','ArrowDown'].includes(e.key)){
          e.preventDefault(); select((index+(e.key==='ArrowDown'?1:-1)+results.length)%results.length);
        }
      }}/><button aria-label="Close search" onClick={()=>dialog.current?.close()}><X/></button></header>
      <div id="results" role="listbox" aria-label="Destinations">{results.map(([name,id],i)=>
        <button key={id} id={'result-'+i} role="option" tabIndex={-1} aria-selected={i===index} onClick={()=>go(id)}>
          <small className="micro">{id.startsWith('project-')?'Project':'Section'}</small>{name}<ArrowUpRight size={17}/>
        </button>)}</div>
      {!results.length&&<p role="status">No matches. Try Work or Lab.</p>}
    </div>
  </dialog>
}

export function SearchButton(){
  return <button className="find" aria-label="Search portfolio" aria-keyshortcuts="Meta+k Control+k" title="Search portfolio (⌘ K / Ctrl K)" onClick={()=>window.dispatchEvent(new Event('portfolio-search'))}><Search size={17}/><kbd>⌘ K</kbd></button>
}
