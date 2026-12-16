import * as T from 'three';
import {sites} from './realms';

export function buildWorld(r:number,quality:number){
 const root=new T.Group(), ground=new T.Group(), skyline=new T.Group(), machines=new T.Group();
 root.add(ground,skyline,machines);
 const [rock,wall,cap,trim,light,fluid]=[
 ['#625346','#f2d398','#78b946','#226d7f','#ffcb52','#34bcde'],
 ['#311f3b','#623342','#984337','#272438','#ffaf35','#ff4618'],
 ['#242240','#514984','#9b84da','#332658','#8dfaff','#8959e3'],
 ['#202842','#5b7993','#9cbbbf','#243552','#6affdc','#00b1bc'],
 ['#351e55','#853589','#ff8fc8','#301538','#fff38d','#f541c7']][r];
 const box=new T.BoxGeometry(), matte=new T.MeshStandardMaterial({roughness:.9}),lit=new T.MeshBasicMaterial();
 let seed=19+r;
 const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 type Entry=[T.Matrix4,T.Color];
 const queues=new Map<T.Group,Entry[][]>();
 function cube(parent:T.Group,x:number,y:number,z:number,w:number,h:number,d:number,color:string,glow=false){
  if(!queues.has(parent))queues.set(parent,[[],[]]);
  queues.get(parent)![+glow].push([new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z),new T.Color(color).multiplyScalar(.82+.29*random())]);
 }
 const land=cube.bind(null,ground), b=cube.bind(null,skyline);
 const rotations:T.Group[]=[],clouds:T.Group[]=[],signals:T.Group[]=[],falls:T.Group[]=[];
 function group(parent=root){const g=new T.Group();parent.add(g);return g}
 function island(x:number,y:number,z:number,size:number){
  for(let i=-size;i<=size;i++)for(let j=-size;j<=size;j++){
   const distance=Math.hypot(i,j);
   if(distance>size+random()*.85)continue;
   const depth=Math.ceil((size-distance+1)*1.2+random()*2);
   land(x+i,y-.28,z+j,1.01,.56,1.01,cap);
   land(x+i,y-.55-depth/2,z+j,1,depth,1,rock);
  }
 }
 function tree(x:number,y:number,z:number,h:number){
  b(x,y+h*.33,z,.54,h*.7,.54,rock);
  for(let i=0;i<4;i++){
   const w=(4-i)*h*.16;
   b(x,y+h*(.56+i*.16),z,w,h*.21,w,r?'#ce3544':['#26694c','#448a42','#75ac41','#9ac54a'][i]);
  }
 }
 function spire(x:number,y:number,z:number,h:number,w=2){
  b(x,y+h/2,z,w,h,w,wall);
  for(const k of [-1,1])b(x+k*w*.44,y+h/2,z+w*.5,.18,h,.23,trim);
  for(let f=1;f<h;f+=1.5)b(x,y+f,z+w*.51,.44,.8,.15,light,true);
  b(x,y+h,z,w+.55,.45,w+.55,rock);
  for(let i=0;i<4;i++)b(x,y+h+.42+i*.53,z,(4-i)*w*.31,.56,(4-i)*w*.31,trim);
  b(x,y+h+2.5,z,.15,1.2,.15,light,true);
 }
 function bridge(x:number,z:number,a:number,c:number,y:number){
  const n=Math.ceil(Math.hypot(a-x,c-z)*1.6);
  for(let i=0;i<=n;i++){
   const u=i/n,px=x+(a-x)*u,pz=z+(c-z)*u,py=y-.55*Math.sin(Math.PI*u);
   b(px,py,pz,1.5,.3,1.4,rock);
   if(i%3===0)for(const s of [-1,1])b(px,py+.46,pz+s*.63,.15,1,.15,wall);
   if(r)b(px,py+.18,pz,.67,.06,.67,fluid,true);
  }
 }
 function wheel(x:number,y:number,z:number,rad:number){
  const g=group(machines);rotations.push(g);g.position.set(x,y,z);
  for(let j=0;j<24;j++){
   const a=j*Math.PI/12;
   cube(g,rad*Math.cos(a),rad*Math.sin(a),0,.32*rad,.32*rad,.45,j%3?trim:light,j%3===0);
  }
  cube(g,0,0,0,.25,2*rad,.3,wall);cube(g,0,0,0,2*rad,.25,.3,wall);
 }
 function emblem(x:number,y:number,z:number,size:number,g=skyline){
  ['011100111','100100100','111100111','100100001','100100111'].forEach((line,i)=>[...line].forEach((p,j)=>{
   if(p==='1')cube(g,x+(j-4)*size,y+(2-i)*size,z,size*.97,size*.97,.07,light,true)
  }))
 }
 // Arrival terrace and suspended inter-realm gate
 island(0,0,4,5);
 for(let i=-3;i<=3;i++)for(let j=2;j<=7;j++)if(Math.hypot(i,j-4)<3.6)land(i,.025,j,1,.09,1,i===0||j===4?wall:trim);
 const gate=group(machines);gate.position.set(4,0,4);gate.rotation.y=-.48;
 for(const s of [-1,1]){
  cube(gate,s*1.27,1.9,0,.5,3.8,.7,rock);
  for(let i=0;i<4;i++)cube(gate,s*1.27,.45+i,0,.22,.28,.74,light,true);
 }
 cube(gate,0,3.96,0,3.3,.52,.86,trim);cube(gate,0,4.38,0,1.1,.4,.74,light,true);
 const portal=new T.Mesh(box,new T.MeshBasicMaterial({color:r===0?'#d447ff':light,transparent:true,opacity:.83}));
 portal.scale.set(2.16,3.7,.26);portal.position.y=1.9;gate.add(portal);
 for(let j=0;j<5;j++)cube(gate,-.8+j*.38,1.9,.16,.07,3.6,.09,'#ffe0fe',true);
 // Independent silhouettes for each landmark
 sites[r].forEach(([x,y,z],i)=>{
  island(x,y,z,r===0?4:3);
  if(i){const [a,,c]=sites[r][i-1];bridge(x,z,a,c,1)}
  if(!r){
   if(i===0){
    b(x,y+2,z,5,4,3,wall);
    for(const s of [-1,1])spire(x+2.15*s,y,z+1,5,1.7);
    spire(x,y,z-1,7,2.6);b(x,y+3,z+1.56,2.4,2,.2,trim);emblem(x,y+3,z+1.7,.21);
   }else{
    for(let k=-1;k<=1;k++){
     const a=x+k*2.4,c=z+Math.abs(k)*1.8;
     b(a,y+1,c,2.15,2,2,wall);
     b(a,y+.8,c+1.02,.65,1.6,.09,rock);
     for(let l=0;l<3;l++)b(a,y+2.1+l*.42,c,2.75-l*.83,.45,2.6,i===1?'#c45c37':trim);
    }
    if(i===2)wheel(x,y+3,z+2,2);
   }
   const stream=group();stream.position.set(x,y,z+3.8);falls.push(stream);
   for(let k=-1;k<=1;k++)cube(stream,k*.54,-5,0,.55,10+random(),.7,fluid);
   for(let k=0;k<14;k++)cube(stream,random()*1.45-.72,-random()*10,.4,.13,.45,.15,'#abffff',true);
  }else if(r===1){
   if(i===0){
    for(let j=-1;j<=1;j++){
     const h=5-Math.abs(j)*2;
     b(x+j*1.7,y+h/2,z,1.52,h,1.8,trim);
     for(let k=0;k<h;k++)b(x+j*1.7,y+.55+k,z,.99,.59,1.84,k%2?fluid:light,true);
    }
    wheel(x,y+5,z+1,1.35);
   }else if(i===1){
    for(let k=-1;k<=1;k++){const a=x+2.2*k;b(a,y+2,z,.42,4,.42,wall);b(a,y+4,z,1,.48,1,light,true)}
    for(let k=0;k<3;k++)b(x,y+4.6+k*.59,z,1.3+k*.55,.19,.22,'#ffc5ad',true);
   }else if(i===2){for(let j=-1;j<=1;j++)spire(x+j*1.9,y,z,4+(1-Math.abs(j))*2,1.65)}
   else if(i===3){
    b(x,y+2,z,5,4,2,trim);
    for(let j=0;j<4;j++)for(let k=0;k<12;k++)b(x-2.2+k*.4,y+.52+j,z+1,.32,.78,.26,['#ffae42','#e05d61','#6a9bcc'][Math.floor(random()*3)]);
    b(x,y+4.26,z,6,.5,3,wall);
   }else{b(x,y+1.8,z,4.5,3.6,3,wall);wheel(x,y+1.9,z+1.7,1.45)}
   const dot=group();cube(dot,0,0,0,.36,.36,.36,'#fff6ac',true);signals.push(dot);
  }else if(r===2){
   const h=2+i%3;
   for(const s of [-1,1])b(x+s*1.56,y+h/2,z,.77,h,.85,trim);
   b(x,y+h,z,4,.28,1,light,true);
   const g=group();g.position.set(x,y+h+.95,z);rotations.push(g);
   cube(g,0,0,0,1.25,1.25,1.25,i===5?'#ffdb71':cap,true);cube(g,0,0,0,.45,1.29,1.29,light,true);
  }else if(r===3){
   for(let j=-2;j<=2;j++){
    const h=i===1?6-Math.abs(j)*1.5:3;
    b(x+j,y+h/2,z,.78,h,1.5,trim);
    b(x+j,y+h/2,z+.76,.24,h*.91,.15,light,true);
    b(x+j,y+h,z,1,.34,2,wall);
   }
   wheel(x,y+2,z+1.5,i===1?2.3:1.5);
  }else{
   emblem(x,y+4,z,.5);
   for(let j=0;j<4;j++)wheel(x,y+4,z-1-j,3+j*.72);
  }
 });
 if(!r){
  bridge(-7,-4,-2,2,0);
  for(let i=0;i<20;i++){
   const x=(i%2?1:-1)*(12+random()*14),z=random()*28-20;
   island(x,0,z,2);tree(x,0,z,3+random()*5);
  }
  for(const x of [-4,-3,3])tree(x,0,x===3?0:2,3);
  for(let i=0;i<55;i++){
   const a=random()*6.28;land(4*Math.sin(a),.2,4+4*Math.cos(a),.15,.3,.15,i%4?'#a3cd43':'#fff6bb');
  }
 }
 for(let i=0;i<16+quality*14;i++){
  const a=random()*6.28,x=Math.sin(a)*(22+random()*14),z=-4+Math.cos(a)*24;
  if(z>5)continue;
  const h=4+random()*18;
  if(!r){
   for(let k=0;k<7;k++)land(x,-5+h*k/8,z,13-k*1.72,h/7,13-k*1.72,k>4?'#edf7ef':k>2?'#789995':'#477960');
   if(i%3!==0)continue;const cloud=group();clouds.push(cloud);cloud.position.set(x,7+random()*12,z);
   for(let k=0;k<3;k++)cube(cloud,k*2,k%2,0,4,1.2,2,'#fff9e6',true);
  }else if(r===1||r===3){
   land(x,h/2-5,z,3,h,3,rock);land(x,h/2-5,z+1.6,.26,h,.2,fluid,true);
   if(r===1&&i%3===0)tree(x,h-5,z,4);
   if(r===3)land(x,h-5,z,7,.8,4,wall);
  }else{
   land(x,h-8,z,1,h*.6,1,trim);land(x,h-8,z,1.15,.7,1.15,light,true);
   if(i%3===0)island(x,h-9,z,2)
  }
 }
 if(r===0||r===1||r===3){
  land(0,-6,0,110,.6,110,fluid,true);
  const ripple=group();falls.push(ripple);ripple.position.y=-5.6;
  for(let j=0;j<100;j++){
   cube(ripple,random()*50-25,0,random()*36-24,random()*3+.2,.1,.28,r===0?'#92ecff':light,true);
  }
 }
 if(r===2)for(let i=0;i<20;i++)b(-15+i*1.4,2+i*.68,-21,1.32,.6,3,wall);
 if(r===3)for(let j=-3;j<4;j++){b(j*5,10,-19,.45,24,.55,wall);b(j*5,15,-18,4.9,.35,.4,fluid,true)}
 // Conduits, planted terraces and distant islands break up the silhouettes.
 if(!r){
  for(let j=0;j<25;j++){
   const x=random()*42-21,z=-16-random()*4;
   tree(x,0,z,2+random()*4);
  }
  for(const x of [-13,12]){island(x,8,-18,2);tree(x,8,-18,3)}
 }else if(r===1){
  for(let i=0;i<18;i++){
   const x=(i%2?1:-1)*(13+random()*5),z=-random()*16;
   tree(x,-4,z,5+random()*6);
  }
  for(const x of [-2,2])spire(x,0,-22,11,3);
  for(let j=0;j<15;j++)b(-10+j*.3,4+j*.17,-j*.68,.14,.14,.65,light,true);
 }else if(r===2){
  for(let i=0;i<36;i++){
   const a=i*Math.PI/18;
   b(Math.sin(a)*9,9+Math.cos(a)*9,-23,1.7,1.7,1.8,i%3===0?light:trim,i%3===0)
  }
 }else if(r===3){
  for(let i=0;i<8;i++)for(const x of [-5,5]){
   b(x,2,-i*2,.5,4,.5,wall);b(x,4,-i*2,.25,.25,2,light,true);
  }
 }
 // Pack all static blocks into instanced draws
 for(const [parent,sets] of queues)sets.forEach((entries,i)=>{
  if(!entries.length)return;
  const mesh=new T.InstancedMesh(box,i?lit:matte,entries.length);
  entries.forEach(([m,c],k)=>{mesh.setMatrixAt(k,m);mesh.setColorAt(k,c)});
  mesh.castShadow=!i;mesh.receiveShadow=!i;parent.add(mesh)
 });
 return {root,ground,skyline,machines,portal,rotations,clouds,signals,falls};
}
