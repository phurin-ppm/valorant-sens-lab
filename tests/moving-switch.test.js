// node --test tests/moving-switch.test.js
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8');
const js=(html.match(/<script>([\s\S]*?)<\/script>/)||[])[1];
assert.ok(js,'app script must exist');
function slice(start,end){
 const i=js.indexOf(start),j=js.indexOf(end,i);
 assert.ok(i>=0&&j>i,start+'..'+end);
 return js.slice(i,j);
}
const stage=slice('function screenWorld(','function calinfo()')+
 slice('function camera(p){',"document.addEventListener('keydown'")+
 slice('const SWITCH_HOLD_SECONDS=','function hit(){')+
 slice('function snapshotRound(r,complete=true){','function roomQuad(');
function setup(){
 let now=2000;
 const sandbox={
  Math,rad:Math.PI/180,cv:{width:1920,height:1080},settings:{fov:103,sens:.32,color:'#ff4655'},
  yaw:0,pitch:0,targets:[],hitBursts:[],
  performance:{now:()=>now},shotAudio(){},addHitEffect(){},
  run:{mode:'MovingSwitch',source:'aim',duel:false,locked:true,phase:'playing',
    active:0,shots:0,hits:0,times:[],holding:true,missStreak:0,longestMissStreak:0,
    switchKills:0,switchEngagements:0,switchHoldTime:0,
    trackN:0,trackSum:0,onTarget:0,frameStalls:0,stallMs:0,
    repositions:0,offscreenSeconds:0,roundRestarts:0}
 };
 vm.createContext(sandbox);vm.runInContext(stage,sandbox);
 sandbox.advance=delta=>{now+=delta*1000;sandbox.run.active+=delta};
 sandbox.aimAt=p=>{sandbox.yaw=Math.atan2(p.x,p.z);sandbox.pitch=Math.atan2(p.y,Math.hypot(p.x,p.z))};
 sandbox.resetTargets();
 return sandbox;
}
test('Fifth Aim Training card launches Moving Switching, but Finder retains its four modes',()=>{
 assert.match(js,/mode:'MovingSwitch',name:'Moving Switching · X'/);
 assert.match(js,/5 AIM TRAINING MODES/);
 assert.match(js,/startAimTraining\('\$\{d\.mode\}'\)/);
 const fn=slice('function startAimTraining(mode){','function startGridshot()');
 const seen=[],stub={run:null,start(mode){stub.run={};seen.push(mode)}};
 vm.createContext(stub);vm.runInContext(fn,stub);
 stub.startAimTraining('MovingSwitch');
 assert.deepEqual(seen,['MovingSwitch']);
 assert.equal(stub.run.source,'aim');
 assert.equal(stub.run.duration,60);
 const finder=slice('function findSens(kind){','function duel(){');
 assert.match(finder,/const modes=\['Flick','Micro','Tracking','Switching'\]/);
 assert.doesNotMatch(finder,/MovingSwitch/);
});
test('Moving Switching creates exactly three full-HP targets in the original front range',()=>{
 const s=setup();
 assert.equal(s.targets.length,3);
 assert.ok(s.targets.every(t=>t.hp===1));
 assert.ok(s.targets.every(t=>s.inFrontStage(t,t.r)));
 assert.ok(s.targets.every(t=>t.viewYaw===0&&t.viewPitch===0));
 assert.equal(s.isHoldSwitching(),true);
 assert.equal(vm.runInContext('SWITCH_HOLD_SECONDS',s),.1);
});
test('All moving targets travel horizontally while retaining exact Y, Z, HP and reference identity',()=>{
 const s=setup();
 for(const [w,h] of [[1920,1080],[3440,1440],[1080,1920]])
 for(const fov of [60,103,120,130]){
  s.cv.width=w;s.cv.height=h;s.settings.fov=fov;
  s.resetTargets(); // round initialization must use current FOV and screen ratio
  const original=s.targets.slice();
  for(const t of original){
   let minX=Infinity,maxX=-Infinity;
   for(let sec=0;sec<=60;sec+=.13){
    s.run.active=sec;
    const moved=s.pos(t);
    assert.equal(moved.y,t.y,'Y must never change');
    assert.equal(moved.z,t.z,'Z must never change');
    assert.equal(moved.r,t.r,'sphere size remains fixed');
    assert.equal(moved.hp,t.hp,'movement must not damage or reset HP');
    assert.ok(s.inFrontStage(moved,moved.r),'moving sphere must remain in stage');
    minX=Math.min(minX,moved.x);maxX=Math.max(maxX,moved.x);
   }
   assert.ok(maxX-minX>1,'moving sphere must sweep perceptibly along X');
  }
  for(let i=0;i<3;i++)assert.equal(s.targets[i],original[i],'movement must not respawn a target');
 }
});
test('100ms HP damage uses the MOVING location, and only depleted target respawns',()=>{
 const s=setup(),old=s.targets.slice();
 s.run.active=3.15;
 const movingPosition=s.pos(old[0]);
 assert.notEqual(movingPosition.x,old[0].x,'target has moved from its anchor');
 s.aimAt(movingPosition);
 s.updateHoldSwitching(.04);
 assert.equal(s.run.hits,0);
 assert.ok(old[0].hp<.61&&old[0].hp>.59,'HP drains by 40% in 40ms');
 assert.equal(s.run.shots,1);
 assert.equal(s.run.switchEngagements,1);
 const prior=old[0].hp;
 s.yaw=Math.PI;s.updateHoldSwitching(.04);
 assert.equal(old[0].hp,prior,'no damage while reticle is off moving target');
 s.aimAt(s.pos(old[0]));
 s.updateHoldSwitching(.06);
 assert.equal(s.run.hits,1);
 assert.equal(s.run.switchKills,1);
 assert.equal(s.run.switchHoldTime.toFixed(2),'0.10');
 assert.equal(s.targets.length,3);
 assert.notEqual(s.targets[0],old[0]);
 assert.equal(s.targets[0].hp,1);
 assert.equal(s.targets[1],old[1],'untouched moving target identity persists');
 assert.equal(s.targets[2],old[2],'untouched moving target identity persists');
 const holdTime=s.run.switchHoldTime;
 s.run.holding=false;s.aimAt(s.pos(old[1]));s.updateHoldSwitching(.10);
 assert.equal(s.run.switchHoldTime,holdTime,'releasing button stops all damage');
});
test('Moving Switching results retain HP, X-only metadata, and appear in History as a separate skill',()=>{
 const s=setup();
 const t=s.targets[0];s.run.active=10;s.aimAt(s.pos(t));s.updateHoldSwitching(.1);
 const row=s.snapshotRound(s.run);
 assert.equal(row.mode,'MovingSwitch');
 assert.equal(row.movingAxis,'x');
 assert.equal(row.switchHoldMode,true);
 assert.equal(row.switchHoldSeconds,.1);
 assert.equal(row.switchKills,1);
 assert.equal(row.switchEngagements,1);
 const reports=slice('const safeNumber=','function gridshotWarmupPanel(){');
 const r={Math,Date,history:[{id:Date.now(),mode:'MovingSwitch',hits:1,shots:1,
  seconds:60,partial:false,rounds:[row]}],esc:x=>String(x),sensAnalysisCard:()=>''};
 vm.createContext(r);vm.runInContext(reports,r);
 const output=r.renderProgress();
 assert.ok(output.includes('Moving Switching · X'));
 assert.ok(output.includes('HP COMPLETION'));
 assert.ok(output.includes('1 HP clears'));
 assert.ok(!output.includes('ยังไม่มีข้อมูลแยกรายทักษะ'));
});
