import {useEffect,useRef} from 'react';
import * as T from 'three';
import {buildWorld} from './terrain';
import {player} from './player';
import {sites} from './realms';

type Options={realm:number;intro:boolean;still:boolean;focus:number;leaving:boolean;quality:number;fallback:()=>void};
export default function Scene(props:Options){
 const host=useRef<HTMLDivElement>(null),live=useRef(props);live.current=props;
 const {realm:r,quality:q}=props;
 useEffect(()=>{
  const mount=host.current!;
  let renderer:T.WebGLRenderer;
  try{renderer=new T.WebGLRenderer({antialias:q>0,alpha:true,powerPreference:'high-performance'})}
  catch{live.current.fallback();return}
  const canvas=renderer.domElement;mount.append(canvas);
  renderer.shadowMap.enabled=q===2;renderer.shadowMap.type=T.PCFShadowMap;
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(42,1,.1,140);
  const sky=['#bbebee','#b94a48','#443582','#4e89a2','#a94988'][r];
  const fog=new T.Fog(sky,29,72);scene.fog=fog;
  const sun=new T.DirectionalLight(r===0?'#ffe6bc':'#ffe9cf',2.35);
  sun.position.set(10,19,9);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
  Object.assign(sun.shadow.camera,{left:-22,right:22,top:22,bottom:-22,far:65});sun.shadow.normalBias=.045;
  scene.add(sun,new T.HemisphereLight('#ffffff',r?'#da85aa':'#a4bec4',1.8));
  const world=buildWorld(r,q),hero=player();
  scene.add(world.root,hero.model);
  const stars=new T.BufferGeometry(),positions=new Float32Array((q+1)*165*3);
  for(let i=0;i<positions.length;i++)positions[i]=(Math.random()-.5)*48;
  stars.setAttribute('position',new T.BufferAttribute(positions,3));
  const dust=new T.Points(stars,new T.PointsMaterial({color:r===1?'#ffb330':'#fffed4',size:r?.12:.065}));scene.add(dust);
  const pins=Array.from(mount.parentElement!.querySelectorAll<HTMLElement>('[data-pin]'));
  const points=[...sites[r].map(([x,y,z],i)=>new T.Vector3(x,y+[ [8,4,5],[6,6,8,5,4],[5,6,7,5,6,7],[4,7,4],[6]][r][i],z)),new T.Vector3(4,4.6,4)];
  const keys=new Set<string>(),target=new T.Vector3(),dest=new T.Vector3(),view=new T.Vector3();
  let moved=0,slow=0;let angle=.055,pitch=.32,zoom=1,startX=0,startY=0,drag=false,elapsed=0,last=0,id=0,px=0,pz=5,wave=0,travel=0,auto=true;
  const resize=()=>{const {clientWidth:w,clientHeight:h}=mount;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio,[1,1.3,1.75][q]));renderer.setSize(w,h,false)};
  const down=(e:PointerEvent)=>{moved=0;drag=true;auto=false;startX=e.clientX;startY=e.clientY;canvas.setPointerCapture(e.pointerId)};
  const move=(e:PointerEvent)=>{if(drag){moved+=Math.abs(e.clientX-startX)+Math.abs(e.clientY-startY);angle-=(e.clientX-startX)*.006;pitch=T.MathUtils.clamp(pitch+(e.clientY-startY)*.005,.1,.95);startX=e.clientX;startY=e.clientY}};
  const hitboxes=points.map((v,i)=>new T.Box3(new T.Vector3(v.x-2.3,0,v.z-1.8),new T.Vector3(v.x+2.3,v.y,v.z+1.8)));
  const pick=(e:PointerEvent)=>{
   if(moved>6||live.current.intro)return;
   const ray=new T.Raycaster();
   ray.setFromCamera(new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),camera);
   let best=Infinity,index=-1;
   hitboxes.forEach((box,i)=>{
    const h=ray.ray.intersectBox(box,new T.Vector3());
    if(h&&h.distanceTo(camera.position)<best){best=h.distanceTo(camera.position);index=i}
   });
   if(index>=0)pins[index]?.click();
  };
  canvas.addEventListener('pointerup',pick);
  const release=()=>{drag=false};
  const wheel=(e:WheelEvent)=>{if(!e.ctrlKey)zoom=T.MathUtils.clamp(zoom+e.deltaY*.0008,.56,1.42)};
  const key=(e:KeyboardEvent)=>{if(document.querySelector('dialog[open]')||e.ctrlKey||e.metaKey)return;keys.add(e.code);if(e.code==='KeyR'){angle=.055;pitch=.32;zoom=1;px=0;pz=5;auto=true}};
  const up=(e:KeyboardEvent)=>keys.delete(e.code);
  const clear=()=>keys.clear();
  const control=(e:Event)=>{const k=(e as CustomEvent<string>).detail;if(k==='wave')wave=1.4;else if(k==='reset'){angle=.055;pitch=.32;zoom=1;px=0;pz=5;auto=true}else zoom=T.MathUtils.clamp(zoom+(k==='in'?-.15:.15),.56,1.42)};
  const lost=()=>live.current.fallback();
  canvas.addEventListener('pointerdown',down);canvas.addEventListener('pointermove',move);canvas.addEventListener('lostpointercapture',release);canvas.addEventListener('wheel',wheel);canvas.addEventListener('webglcontextlost',lost);
  window.addEventListener('resize',resize);window.addEventListener('keydown',key);window.addEventListener('keyup',up);window.addEventListener('blur',clear);window.addEventListener('craft-control',control);
  resize();
  function frame(now:number){
   id=requestAnimationFrame(frame);
   const {still,intro,focus,leaving}=live.current;
   if(now-last<(still?48:[38,24,15][q]))return;
   if(!still&&now-last>65&&last>0)slow++;else slow=Math.max(0,slow-1);
   if(slow===28){renderer.setPixelRatio(1);renderer.shadowMap.enabled=false}
   const dt=Math.min(.08,(now-last)/1000);last=now;if(!still)elapsed+=dt;
   const t=still?4:elapsed,phase=intro?t:t*2.3;
   world.ground.scale.y=Math.min(1,.03+phase*1.6);
   world.skyline.scale.y=T.MathUtils.clamp((phase-.25)*1.4,.001,1);
   world.machines.scale.y=world.skyline.scale.y;
   world.portal.material.opacity=.72+.18*Math.sin(t*4);
   world.rotations.forEach((g,i)=>g.rotation.z=t*(i%2?-.47:.52));
   world.falls.forEach((g,i)=>g.position.y=(g.position.y<-4?-5.6:1)+Math.sin(t*3+i)*.08);
   if(world.falls.length)world.falls[world.falls.length-1].position.x=2*Math.sin(t*.6);
   world.clouds.forEach((g,i)=>g.position.x+=still?0:dt*.5*Math.cos(t*.12+i));
   world.signals.forEach((g,i)=>{const a=sites[r][i],b=sites[r][(i+1)%sites[r].length],u=(t*.32+i*.1)%1;g.position.set(a[0]+(b[0]-a[0])*u,5+Math.sin(u*3.14)*3,a[2]+(b[2]-a[2])*u)});
   dust.rotation.y=t*.026;dust.position.y=Math.sin(t*.35);
   const sunset=r===0?.5-.5*Math.cos(t*.12):0;
   sun.color.setRGB(1,.83-.4*sunset,.62-.32*sunset);mount.style.setProperty('--sunset',String(sunset*.65));
   const dir=(a:string,b:string)=>Number(keys.has(a))-Number(keys.has(b));
   if(document.querySelector('dialog[open]'))keys.clear();
   const dx=dir('KeyD','KeyA'),dz=dir('KeyS','KeyW'),speed=keys.has('ShiftLeft')?4:2;
   angle+=dir('ArrowRight','ArrowLeft')*dt;pitch=T.MathUtils.clamp(pitch+dir('ArrowDown','ArrowUp')*dt,.1,.95);
   px=T.MathUtils.clamp(px+dx*dt*speed,-2.65,2.4);pz=T.MathUtils.clamp(pz+dz*dt*speed,2.3,6.7);
   travel=leaving&&!still?Math.min(1,travel+dt*1.65):0;
   const a=angle+(auto?Math.sin(t*.22)*.085:0)+(intro?Math.max(0,1-t/2)*.55:0);
   const step=still?0:dx||dz||travel?Math.sin(t*speed*5)*.66:Math.sin(t*2)*.055;
   hero.model.position.set(px+(4-px)*travel,.09+Math.max(0,1.33-phase)*7+Math.abs(step)*.13,pz+(4-pz)*travel);
   hero.model.rotation.y=travel?-1.4:dx?dx*1.25:dz<0?Math.PI:a;
   hero.head.rotation.y=Math.sin(t)*.13;hero.cape.rotation.x=.27+Math.abs(step)*.6;
   hero.limbs.forEach((g,i)=>g.rotation.x=(i===0||i===3?1:-1)*step);
   wave=Math.max(0,wave-dt);hero.limbs[3].rotation.z=wave?2.4+.36*Math.sin(t*13):.06;
   const mobile=camera.aspect<.94;
   const distance=(intro?(mobile?25:19):Math.max(28,Math.min(58,24/camera.aspect)))*zoom;
   fog.near=Math.max(29,distance+3);fog.far=fog.near+42;
   const spot=points[focus];
   dest.set(0,intro?3.45:2.65,intro?2:0);
   if(spot&&!intro)dest.copy(spot).add(new T.Vector3(0,-2,0));
   if(leaving)dest.set(4,2,4);
   const d=leaving?1.7:spot&&!intro?11:distance+(intro?Math.max(0,2-t)*6:0);
   const p=intro?.19:pitch;
   view.set(Math.sin(a)*Math.cos(p)*d,d*Math.sin(p),Math.cos(a)*Math.cos(p)*d).add(dest);
   const mix=still||now===0||camera.position.lengthSq()===0?1:1-Math.exp(-dt*(leaving?6:4));
   target.lerp(dest,mix);camera.position.lerp(view,mix);camera.lookAt(target);camera.updateMatrixWorld();
   const placed:{x:number,y:number}[]=[];
   if(!intro&&!leaving)points.forEach((point,i)=>{
    const pin=pins[i];if(!pin)return;
    const v=point.clone().project(camera);
    const margin=mobile?48:67;
    const x=T.MathUtils.clamp((v.x*.5+.5)*innerWidth,margin,innerWidth-margin);
    let y=Math.max(114,(.5-v.y*.5)*innerHeight);
    while(placed.some(p=>Math.abs(x-p.x)<(mobile?92:132)&&Math.abs(y-p.y)<42))y+=44;
    const visible=Math.abs(v.x)<1.35&&v.z<=1&&y<innerHeight-118;
    if(visible)placed.push({x,y});
    pin.style.left=x+'px';pin.style.top=y+'px';pin.style.visibility=visible?'visible':'hidden';
   });
   renderer.render(scene,camera)
  }
  frame(100);
  return ()=>{
   cancelAnimationFrame(id);window.removeEventListener('resize',resize);window.removeEventListener('keydown',key);window.removeEventListener('keyup',up);window.removeEventListener('blur',clear);window.removeEventListener('craft-control',control);
   canvas.removeEventListener('webglcontextlost',lost);hero.dispose();sun.shadow.dispose();
   scene.traverse(o=>{if(o instanceof T.Mesh||o instanceof T.Points){o.geometry.dispose();o.material.dispose();if(o instanceof T.InstancedMesh)o.dispose()}});
   renderer.dispose();canvas.remove()
  };
 },[r,q]);
 return <div ref={host} className="render"/>;
}
