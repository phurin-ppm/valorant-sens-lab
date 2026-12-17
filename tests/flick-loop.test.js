// node --test tests/flick-loop.test.js
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8');
const js=(html.match(/<script>([\s\S]*?)<\/script>/)||[])[1];
assert.ok(js,'application script found');
function extract(start,end){
 const a=js.indexOf(start),b=js.indexOf(end,a);
 assert.ok(a>=0&&b>a,'source boundaries '+start+' '+end);
 return js.slice(a,b);
}
const functions=[
 extract('function screenWorld(','function calinfo()'),
 extract('function camera(p){',"document.addEventListener('keydown'"),
 extract('function hit(){',"cv.addEventListener('mousedown'"),
 extract('function targetInView(target){','function roomQuad('),
 extract('function scoreSensRound(row){','function analyseSens('),
 extract('function drawArenaTargets(){','function frame(now){')
].join('\n');
function makeGame(){
 let t=1200;
 const s={
  Math,devicePixelRatio:1,rad:Math.PI/180,yaw:0,pitch:0,targets:[],hitBursts:[],
  settings:{fov:103,sens:.32,color:'#ff4655'},cv:{width:1920,height:1080},
  run:{mode:'Flick',duel:false,round:0,locked:true,phase:'playing',shots:0,hits:0,
   times:[],missStreak:0,longestMissStreak:0,active:10,frameStalls:0,stallMs:0,
   repositions:0,offscreenSeconds:0,trackN:0,trackSum:0,onTarget:0},
  performance:{now:()=>t},shotAudio(){},addHitEffect(){}
 };
 vm.createContext(s);
 vm.runInContext(functions,s);
 s.advance=ms=>{t+=ms};
 s.aimAt=p=>{
  s.yaw=Math.atan2(p.x,p.z);
  s.pitch=Math.atan2(p.y,Math.hypot(p.x,p.z));
 };
 s.resetTargets();
 return s;
}
test('Flick starts with one fixed target at the center of the room',()=>{
 const s=makeGame(),t=s.targets[0],p=s.project(t);
 assert.equal(s.run.flickStage,'center');
 assert.equal(s.targets.length,1);
 assert.equal(t.flickRole,'center');
 assert.equal(t.x,0);assert.equal(t.y,0);assert.equal(t.z,14);
 assert.ok(Math.abs(p.x-s.cv.width/2)<.0001);
 assert.ok(Math.abs(p.y-s.cv.height/2)<.0001);
});
test('Hitting center reveals a side target, hitting side returns center and completes a cycle',()=>{
 const s=makeGame();
 s.hit();
 assert.equal(s.run.hits,1);
 assert.equal(s.run.flickCenterHits,1);
 assert.equal(s.run.flickSideHits,0);
 assert.equal(s.run.flickStage,'side');
 assert.equal(s.targets.length,2);
 assert.equal(s.targets[0].flickRole,'center','center must remain visible throughout Flick');
 const side=s.targets[1];
 assert.equal(side.flickRole,'side');
 assert.ok(Math.abs(side.x)>0.1);
 assert.ok(s.insideTrainingRange(side,side.r));
 const beforeSide=s.run.shots;
 s.yaw=Math.PI;s.hit(); // intentionally miss
 assert.equal(s.run.flickStage,'side');
 assert.equal(s.run.flickCycles,0);
 assert.equal(s.run.flickSideShots,1);
 assert.equal(s.run.shots,beforeSide+1);
 s.yaw=0;s.pitch=0;s.hit(); // click visible but inactive center during side stage
 assert.equal(s.run.flickStage,'side');
 assert.equal(s.run.flickCenterHits,1,'inactive center cannot increase hit count');
 s.aimAt(side);s.advance(600);s.hit();
 assert.equal(s.run.flickStage,'center');
 assert.equal(s.run.flickSideHits,1);
 assert.equal(s.run.flickCycles,1);
 assert.equal(s.targets[0].flickRole,'center');
 assert.equal(s.targets[0].x,0);
 assert.equal(s.targets[0].y,0);
 assert.equal(s.run.times.length,1,'acquisition timing only counts the side flick');
 const misses=s.run.shots;
 s.hit(); // still aimed at the old peripheral position, so cannot hit center
 assert.equal(s.run.shots,misses+1);
 assert.equal(s.run.flickStage,'center');
 s.yaw=0;s.pitch=0;s.hit();
 assert.equal(s.run.flickStage,'side');
 assert.equal(s.run.flickCenterHits,2);
});
test('Fixed Flick positions remain inside the original front 180-degree range',()=>{
 const s=makeGame();
 for(const [w,h] of [[1920,1080],[3440,1440],[1080,1920]]){
  s.cv.width=w;s.cv.height=h;
  for(const fov of [60,103,120]){
   s.settings.fov=fov;
   for(const degrees of [-180,-90,-45,0,45,90,180]){
    s.yaw=degrees*Math.PI/180;
    for(let i=0;i<40;i++){
     const side=s.flickSideTarget(s.rng(1000+i));
     assert.ok(s.insideTrainingRange(side,side.r));
     assert.ok(side.z>0,'no target behind the room');
     assert.equal(side.flickRole,'side');
    }
   }
  }
 }
});
test('Flick targets never teleport to follow the camera when aiming away',()=>{
 const s=makeGame();
 s.hit();const target=s.targets[1],center=s.targets[0];
 s.yaw=Math.PI;
 s.recoverOffscreenTargets(1000,.016);
 s.recoverOffscreenTargets(1350,.016);
 assert.equal(s.targets[1],target,'Flick side target is stationary in world coordinates');
 assert.equal(s.targets[0],center,'center reference remains in world coordinates');
 assert.equal(s.run.repositions,0);
 assert.equal(s.run.shots,1,'no miss is created by the recovery check');
 assert.equal(s.run.hits,1);
});
test('Flick sensitivity score uses side-shot hit rate, not easy center hits',()=>{
 const s=makeGame();
 const r={mode:'Flick',seconds:25,shots:29,hits:20,flickCenterShots:19,
  flickCenterHits:17,flickSideShots:10,flickSideHits:3,complete:true};
 const a=s.scoreSensRound(r);
 assert.ok(a>0);
 const b=s.scoreSensRound({...r,hits:9,flickCenterHits:6});
 assert.equal(a,b,'center target accuracy cannot inflate side-flick ranking');
 assert.equal(s.scoreSensRound({...r,flickSideShots:4}),null,'not enough side shots');
});
test('Flick cycle metrics are captured in a complete round snapshot',()=>{
 const s=makeGame();
 s.hit();const side=s.targets[1];s.aimAt(side);s.hit();
 const row=s.snapshotRound(s.run);
 assert.equal(row.flickCycles,1);
 assert.equal(row.flickCenterHits,1);
 assert.equal(row.flickSideHits,1);
 assert.equal(row.flickCenterShots,1);
 assert.equal(row.flickSideShots,1);
});


test('The center remains on-screen and visibly marked during the side Flick phase',()=>{
 const s=makeGame(),drawn=[];
 s.ctx={
  save(){},restore(){},beginPath(){},arc(){},stroke(){},fill(){},
  createRadialGradient(){return{addColorStop(){}}},
  fillText(label,x,y){drawn.push({label,x,y})}
 };
 s.drawArenaTargets();
 assert.ok(drawn.some(x=>x.label==='CENTER · HIT'),'center starts clearly marked and active');
 drawn.length=0;
 s.hit();
 assert.equal(s.targets.length,2);
 assert.equal(s.targets[0].flickRole,'center');
 assert.equal(s.targets[1].flickRole,'side');
 s.drawArenaTargets();
 assert.ok(drawn.some(x=>x.label==='CENTER · NEXT'),'center stays visibly marked while side is active');
 const p=s.project(s.targets[0]);
 assert.ok(Math.abs(p.x-s.cv.width/2)<1&&Math.abs(p.y-s.cv.height/2)<1,'center remains located at screen center when aiming straight ahead');
});
test('A side hit removes only the peripheral target and leaves the same center reference',()=>{
 const s=makeGame();
 const original=s.targets[0];
 s.hit();
 assert.equal(s.targets[0],original);
 const side=s.targets[1];s.aimAt(side);s.hit();
 assert.equal(s.targets.length,1);
 assert.equal(s.targets[0],original,'center anchor identity never changes during cycles');
 assert.equal(s.run.flickStage,'center');
});


test('The first click immediately after countdown is ignored until center shot becomes armed',()=>{
 const s=makeGame();
 const center=s.targets[0];
 s.run.flickArmedAt=1700; // READY countdown ended at 1000; guard expires at 1700
 s.hit(); // input/capture click at 1200, must not hit center
 assert.equal(s.run.shots,0);
 assert.equal(s.run.hits,0);
 assert.equal(s.run.flickStage,'center');
 assert.equal(s.targets.length,1);
 assert.equal(s.targets[0],center);
 s.advance(600);
 s.hit(); // deliberate center click after grace period
 assert.equal(s.run.shots,1);
 assert.equal(s.run.hits,1);
 assert.equal(s.run.flickStage,'side');
 assert.equal(s.targets.length,2);
 assert.equal(s.targets[0],center);
 assert.equal(s.targets[1].flickRole,'side');
});
test('Countdown arms Flick click guard without changing any other training mode',()=>{
 assert.match(js,/if\(run\.mode==='Flick'\)run\.flickArmedAt=now\+700/);
 assert.match(js,/if\(isFlick&&performance\.now\(\)<\(run\.flickArmedAt\|\|0\)\)return/);
});
