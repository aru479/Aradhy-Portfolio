import {useEffect,useRef} from 'react';

// The same contour field runs behind the sequence and the chapters.
// Recompute the section only on scroll and cap the drawing surface on Retina.
export function Atmosphere({still,intro}:{still:boolean;intro:boolean}){
 const ref=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const canvas=ref.current!,c=canvas.getContext('2d');
  if(!c)return;
  let w=0,h=0,frame=0,last=-100,t=0,chapter=0,mouse=0,pan=0;
  const sections=Array.from(document.querySelectorAll('#main>section,#contact'));
  const scroll=()=>{chapter=sections.filter(s=>s.getBoundingClientRect().top<innerHeight*.55).length};
  const resize=()=>{
   const ratio=Math.min(1.5,1600/innerWidth,devicePixelRatio);
   w=innerWidth;h=innerHeight;canvas.width=w*ratio;canvas.height=h*ratio;
   c.setTransform(ratio,0,0,ratio,0,0);scroll();
  };
  const move=(e:PointerEvent)=>{mouse=e.clientX/w-.5};
  function draw(now:number){
   if(!c)return;
   if(!still)frame=requestAnimationFrame(draw);
   if(now-last<42)return;
   t+=Math.min(80,now-last)*.00034;last=now;pan+=(mouse-pan)*.06;
   const x=w*((intro?(w<720?.66:.71):[.5,.51,.15,.82,.32,.65,.26,.5][chapter]||.5)+pan*.07);
   const y=h*(intro?.57:chapter===7?.76:.55);
   c.clearRect(0,0,w,h);
   c.globalCompositeOperation='lighter';
   const glow=c.createRadialGradient(x,y,0,x,y,Math.max(w*.48,h*.6));
   glow.addColorStop(0,'#ff5a24');glow.addColorStop(.28,'#c9363266');glow.addColorStop(1,'#06060700');
   c.fillStyle=glow;c.globalAlpha=(intro?.65:chapter===7?.41:.17)+.04*Math.sin(t*2);
   c.fillRect(0,0,w,h);
   const bright=intro||chapter===1||chapter===7;
   const count=w<720?54:95;
   for(let k=0;k<3;k++){
    const slope=k===1?-1:1;
    const gradient=c.createLinearGradient(0,0,w,0);
    gradient.addColorStop(0,'#c93632');gradient.addColorStop(.35,'#ff5a24');
    gradient.addColorStop(.69,'#ffc15a');gradient.addColorStop(1,'#ff5a24');
    c.strokeStyle=gradient;
    for(let j=0;j<count;j++){
     const f=j/count;
     c.globalAlpha=(bright?1:.22)*(.015+.13*Math.pow(1-f,5))*(.65+.35*Math.sin(j*7+k));
     c.lineWidth=j===0?1.6:.68;
     c.beginPath();
     for(let a=0;a<=104;a++){
      const u=a/104,dx=u-x/w;
      const wave=Math.sin(u*7+t*(k+1)*.56+2*k+f*1.4)*.065+Math.cos(u*14-t+k+f*2)*.027;
      const z=dx*(slope*.29*Math.sin(t*.45+k+1)+wave*3)+f*f*.23;
      c.lineTo(u*w,y+h*(z+.06*k+wave*.65));
     }
     c.stroke();
    }
   }
   for(let i=1;i<(w<720?70:155);i++){
    const u=(i*.618+Math.sin(t+i)*.013)%1;
    const q=1-((i*.357+t*(.025+i%7*.009))%1);
    c.globalAlpha=Math.sin(q*Math.PI)*(.43+.37*Math.sin(t*3+i));
    c.fillStyle=i%3?'#ffc15a':'#ff5a24';c.fillRect(u*w,q*h,1+i%2,1+i%4);
   }
  }
  const repaint=()=>{resize();if(still){last=-100;draw(0)}};
  resize();draw(0);
  window.addEventListener('resize',repaint);window.addEventListener('scroll',scroll,{passive:true});
  if(!still)window.addEventListener('pointermove',move);
  return ()=>{cancelAnimationFrame(frame);window.removeEventListener('resize',repaint);window.removeEventListener('scroll',scroll);window.removeEventListener('pointermove',move)};
 },[still,intro]);
 return <canvas className="atmos" ref={ref} aria-hidden="true"/>;
}
