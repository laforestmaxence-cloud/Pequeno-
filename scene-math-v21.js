'use strict';
// Ray intersections in world coordinates, with inverse X rotation for articulated parts.
const SceneMath21=(()=>{
 const rotateX=(v,a)=>[v[0],v[1]*Math.cos(a)-v[2]*Math.sin(a),v[1]*Math.sin(a)+v[2]*Math.cos(a)];
 const hinge=(point,pivot,a)=>rotateX(point.map((v,i)=>v-pivot[i]),a).map((v,i)=>v+pivot[i]);
 function hit(origin,dir,o){
  if(o.tilt){origin=hinge(origin,o.pos,-o.tilt);dir=rotateX(dir,-o.tilt);}
  if(o.kind==='ball'){
   const p=origin.map((v,i)=>(v-o.pos[i])*2/o.scale[i]),d=dir.map((v,i)=>v*2/o.scale[i]);
   const A=d.reduce((s,v)=>s+v*v,0),B=2*d.reduce((s,v,i)=>s+v*p[i],0),C=p.reduce((s,v)=>s+v*v,0)-1;
   if(A<1e-14)return Infinity;if(C<=0)return 0;const disc=B*B-4*A*C;if(disc<0)return Infinity;
   const t=(-B-Math.sqrt(disc))/(2*A);return t>=0?t:Infinity;
  }
  let lo=0,hi=Infinity;for(let i=0;i<3;i++){let a=o.pos[i]-o.scale[i]/2,b=o.pos[i]+o.scale[i]/2;if(Math.abs(dir[i])<1e-8){if(origin[i]<a||origin[i]>b)return Infinity;continue}let t=(a-origin[i])/dir[i],s=(b-origin[i])/dir[i];lo=Math.max(lo,Math.min(t,s));hi=Math.min(hi,Math.max(t,s));if(lo>hi)return Infinity}return lo;
 }
 function pick(origin,dir,objects){let nearest=Infinity,term=null;for(const o of objects){if(o.pickThrough)continue;let d=hit(origin,dir,o);if(d<nearest){nearest=d;term=o.term||null}}return term;}
 // Small steps with axis separation prevent traversing furniture and allow wall sliding.
 function move(pos,delta,obstacles){let p=pos.slice();const blocked=(x,z)=>Math.abs(x)>2.95||Math.abs(z)>2.45||obstacles.some(o=>Math.abs(x-o.pos[0])<o.scale[0]/2+.26&&Math.abs(z-o.pos[2])<o.scale[2]/2+.26);let steps=Math.max(1,Math.ceil(Math.hypot(...delta)/.12));for(let j=0;j<steps;j++)for(let i=0;i<2;i++){let n=p.slice();n[i]+=delta[i]/steps;if(!blocked(n[0],n[1]))p=n}return p;}
 const focal=aspect=>(1/Math.tan(.55))*Math.min(1,aspect/.92);
 const clampZoom=z=>Math.max(7,Math.min(16,z));
 const pinchZoom=(initialZoom,initialDistance,distance)=>clampZoom(initialZoom*initialDistance/Math.max(10,distance));
 return {hit,pick,move,focal,clampZoom,pinchZoom,hinge,rotateX};})();
if(typeof module!=='undefined')module.exports=SceneMath21;
