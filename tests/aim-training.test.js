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
 assert.ok(js.includes("startAimTraining('\${d.mode}')"),'Aim Training cards must use the per-drill starter');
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


test('Micro spawns sample the fixed room rather than the direction of the current crosshair',()=>{
 const s=makeArena(),positions=[];
 for(const direction of [-1.1,0,1.1]){
  s.yaw=direction;
  const t=s.spawn('Micro',random(7337));
  assert.ok(s.inFrontStage(t,t.r));
  assert.ok(s.insideTrainingRange(t,t.r));
  positions.push([t.x,t.y,t.z,t.viewYaw,t.viewPitch]);
 }
 assert.deepEqual(positions[0],positions[1]);
 assert.deepEqual(positions[1],positions[2]);
});
test('Micro target does not respawn from a camera turn',()=>{
 const s=makeArena(),target=s.spawn('Micro',random(411));
 let calls=0;
 s.targets=[target];
 s.run={mode:'Micro',active:0,shots:7,hits:6,repositions:0,offscreenSeconds:0,
  random(){calls++;return .5},spawn:0};
 const start=js.indexOf('function targetInView(target){');
 const stop=js.indexOf('function clearRoundData(r){',start);
 vm.runInContext(js.slice(start,stop),s);
 s.yaw=1.6;
 for(let time=0;time<3000;time+=60)s.recoverOffscreenTargets(time,.06);
 assert.equal(s.targets[0],target);
 assert.equal(s.run.repositions,0);
 assert.equal(calls,0);
 assert.equal(s.run.shots,7);
 assert.equal(s.run.hits,6);
});
test('Switching hold damage changes only the finished target, never untouched targets',()=>{
 const s=makeArena(),rng=random(393);
 s.run={mode:'Switching',active:0,locked:true,phase:'playing',holding:true,
  shots:0,hits:0,times:[],missStreak:0,longestMissStreak:0,
  switchKills:0,switchEngagements:0,switchHoldTime:0,
  random:rng,repositions:0,offscreenSeconds:0,spawn:0};
 s.targets=[];
 for(let i=0;i<3;i++){const t=s.spawn('Switching',rng,s.targets);t.hp=1;s.targets.push(t)}
 const original=s.targets.slice();
 const start=js.indexOf('function targetInView(target){'),stop=js.indexOf('function clearRoundData(r){',start);
 vm.runInContext(js.slice(start,stop),s);
 s.yaw=1.5;
 for(let time=0;time<2000;time+=50)s.recoverOffscreenTargets(time,.05);
 for(let i=0;i<3;i++)assert.equal(s.targets[i],original[i],'untouched target must remain at its original position');
 s.yaw=Math.atan2(original[0].x,original[0].z);
 s.pitch=Math.atan2(original[0].y,Math.hypot(original[0].x,original[0].z));
 s.shotAudio=()=>{};s.addHitEffect=()=>{};s.performance={now:()=>2500};
 const holdStart=js.indexOf('const SWITCH_HOLD_SECONDS=');
 const holdEnd=js.indexOf('function hit(){',holdStart);
 vm.runInContext(js.slice(holdStart,holdEnd),s);
 s.updateHoldSwitching(.04);
 assert.equal(s.run.hits,0,'a short hold cannot kill the target');
 assert.ok(original[0].hp<1&&original[0].hp>0,'HP drains gradually');
 assert.equal(s.run.switchEngagements,1,'only one target was engaged');
 s.updateHoldSwitching(.04);
 assert.equal(s.run.hits,0,'still alive after 80ms');
 s.updateHoldSwitching(.02);
 assert.equal(s.run.hits,1);
 assert.equal(s.run.shots,1,'one engaged target, not multiple virtual shots');
 assert.equal(s.run.switchKills,1);
 assert.equal(s.targets.length,3);
 assert.notEqual(s.targets[0],original[0],'only depleted target is replaced');
 assert.equal(s.targets[1],original[1],'second untouched target stays');
 assert.equal(s.targets[2],original[2],'third untouched target stays');
 assert.equal(s.targets[1].hp,1);
 assert.equal(s.targets[2].hp,1);
 s.run.holding=false;s.yaw=Math.atan2(s.targets[0].x,s.targets[0].z);
 s.pitch=Math.atan2(s.targets[0].y,Math.hypot(s.targets[0].x,s.targets[0].z));
 const before=s.targets[0].hp;s.updateHoldSwitching(.5);
 assert.equal(s.targets[0].hp,before,'releasing the mouse stops damage');
});
test('Tracking visibly changes to green only on crosshair contact',()=>{
 const s=makeArena();
 s.run={mode:'Tracking',active:0};
 const target=s.spawn('Tracking',random(487));
 s.targets=[target];
 const start=js.indexOf('function trackingContact(');
 const end=js.indexOf('function frame(now){',start);
 assert.ok(start>=0&&end>start);
 vm.runInContext(js.slice(start,end),s);
 const stops=[];
 s.settings.color='#ff4655';
 s.devicePixelRatio=1;
 s.ctx={
  save(){},restore(){},beginPath(){},arc(){},fill(){},stroke(){},fillText(){},
  createRadialGradient(){return{addColorStop(offset,color){stops.push(color)}}}
 };
 const moving=s.pos(target);
 s.yaw=Math.atan2(moving.x,moving.z);
 s.pitch=Math.atan2(moving.y,Math.hypot(moving.x,moving.z));
 assert.equal(s.trackingContact(target),true);
 s.drawArenaTargets();
 assert.ok(stops.includes('#45ffad'),'tracking on-target color should be green');
 stops.length=0;
 s.yaw+=.6;
 assert.equal(s.trackingContact(target),false);
 s.drawArenaTargets();
 assert.ok(!stops.includes('#45ffad'),'tracking off-target color returns to user preset');
 assert.match(js,/if\(trackingContact\(targets\[0\],q\)\)run\.onTarget\+=dt/);
});
