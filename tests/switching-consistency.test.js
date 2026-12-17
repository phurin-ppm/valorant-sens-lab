// node --test tests/switching-consistency.test.js
const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const html=fs.readFileSync('index.html','utf8');
const js=(html.match(/<script>([\s\S]*?)<\/script>/)||[])[1];
assert.ok(js);
function part(a,b){const i=js.indexOf(a),j=js.indexOf(b,i);assert.ok(i>=0&&j>i,a+'..'+b);return js.slice(i,j)}
const geometry=part('function screenWorld(','function calinfo()')+
 part('function camera(p){',"document.addEventListener('keydown'");
const holding=part('const SWITCH_HOLD_SECONDS=','function hit(){');
const snapshot=part('function snapshotRound(r,complete=true){','function roomQuad(');
function makeRound(duel){
 const s={Math,performance:{now:()=>3000},rad:Math.PI/180,
  cv:{width:1920,height:1080},yaw:0,pitch:0,
  settings:{fov:103,sens:.32},targets:[],hitBursts:[],
  shotAudio(){},addHitEffect(){},
  run:{mode:'Switching',duel,values:duel?[.27,.32]:null,round:0,
   plan:duel?[{seed:1020,mode:'Switching',sens:.27}]:null,source:duel?undefined:'aim',
   locked:true,phase:'playing',holding:true,active:0,shots:0,hits:0,
   times:[],spawn:0,missStreak:0,longestMissStreak:0,
   switchKills:0,switchEngagements:0,switchHoldTime:0,
   trackN:0,trackSum:0,onTarget:0,frameStalls:0,stallMs:0,
   repositions:0,offscreenSeconds:0}}
 vm.createContext(s);vm.runInContext(geometry+holding+snapshot,s);
 s.resetTargets();
 s.face=t=>{s.yaw=Math.atan2(t.x,t.z);s.pitch=Math.atan2(t.y,Math.hypot(t.x,t.z))};
 return s;
}
for(const [label,duel] of [['Aim Training',false],['Find Your Sens and Sens Duel',true]]){
 test(label+' Switching holds HP for the same 0.10 seconds',()=>{
  const s=makeRound(duel);
  assert.equal(s.isHoldSwitching(),true);
  assert.equal(s.targets.length,3);
  assert.ok(s.targets.every(t=>t.hp===1),'three fresh full-health targets');
  const first=s.targets[0],others=s.targets.slice(1);
  s.face(first);
  s.updateHoldSwitching(.04);
  assert.ok(first.hp<.61&&first.hp>.59,'60% HP after 40ms');
  assert.equal(s.run.hits,0);
  assert.equal(s.run.shots,1,'one engagement counted, not one click/frame');
  s.updateHoldSwitching(.04);
  assert.equal(s.run.hits,0,'80ms must still require more hold');
  s.updateHoldSwitching(.02);
  assert.equal(s.run.hits,1);
  assert.equal(s.run.switchKills,1);
  assert.equal(s.run.switchEngagements,1);
  assert.equal(s.run.switchHoldTime.toFixed(2),'0.10');
  assert.equal(s.targets.length,3);
  assert.notEqual(s.targets[0],first);
  assert.equal(s.targets[0].hp,1);
  assert.equal(s.targets[1],others[0]);assert.equal(s.targets[2],others[1]);
  assert.equal(s.targets[1].hp,1);
  assert.equal(s.targets[2].hp,1);
  s.face(s.targets[1]);s.run.holding=false;
  const before=s.targets[1].hp;s.updateHoldSwitching(.6);
  assert.equal(s.targets[1].hp,before,'released mouse cannot damage another target');
  s.run.holding=true;s.yaw=Math.PI;s.updateHoldSwitching(.4);
  assert.equal(s.targets[1].hp,before,'holding mouse without aiming at target does nothing');
  const snapshot=s.snapshotRound(s.run);
  assert.equal(snapshot.switchHoldMode,true);
  assert.equal(snapshot.switchKills,1);
  assert.equal(snapshot.switchEngagements,1);
  assert.equal(snapshot.switchHoldTime,.1);
  assert.equal(snapshot.switchHoldSeconds,.1,'persist the exact HP timing for future history comparisons');
 });
}
test('Sensitivity comparison scores HP clears per second, not click rate',()=>{
 const s=makeRound(true);
 vm.runInContext(part('function scoreSensRound(row){','function analyseSens('),s);
 const row={mode:'Switching',sens:.32,complete:true,seconds:25,shots:20,hits:17,
  switchHoldMode:true,switchKills:5,switchEngagements:8,switchHoldTime:.5,
  frameStalls:0,stallMs:0,repositions:0,offscreenSeconds:0};
 assert.ok(Math.abs(s.scoreSensRound(row)-.2*Math.sqrt(5/8))<1e-9);
 assert.equal(s.scoreSensRound({...row,switchKills:2,switchHoldTime:.2}),null);
 assert.equal(s.scoreSensRound({...row,switchHoldTime:.29}),null);
 assert.ok(s.scoreSensRound({...row,switchHoldTime:.30})>0);
 assert.equal(s.scoreSensRound({...row,switchKills:10,switchEngagements:8}),null);
 assert.equal(s.scoreSensRound({...row,complete:false}),null);
});
test('Switching input only uses the hold mechanic while other drills retain click hits',()=>{
 assert.match(js,/function isHoldSwitching\(\)\{return !!run&&\(run\.mode==='Switching'\|\|run\.mode==='MovingSwitch'\)\}/);
 assert.match(js,/if\(isHoldSwitching\(\)\)\{if\(run\.locked&&run\.phase==='playing'\)run\.holding=true;return\}/);
 assert.match(js,/document\.addEventListener\('mouseup'/);
 assert.match(js,/run\.holding=false/);
 assert.match(js,/if\(run\.mode==='Switching'\|\|run\.mode==='MovingSwitch'\)t\.hp=1/);
 assert.ok(js.includes("run.mode==='Gridshot'?'SCORE '+run.score"),'Gridshot scoring is unchanged');
 assert.match(js,/run\.mode==='Flick'/);
 assert.match(js,/run\.mode==='Tracking'/);
});
