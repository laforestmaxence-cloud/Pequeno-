const {test}=require('node:test'),a=require('node:assert/strict'),M=require('../scene-math-v21.js'),{execFileSync}=require('node:child_process'),path=require('node:path');
// CPU mesh tests are not physical touchscreen/WebGL tests.
const mesh=[-.5,-.5,0,0,0,1,.5,-.5,0,0,0,1,0,.5,0,0,0,1];
const object=(term,z=0)=>({pos:[0,0,z],scale:[2,2,2],kind:'triangle',term});
test('exact rendered triangle does not select its empty bounding-box corner',()=>{a.equal(M.pickMesh([.9,.9,5],[0,0,-1],[object('front')],{triangle:mesh}),null);a.equal(M.pickMesh([0,0,5],[0,0,-1],[object('front')],{triangle:mesh}),'front');});
test('visible nearest triangle wins, and opaque geometry occludes selection',()=>{a.equal(M.pickMesh([0,0,5],[0,0,-1],[object('rear'),object('front',2)],{triangle:mesh}),'front');a.equal(M.pickMesh([0,0,5],[0,0,-1],[object('rear'),object(null,2)],{triangle:mesh}),null);});
test('near-plane clipping excludes a hidden triangle without excluding a deeper object',()=>{a.equal(M.pickMesh([0,0,5],[0,0,-1],[object('far'),object('near',4.95)],{triangle:mesh},.1,10),'far');});
test('screen rays use content rectangle rather than border or backing pixels',()=>{const cam={z:[0,0,1],x:[1,0,0],y:[0,1,0],aspect:2,f:2};const rect={left:10,top:20,borderX:2,borderY:3,width:400,height:200};a.deepEqual(M.screenRay(cam,rect,212,123),[0,0,-1]);a.equal(M.screenRay(cam,rect,11,22),null);});
function probe(w,h){return JSON.parse(execFileSync(process.execPath,[path.join(__dirname,'capture-scene-v21.cjs'),String(w),String(h),'0','probe'],{maxBuffer:10e6}));}
for(const [w,h] of [[820,560],[390,410]])test(`direct taps on projected scene geometry at ${w}x${h}, including close views and drag/pinch rejection`,()=>{const p=probe(w,h);for(const [term,hit] of Object.entries(p.hits))a.equal(hit,term);a.equal(p.closeHit,'el peluche');a.equal(p.closerHit,'el peluche');a.ok(p.dragSuppressed);a.ok(p.pinchSuppressed);});
