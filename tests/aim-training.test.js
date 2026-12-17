// node --test tests/aim-training.test.js
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8');
const js=(html.match(/<script>([\s\S]*?)<\/script>/)||[])[1];
assert.ok(js);
function part(a,b){
 const i=js.indexOf(a),j=js.indexOf(b,i);
 assert.ok(i>=0&&j>i,a+'..'+b+' must be present');
 return js.slice(i,j);
}
const geometry=part('function screenWorld(','function calinfo()')+
 part('function camera(p){',"document.addEventListener('keydown'");
function makeArena(){
 const sandbox={Math,rad:Math.PI/180,settings:{fov:103},
  cv:{width:1920,height:1080},yaw:0,pitch:0,run:{mode:'Micro',active:0}};
 vm.createContext(sandbox);
 vm.runInContext(geometry,sandbox);
 return sandbox;
}
function random(seed){
 let n=seed>>>0;
 return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296};
}
test('All Aim Training buttons use explicit Aim Training starters',()=>{
 assert.match(js,/function startAimTraining\(mode\)/);
 assert.match(js,/btn\('START',`startAimTraining\('\$\{n\}'\)`\)/);
 const fn=part('function startAimTraining(mode){','function findSens(kind)');
 const observed=[],s={run:null,start(mode){observed.push(mode);s.run={}},Math};
 vm.createContext(s);vm.runInContext(fn,s);
 for(const mode of ['Flick','Micro','Tracking','Switching']){
  s.startAimTraining(mode);
  assert.equal(s.run.source,'aim');
  assert.equal(s.run.duration,60);
 }
 assert.deepEqual(observed,['Flick','Micro','Tracking','Switching']);
 s.startAimTraining('Calibration');
 assert.deepEqual(observed,['Flick','Micro','Tracking','Switching']);
});
test('Aim Training Micro and Switching spawns remain in front stage even when camera turns away',()=>{
 const s=makeArena(),rng=random(3344);
 for(const [w,h] of [[1920,1080],[3440,1440],[1080,1920]])
 for(const fov of [60,103,120]){
  s.cv.width=w;s.cv.height=h;s.settings.fov=fov;
  for(const angle of [-Math.PI,-1.5,-.7,0,.7,1.5,Math.PI]){
   s.yaw=angle;
   for(const mode of ['Micro','Switching']){
    const targets=[];
    for(let k=0;k<3;k++){
     const t=s.spawn(mode,rng,targets);
     assert.ok(s.inFrontStage(t,t.r),'spawn left frontal stage: '+mode+' / yaw '+angle);
     assert.ok(s.insideTrainingRange(t,t.r));
     assert.ok(t.z>0);
     assert.equal(t.viewYaw,0);
     assert.equal(t.viewPitch,0);
     targets.push(t);
    }
   }
  }
 }
});
test('Tracking target trajectory stays inside the forward stage for full 60-second training',()=>{
 const s=makeArena(),rng=random(7801);
 for(const fov of [60,103,120])for(const [w,h] of [[1920,1080],[1080,1920]]){
  s.settings.fov=fov;s.cv.width=w;s.cv.height=h;
  s.run.mode='Tracking';s.yaw=0;
  for(let i=0;i<16;i++){
   const t=s.spawn('Tracking',rng);
   assert.ok(s.inFrontStage(t,t.r));
   s.yaw=1.8;
   for(let sec=0;sec<=60;sec+=.25){
    s.run.active=sec;
    const p=s.pos(t);
    assert.ok(s.inFrontStage(p,p.r),'Tracking out of stage, '+JSON.stringify({sec,fov,w,h,i,p}));
   }
   s.yaw=0;
  }
 }
});
test('Flick center and sides both stay in Aim Training frontal stage',()=>{
 const s=makeArena(),rng=random(18);
 assert.ok(s.inFrontStage(s.flickCenterTarget(),.28));
 for(const fov of [60,103,120]){
  s.settings.fov=fov;
  for(let i=0;i<300;i++){
   const p=s.flickSideTarget(rng);
   assert.ok(s.inFrontStage(p,p.r),'Flick side left room: '+JSON.stringify(p));
   assert.equal(p.flickRole,'side');
  }
 }
});
