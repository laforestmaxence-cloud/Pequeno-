const {test}=require('node:test'),a=require('node:assert/strict'),M=require('../scene-math-v21.js');
test('two-finger pan shifts camera target and clamps within room',()=>{a.deepEqual(M.panTarget([0,.8,0],100,0,0,4,400),[-1,.8,0]);a.deepEqual(M.panTarget([0,.8,0],-10000,10000,0,4,400),[2.85,.8,2.4]);});
test('camera elevation remains positive and bounded',()=>{a.equal(M.cameraRise(-2),.08);a.equal(M.cameraRise(2),1.05);a.equal(M.cameraRise(.34),.34);});
