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
 // The same mesh triangles and affine transform used for rendering; double-sided like WebGL.
 function meshHit(origin,dir,o,verts,minT=0,maxT=Infinity){
  if(o.tilt){origin=hinge(origin,o.pos,-o.tilt);dir=rotateX(dir,-o.tilt);}
  const p=origin.map((v,i)=>(v-o.pos[i])/o.scale[i]),d=dir.map((v,i)=>v/o.scale[i]);let best=maxT;
  for(let i=0;i<verts.length;i+=18){const ax=verts[i],ay=verts[i+1],az=verts[i+2],ex=verts[i+6]-ax,ey=verts[i+7]-ay,ez=verts[i+8]-az,fx=verts[i+12]-ax,fy=verts[i+13]-ay,fz=verts[i+14]-az;
   const hx=d[1]*fz-d[2]*fy,hy=d[2]*fx-d[0]*fz,hz=d[0]*fy-d[1]*fx,det=ex*hx+ey*hy+ez*hz;if(Math.abs(det)<1e-10)continue;
   const sx=p[0]-ax,sy=p[1]-ay,sz=p[2]-az,u=(sx*hx+sy*hy+sz*hz)/det;if(u<0||u>1)continue;
   const qx=sy*ez-sz*ey,qy=sz*ex-sx*ez,qz=sx*ey-sy*ex,v=(d[0]*qx+d[1]*qy+d[2]*qz)/det;if(v<0||u+v>1)continue;
   const t=(fx*qx+fy*qy+fz*qz)/det;if(t>=minT&&t<best)best=t;
  }return best===maxT?Infinity:best;
 }
 function pickMeshHit(origin,dir,objects,geometry,minT=0,maxT=Infinity){let nearest=maxT,object=null;for(const o of objects){if(o.pickThrough||!geometry[o.kind]||hit(origin,dir,o)>nearest)continue;const d=meshHit(origin,dir,o,geometry[o.kind],minT,nearest);if(d<nearest){nearest=d;object=o}}return object?{object,term:object.term||null,distance:nearest,point:origin.map((v,i)=>v+dir[i]*nearest)}:null;}
 const pickMesh=(...args)=>pickMeshHit(...args)?.term||null;
 // Coordinates in CSS pixels, not device pixels; borders do not belong to the viewport.
 function screenRay(camera,rect,clientX,clientY){const nx=(clientX-rect.left-rect.borderX)/rect.width*2-1,ny=1-(clientY-rect.top-rect.borderY)/rect.height*2;if(!Number.isFinite(nx+ny)||Math.abs(nx)>1||Math.abs(ny)>1)return null;const dir=camera.z.map((v,i)=>-v+camera.x[i]*nx*camera.aspect/camera.f+camera.y[i]*ny/camera.f),len=Math.hypot(...dir);return dir.map(v=>v/len);}
 // Small steps with axis separation prevent traversing furniture and allow wall sliding.
 function move(pos,delta,obstacles){let p=pos.slice();const blocked=(x,z)=>Math.abs(x)>2.95||Math.abs(z)>2.45||obstacles.some(o=>Math.abs(x-o.pos[0])<o.scale[0]/2+.26&&Math.abs(z-o.pos[2])<o.scale[2]/2+.26);let steps=Math.max(1,Math.ceil(Math.hypot(...delta)/.12));for(let j=0;j<steps;j++)for(let i=0;i<2;i++){let n=p.slice();n[i]+=delta[i]/steps;if(!blocked(n[0],n[1]))p=n}return p;}
 const focal=aspect=>(1/Math.tan(.55))*Math.min(1,aspect/.92);
 const clampZoom=z=>Math.max(7,Math.min(16,z));
 const pinchZoom=(initialZoom,initialDistance,distance)=>clampZoom(initialZoom*initialDistance/Math.max(10,distance));
 const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
 // Pan in camera-relative horizontal/depth axes; keep target inside room bounds.
 function panTarget(target,dx,dy,angle,zoom,height){const speed=zoom/Math.max(1,height);return [clamp(target[0]-speed*(Math.cos(angle)*dx-Math.sin(angle)*dy),-2.85,2.85),target[1],clamp(target[2]+speed*(Math.sin(angle)*dx+Math.cos(angle)*dy),-2.4,2.4)];}
 const cameraRise=r=>clamp(r,.08,1.05);
 return {panTarget,cameraRise,hit,pick,meshHit,pickMesh,pickMeshHit,screenRay,move,focal,clampZoom,pinchZoom,hinge,rotateX};})();
if(typeof module!=='undefined')module.exports=SceneMath21;
