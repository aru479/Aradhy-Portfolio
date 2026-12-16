import * as T from 'three';

export function player(){
 const model=new T.Group(),geo=new T.BoxGeometry();
 function part(parent:T.Group,x:number,y:number,z:number,w:number,h:number,d:number,color:string){
  const m=new T.Mesh(geo,new T.MeshStandardMaterial({color}));
  m.scale.set(w,h,d);m.position.set(x,y,z);m.castShadow=true;parent.add(m);return m
 }
 const ink='#202341',gold='#ffbe39',ember='#ff5b19';
 const head=new T.Group();model.add(head);head.position.y=2.58;
 part(head,0,0,0,1.05,1.05,.91,'#b97752');
 const skin=document.createElement('canvas');skin.width=skin.height=32;
 const ctx=skin.getContext('2d')!;
 ctx.fillStyle='#37251f';ctx.fillRect(0,0,32,32);
 const face=new T.CanvasTexture(skin);face.magFilter=T.NearestFilter;face.colorSpace=T.SRGBColorSpace;
 const photo=new Image();
 photo.onload=()=>{
  // Trace only the head from the 420 x 624 portrait; do not sample its background.
  ctx.save();ctx.scale(32/148,32/181);ctx.translate(-165,-103);
  const mask=new Path2D('M165 156 L178 124 227 101 281 104 311 147 304 229 272 281 213 280 176 246 Z');
  ctx.clip(mask);ctx.drawImage(photo,0,0);ctx.restore();face.needsUpdate=true
 };
 photo.src=import.meta.env.BASE_URL+'assets/aradhy-portrait.webp';
 const front=new T.Mesh(new T.PlaneGeometry(1.06,1.05),new T.MeshBasicMaterial({map:face}));
 front.position.z=.462;head.add(front);
 part(head,0,.49,0,1.15,.28,1.04,'#211b25');
 for(let i=0;i<6;i++)part(head,-.48+i*.19,.6+.06*Math.sin(i*4),.1,.22,.27,.91,i%2?'#322635':'#211b25');
 for(const s of [-1,1])part(head,s*.52,.22,0,.13,.54,1,'#241e27');
 part(model,0,1.53,0,1.02,1.15,.68,ink);part(model,0,1,0,1.09,.12,.74,gold);
 part(model,0,1.98,0,1.1,.14,.71,'#66528f');
 ['01100111','10100100','11100111','10100001','10100111'].forEach((row,j)=>[...row].forEach((p,i)=>{if(p==='1')part(model,(i-3.5)*.094,1.55+(2-j)*.105,.36,.092,.104,.06,gold)}));
 const cape=new T.Group();model.add(cape);cape.position.set(0,2,-.38);
 part(cape,0,-.85,0,1.26,1.7,.1,'#9f203d');part(cape,0,-1.64,0,1.32,.14,.14,ember);
 const limbs:T.Group[]=[];
 for(const s of [-1,1])for(const arm of [false,true]){
  const g=new T.Group();limbs.push(g);model.add(g);g.position.set(s*(arm?.75:.26),arm?2:1,0);
  part(g,0,-.48,0,.44,.96,.57,ink);part(g,0,-.78,0,.47,.15,.6,ember);
  if(arm){part(g,0,-.1,0,.53,.31,.76,'#493962');part(g,0,.06,0,.54,.09,.77,gold)}
  else part(g,0,-.88,.07,.48,.24,.73,'#16182e');
 }
 return {model,head,cape,limbs,dispose(){photo.onload=null;face.dispose()}}
}
