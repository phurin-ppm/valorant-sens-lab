// Run: node --test tests/gridshot.test.js
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8');
const script=(html.match(/<script>([\s\S]*?)<\/script>/)||[])[1];
assert.ok(script,'inline application JS exists');
function part(from,to){
 const a=script.indexOf(from),b=script.indexOf(to,a);
 assert.ok(a>=0&&b>a,'missing application source '+from+'..'+to);
 return script.slice(a,b);
}
const arenaCode=part('function screenWorld(','function calinfo()')+
 part('function camera(p){',"document.addEventListener('keydown'")+
 part('function hit(){',"cv.addEventListener('mousedown'")+
 part('function snapshotRound(r,complete=true){','function roomQuad(');
function makeGame(){
 let now=1000;
 const s={Math,Date,rad:Math.PI/180,settings:{fov:103,sens:.32,color:'#ff4655'},
  cv:{width:1920,height:1080},yaw:0,pitch:0,targets:[],hitBursts:[],
  run:{mode:'Gridshot',duel:false,round:0,locked:true,phase:'playing',
   active:0,shots:0,hits:0,times:[],missStreak:0,longestMissStreak:0,
   score:0,combo:0,bestCombo:0,trackSum:0,trackN:0,onTarget:0,
   frameStalls:0,stallMs:0,repositions:0,offscreenSeconds:0,roundRestarts:0},
  performance:{now:()=>now},shotAudio(){},addHitEffect(){}
 };
 vm.createContext(s);vm.runInContext(arenaCode,s);
 s.advance=delta=>{now+=delta};
 s.aimAt=t=>{
  s.yaw=Math.atan2(t.x,t.z);
  s.pitch=Math.atan2(t.y,Math.hypot(t.x,t.z));
 };
 s.resetTargets();
 return s;
}
test('Gridshot starts with exactly three targets in the fixed forward training bay',()=>{
 const s=makeGame();
 assert.equal(s.targets.length,3);
 for(const target of s.targets){
  assert.equal(s.inFrontStage(target,target.r),true);
  assert.equal(target.viewYaw,0);
  assert.equal(target.viewPitch,0);
 }
});
test('Gridshot only replaces the hit target, awards 100 points, tracks consecutive hits',()=>{
 const s=makeGame(),original=s.targets.slice();
 s.aimAt(original[0]);s.hit();
 assert.equal(s.run.hits,1);assert.equal(s.run.shots,1);
 assert.equal(s.run.score,100);assert.equal(s.run.combo,1);
 assert.equal(s.run.bestCombo,1);assert.equal(s.targets.length,3);
 assert.notEqual(s.targets[0],original[0]);
 assert.equal(s.targets[1],original[1]);assert.equal(s.targets[2],original[2]);
 s.aimAt(original[1]);s.hit();
 assert.equal(s.run.hits,2);
 assert.equal(s.run.score,200);assert.equal(s.run.combo,2);
 assert.equal(s.run.bestCombo,2);
 s.yaw=Math.PI;s.pitch=0;s.hit();
 assert.equal(s.run.shots,3);assert.equal(s.run.hits,2);
 assert.equal(s.run.score,175);assert.equal(s.run.combo,0);
 assert.equal(s.run.bestCombo,2);
 for(let i=0;i<12;i++)s.hit();
 assert.equal(s.run.score,0,'negative scores are disallowed');
 assert.equal(s.run.hits,2);
});
test('Gridshot summary records points and best combo for History and Progress',()=>{
 const s=makeGame();s.aimAt(s.targets[0]);s.hit();
 s.run.active=60;
 const row=s.snapshotRound(s.run);
 assert.equal(row.mode,'Gridshot');assert.equal(row.score,100);
 assert.equal(row.bestCombo,1);
 const finish=part('function finish(partial){','const originalRender=render;');
 s.history=[];s.raf=0;s.cancelAnimationFrame=()=>{};
 s.$=id=>id==='arena'?{style:{display:'block'}}:{};
 s.document={pointerLockElement:null,exitPointerLock(){}};
 s.page='Aim Training';s.go=next=>{s.page=next};
 let saved=null;s.save=(key,data)=>{saved={key,data}};
 vm.runInContext(finish,s);
 vm.runInContext('finish(false)',s);
 assert.equal(s.history.length,1);
 assert.equal(s.history[0].score,100);
 assert.equal(s.history[0].bestCombo,1);
 assert.equal(s.history[0].mode,'Gridshot');
 assert.equal(s.history[0].partial,false);
 assert.equal(s.page,'Progress & History');
 assert.equal(saved.key,'vsl-history');
});
test('Warm-up score and PB appear in Progress; partial score never sets best',()=>{
 const report=part('const safeNumber=','function render(){');
 const s={Math,Date,history:[
  {id:Date.now(),mode:'Gridshot',score:825,bestCombo:7,hits:10,shots:17,seconds:60,partial:false,rounds:[]},
  {id:Date.now()-100000,mode:'Gridshot',score:1000,bestCombo:9,hits:12,shots:17,seconds:60,partial:false,rounds:[]},
  {id:Date.now()-200000,mode:'Gridshot',score:2200,bestCombo:10,hits:30,shots:40,seconds:25,partial:true,rounds:[]}
 ],sensAnalysisCard:()=>'',esc:x=>String(x)};
 vm.createContext(s);vm.runInContext(report,s);
 const view=s.renderProgress();
 assert.ok(view.includes('SCORE'));assert.ok(view.includes('825'));
 assert.ok(view.includes('PERSONAL BEST 1,000'));
 assert.ok(view.includes('BEST COMBO'));
 assert.ok(view.includes('Gridshot Warm-up'));
 assert.ok(view.includes('1,000 PTS'));
 assert.ok(!view.includes('PERSONAL BEST 2,200'));
});
test('Tracking movement traverses both axes, stays inside arena and never chases camera',()=>{
 const s=makeGame(),rng=s.rng(7755);
 s.run.mode='Tracking';s.run.active=0;s.yaw=0;s.pitch=0;
 const target=s.spawn('Tracking',rng);
 let minX=Infinity,maxX=-Infinity,minY=Infinity,maxY=-Infinity;
 for(let time=0;time<=60;time+=.15){
  s.run.active=time;
  const position=s.pos(target);
  assert.equal(s.inFrontStage(position,position.r),true);
  minX=Math.min(minX,position.x);maxX=Math.max(maxX,position.x);
  minY=Math.min(minY,position.y);maxY=Math.max(maxY,position.y);
 }
 assert.ok(maxX-minX>3,'Tracking has meaningful left-right motion');
 assert.ok(maxY-minY>1.7,'Tracking has meaningful up-down motion');
 s.run.active=9.2;s.yaw=0;const p1=s.pos(target);
 s.yaw=1.1;const p2=s.pos(target);
 assert.equal(p1.x,p2.x);assert.equal(p1.y,p2.y);
 assert.equal(p1.z,p2.z);
});
test('Gridshot 60-second warm-up remains separate from Sens Finder comparisons',()=>{
 assert.match(script,/function startGridshot\(\)\{start\('Gridshot'\);run\.source='warmup';run\.duration=60/);
 assert.match(script,/run\.mode==='Gridshot'\?'SCORE '/);
 assert.match(script,/Gridshot · 3 Targets/);
 assert.match(script,/const modes=\['Flick','Micro','Tracking','Switching'\]/);
 assert.match(script,/Gridshot Warm-up/);
});

test('Warm-up has a dedicated navigation entry and keeps Aim Training card',()=>{
 assert.match(script,/'Aim Training','Warm-up','Valorant Training'/);
 assert.match(script,/else if\(page==='Warm-up'\)/);
 assert.match(script,/function gridshotWarmupPanel\(\)/);
 assert.match(script,/h\+=gridshotWarmupPanel\(\)/);
 assert.match(script,/onclick="startGridshot\(\)"/);
 assert.match(script,/go\('Aim Training'\)/);
});


test('Gridshot uses all 25 fixed 5x5 slots, with legible ~61px diameter on 1920px canvas without overlapping on ultrawide',()=>{
 const s=makeGame();s.yaw=0;s.pitch=0;
 for(const [w,h] of [[1920,1080],[3440,1440],[1080,1920],[1280,800]])
 for(const fov of [60,103,120,130]){
  s.cv.width=w;s.cv.height=h;s.settings.fov=fov;
  const slots=[];
  for(let i=0;i<25;i++){
   const t=s.gridshotTarget(()=> (i+.01)/25);
   assert.ok(t,'each 5x5 cell must fit in training range');
   assert.ok(s.inFrontStage(t,t.r),'grid target entirely outside the front bay');
   assert.equal(t.gridCell,i,'all 25 grid cells should be reachable');
   assert.equal(t.z,14,'all targets share same distance and apparent size');
   const projected=s.project(t);
   assert.ok(projected);
   assert.ok(Math.abs(projected.r*2-Math.min(w*.032,h*.06))<.0001,
    'target diameter should scale with viewport while fitting ultrawide layouts');
   slots.push(t);
  }
  const a=s.project(slots[0]),b=s.project(slots[1]),below=s.project(slots[5]);
  const diameter=2*a.r;
  assert.ok(b.x-a.x>diameter+3,'adjacent columns must not overlap');
  assert.ok(below.y-a.y>diameter+3,'adjacent rows must not overlap');
 }
});
test('At VALORANT-style 103 FOV, new Gridshot targets are about twice as wide as old 0.28-radius spheres',()=>{
 const s=makeGame();s.cv.width=1920;s.cv.height=1080;s.settings.fov=103;
 const next=s.spawn('Gridshot',()=>.5);
 const oldWorld={x:0,y:0,z:14,d:14,r:.28};
 const newDiameter=2*s.project(next).r;
 const oldDiameter=2*s.project(oldWorld).r;
 assert.ok(newDiameter>oldDiameter*1.9);
 assert.ok(newDiameter<oldDiameter*2.2);
 assert.ok(newDiameter>=60&&newDiameter<=64);
});
test('Repeated Gridshot respawns keep three unique stationary grid cells',()=>{
 const s=makeGame();s.cv.width=1920;s.cv.height=1080;
 for(let attempt=0;attempt<80;attempt++){
  const chosen=attempt%3,old=s.targets.slice();
  s.aimAt(old[chosen]);
  s.hit();
  assert.equal(s.run.hits,attempt+1);
  assert.equal(s.targets.length,3);
  assert.equal(new Set(s.targets.map(t=>t.gridCell)).size,3);
  assert.equal(s.targets[(chosen+1)%3],old[(chosen+1)%3]);
  assert.equal(s.targets[(chosen+2)%3],old[(chosen+2)%3]);
 }
});
