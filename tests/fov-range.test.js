// node --test tests/fov-range.test.js
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8');
const js=(html.match(/<script>([\s\S]*?)<\/script>/)||[])[1];
assert.ok(js);
const start=js.indexOf('function screenWorld(');
const beforeRng=js.indexOf('function rng(seed){',start);
const cameraAt=js.indexOf('function camera(p){');
const cameraEnd=js.indexOf("document.addEventListener('keydown'",cameraAt);
assert.ok(start>=0&&beforeRng>start&&cameraAt>=0&&cameraEnd>cameraAt);
const code=js.slice(start,beforeRng)+'\n'+js.slice(cameraAt,cameraEnd);
function makeArena(){
 const state={
  settings:{fov:103},cv:{width:1920,height:1080},yaw:0.27,pitch:-0.14,rad:Math.PI/180,
  Math,run:{mode:'Flick',active:0}
 };
 vm.createContext(state);
 vm.runInContext(code,state);
 return state;
}
function seeded(n){
 let seed=n>>>0;
 return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
}
function withinSafeFov(s,target){
 const p=s.project(target);
 assert.ok(p,'target must be in front of camera');
 const radius=s.screenRadius(target.d,target.r);
 const nx=Math.abs(p.x-s.cv.width/2)/(s.cv.width/2)+radius.x;
 const ny=Math.abs(p.y-s.cv.height/2)/(s.cv.height/2)+radius.y;
 assert.ok(nx<=.781,'target edge outside 78% of horizontal half FOV: '+nx);
 assert.ok(ny<=.701,'target edge outside 70% of vertical half FOV: '+ny);
}
test('Flick, Micro, Tracking, and Switching spawns stay inside visible FOV across aspect ratios',()=>{
 const s=makeArena();
 const screens=[[1920,1080],[3440,1440],[1080,1920],[1280,800]];
 for(const [w,h] of screens)for(const fov of [60,103,120]){
  s.cv.width=w;s.cv.height=h;s.settings.fov=fov;
  for(const mode of ['Flick','Micro','Tracking','Switching']){
   s.run.mode=mode;
   const rng=seeded(123456),existing=[];
   for(let i=0;i<100;i++){
    if(mode==='Switching'&&i%3===0)existing.length=0;
    const target=s.spawn(mode,rng,existing);
    withinSafeFov(s,target);
    if(mode==='Switching')existing.push(target);
   }
  }
 }
});
test('Tracking target movement stays in a safe FOV area relative to its spawn camera',()=>{
 const s=makeArena();s.run.mode='Tracking';const rng=seeded(947);
 for(let n=0;n<16;n++){
  const target=s.spawn('Tracking',rng);
  for(let t=0;t<=60;t+=.5){
   s.run.active=t;
   withinSafeFov(s,s.pos(target));
  }
 }
});
test('Visible targets stay centered while looking into the fixed forward arena',()=>{
 const s=makeArena();s.yaw=0.68;s.pitch=.26;
 const t=s.spawn('Flick',seeded(100));
 withinSafeFov(s,t);
 assert.ok(s.insideTrainingRange(t,t.r));
 s.yaw=-.58;s.pitch=-.24;
 const t2=s.spawn('Micro',seeded(112));
 withinSafeFov(s,t2);
 assert.ok(s.insideTrainingRange(t2,t2.r));
});
test('Switching targets are separated to avoid stacking at the same screen location',()=>{
 const s=makeArena();s.run.mode='Switching';const rng=seeded(55),targets=[];
 for(let i=0;i<3;i++)targets.push(s.spawn('Switching',rng,targets));
 for(let i=0;i<targets.length;i++)for(let j=i+1;j<targets.length;j++){
  const a=targets[i],b=targets[j];
  assert.ok(Math.hypot((a.nx-b.nx)*.9,a.ny-b.ny)>.28);
 }
});
test('Auto uses Competitive in Sens Finder and Range in Aim Training, including legacy backgrounds',()=>{
 const start=js.indexOf('const BACKGROUND_PRESETS=[');
 const end=js.indexOf("function card(title,desc,button='')",start);
 assert.ok(start>=0&&end>start);
 const s={settings:{trainingBackground:'auto'},run:{duel:true,mode:'Flick'},Math};
 vm.createContext(s);
 vm.runInContext(js.slice(start,end),s);
 assert.equal(s.backgroundMode(),'competitive');
 s.run={duel:false,mode:'Micro'};
 assert.equal(s.backgroundMode(),'range');
 s.settings.trainingBackground='minimal';
 assert.equal(s.backgroundMode(),'range');
 s.settings.trainingBackground='standard';
 assert.equal(s.backgroundMode(),'range');
 s.settings.trainingBackground='immersive';
 assert.equal(s.backgroundMode(),'immersive');
 s.settings.trainingBackground='something-unrecognized';
 assert.equal(s.backgroundSelection(),'auto');
});


test('Target returns to visible training area after deliberate camera rotation, without scoring a miss',()=>{
 const s=makeArena(),rng=seeded(412);
 s.run={mode:'Flick',active:0,shots:4,hits:3,random:rng,repositions:0,offscreenSeconds:0,spawn:0};
 s.targets=[s.spawn('Flick',rng)];
 const begin=js.indexOf('function targetInView(target){');
 const end=js.indexOf('function clearRoundData(r){',begin);
 assert.ok(begin>0&&end>begin);
 vm.runInContext(js.slice(begin,end),s);
 assert.ok(s.targetInView(s.targets[0]));
 s.yaw+=1.4; // the old stationary world target must now leave the camera field of view
 assert.equal(s.targetInView(s.targets[0]),false);
 assert.equal(s.recoverOffscreenTargets(1000,.016),true);
 assert.equal(s.run.repositions,0,'short turn has a grace period');
 s.recoverOffscreenTargets(1320,.016);
 assert.equal(s.run.repositions,1);
 assert.equal(s.targetInView(s.targets[0]),true,'new target is back inside the visible training stage');
 assert.equal(s.run.hits,3,'recovery must not award a hit');
 assert.equal(s.run.shots,4,'recovery must not count as a miss');
});
test('Tracking repositions only when target is outside, keeping projected sphere in view',()=>{
 const s=makeArena(),rng=seeded(897);
 s.run={mode:'Tracking',active:0,random:rng,repositions:0,offscreenSeconds:0,spawn:0};
 s.targets=[s.spawn('Tracking',rng)];
 const begin=js.indexOf('function targetInView(target){');
 const end=js.indexOf('function clearRoundData(r){',begin);
 vm.runInContext(js.slice(begin,end),s);
 for(let t=0;t<15;t+=.2){
  s.run.active=t;
  assert.equal(s.targetInView(s.targets[0]),true,'tracking target stays inside stage when view is stationary');
  s.recoverOffscreenTargets(t*1000,.2);
 }
 assert.equal(s.run.repositions,0,'normal Tracking does not trigger offscreen recovery');
 s.yaw-=1.5;s.recoverOffscreenTargets(16000,.016);
 s.recoverOffscreenTargets(16310,.016);
 assert.equal(s.run.repositions,1);
 assert.equal(s.targetInView(s.targets[0]),true);
});
test('Sensitivity analysis rejects excessive offscreen repositioning as a quality issue',()=>{
 const s=makeArena();
 const begin=js.indexOf('function scoreSensRound(row){');
 const end=js.indexOf('function analyseSens(',begin);
 assert.ok(begin>=0&&end>begin);
 vm.runInContext(js.slice(begin,end),s);
 const row={mode:'Flick',sens:.32,shots:25,hits:20,seconds:25,
  frameStalls:0,stallMs:0,repositions:3,offscreenSeconds:1.5,complete:true};
 assert.equal(s.scoreSensRound(row),null);
 row.repositions=0;row.offscreenSeconds=0;
 assert.ok(s.scoreSensRound(row)>0);
});


test('Flick targets stay within the front 180-degree world hemisphere and arena walls',()=>{
 const s=makeArena(),rs=seeded(32451);
 for(const [w,h] of [[1920,1080],[3440,1440],[1080,1920]])
 for(const fov of [60,103,120]){
  s.cv.width=w;s.cv.height=h;s.settings.fov=fov;s.pitch=0;
  for(const deg of [-180,-120,-80,-40,0,40,80,120,180]){
   s.yaw=deg*Math.PI/180;
   for(let i=0;i<45;i++){
    const t=s.spawn('Flick',rs);
    assert.ok(s.insideTrainingRange(t,t.r),
     'target outside room for yaw='+deg+', fov='+fov+': '+JSON.stringify(t));
    assert.ok(t.z>0,'targets cannot spawn behind initial forward direction');
    assert.ok(Math.abs(Math.atan2(t.x,t.z))<Math.PI/2,
      'targets must stay inside forward 180-degree hemisphere');
   }
  }
 }
});
test('When looking behind the room, recovery does not respawn targets outside it',()=>{
 const s=makeArena(),rs=seeded(351);
 s.yaw=0;s.pitch=0;
 s.run={mode:'Flick',active:0,random:rs,repositions:0,offscreenSeconds:0,spawn:0};
 s.targets=[s.spawn('Flick',rs)];
 const begin=js.indexOf('function targetInView(target){');
 const end=js.indexOf('function clearRoundData(r){',begin);
 vm.runInContext(js.slice(begin,end),s);
 s.yaw=Math.PI;
 assert.equal(s.targetInView(s.targets[0]),false);
 assert.equal(s.spawn('Flick',rs,[],true),null,'must not return a visible target outside front arena');
 s.recoverOffscreenTargets(1000,.016);
 s.recoverOffscreenTargets(1400,.016);
 assert.equal(s.run.repositions,0,'do not follow camera into the rear hemisphere');
 assert.ok(s.insideTrainingRange(s.targets[0],s.targets[0].r));
 s.yaw=0;
 s.recoverOffscreenTargets(1700,.016);
 assert.ok(s.insideTrainingRange(s.targets[0],s.targets[0].r));
});

test('Tracking positions never cross the physical room as the target oscillates',()=>{
 const s=makeArena(),rng=seeded(811);
 for(const yaw of [-1,-.6,0,.6,1]){
  s.yaw=yaw;s.pitch=.18;s.run.mode='Tracking';
  for(let i=0;i<16;i++){
   const target=s.spawn('Tracking',rng);
   for(let sec=0;sec<45;sec+=.35){
    s.run.active=sec;
    const p=s.pos(target);
    assert.ok(s.insideTrainingRange(p,p.r),'Tracking crossed room boundary at '+yaw+'/'+sec);
   }
  }
 }
});

test('No random sampling is performed while the player faces behind the fixed arena',()=>{
 const s=makeArena(),first=seeded(31);s.yaw=0;
 const target=s.spawn('Flick',first);
 let count=0;const rng=()=>{count++;return .5};
 s.run={mode:'Flick',random:rng,repositions:0,offscreenSeconds:0,active:0,spawn:0};
 s.targets=[target];
 const begin=js.indexOf('function targetInView(target){');
 const end=js.indexOf('function clearRoundData(r){',begin);
 vm.runInContext(js.slice(begin,end),s);
 s.yaw=Math.PI;s.recoverOffscreenTargets(1000,.016);
 for(let t=1400;t<=3000;t+=50)s.recoverOffscreenTargets(t,.016);
 assert.equal(count,0,'do not consume RNG when the camera cannot see the permitted hemisphere');
 assert.equal(s.run.repositions,0);
});
