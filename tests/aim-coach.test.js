// node --test tests/aim-coach.test.js
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8');
const js=(html.match(/<script>([\s\S]*?)<\/script>/)||[])[1];
assert.ok(js);
function section(a,b){
 const i=js.indexOf(a),j=js.indexOf(b,i);
 assert.ok(i>=0&&j>i,a+' -> '+b);
 return js.slice(i,j);
}
const engine=section('const COACH_SAMPLE_SECONDS=','function start(mode,values=null){');
const arena=section('function screenWorld(','function calinfo()')+
 section('function camera(p){',"document.addEventListener('keydown'");
function setup(mode='Flick'){
 const s={
  Math,rad:Math.PI/180,settings:{fov:103,sens:.32,color:'#ff4655'},
  cv:{width:1920,height:1080},yaw:0,pitch:0,
  run:{mode,locked:true,phase:'playing',active:0,
   flickStage:'side',coach:null},targets:[]
 };
 vm.createContext(s);
 vm.runInContext(arena+engine,s);
 s.run.coach=s.coachFresh();
 return s;
}
test('Aim Coach records real angular mouse-to-target path with bounded, local samples',()=>{
 const s=setup(),target={x:2.2,y:0,z:14,r:.28,flickRole:'side'};
 s.targets=[target];
 for(let n=0;n<300;n++){
  s.yaw=(n===0?0:7+4*Math.sin(n*.1))*Math.PI/180;
  s.run.active+=.05;s.coachSample(.05);
 }
 const c=s.run.coach;
 assert.ok(c.samples>=250);
 assert.ok(c.seen>10);
 assert.ok(c.segment.length<=90,'no unbounded history');
 assert.ok(c.overshoots>=1,'overshoot is detected from signed error crossing');
 s.coachEvent('hit');
 const result=s.coachRound(s.run);
 assert.ok(result);
 assert.ok(result.rmsDeg>0);
 assert.ok(result.clip);
 assert.ok(result.clip.points.length<=90);
 assert.ok(result.clip.points.every(p=>p.length===4&&p.every(Number.isFinite)));
 assert.ok(result.clip.points[0][0]===0,'replay timestamps are relative to clip start');
 const copy=JSON.parse(JSON.stringify(result));
 assert.equal(JSON.stringify(copy),JSON.stringify(result),'coach report can be serialized to localStorage');
});
test('Aim Coach round snapshot can finalize after gameplay run global is cleared',()=>{
 const s=setup('Tracking');
 s.targets=[{x:0,y:0,z:14,r:.28,nx:0,ny:0,d:14,phase:0,viewYaw:0,viewPitch:0}];
 for(let i=0;i<125;i++){s.run.active+=.05;s.coachSample(.05)}
 const live=s.run;s.run=null;
 const result=s.coachRound(live);
 assert.ok(result&&result.clip);
 assert.equal(result.clip.mode,'Tracking');
 assert.ok(result.onTargetPct>=0&&result.onTargetPct<=100);
});
test('On-device coaching advice is a pattern heuristic, never ungrounded sensitivity recommendation',()=>{
 const s=setup();
 const data={mode:'Flick',coach:{samples:150,seconds:8,overshoots:5,
  corrections:6,onTargetPct:28,rmsDeg:3,jitterDegPerSec:15}};
 const a=s.coachDiagnosis(data);
 assert.equal(a.key,'overshoot');
 assert.match(a.advice,/Flick/);
 assert.doesNotMatch(a.advice,/Sens.*0\./);
 const b=s.coachDiagnosis({...data,mode:'Tracking',coach:{...data.coach,overshoots:0}});
 assert.equal(b.key,'tracking');
 assert.equal(s.coachDiagnosis({...data,coach:{...data.coach,samples:3,seconds:.3}}).key,'limited');
});
test('Replay visuals are original schematic angular-error animation, with optional WebM export',()=>{
 assert.match(js,/function renderCoachPanel\(session\)/);
 assert.match(js,/function openAimCoachReplay\(sessionId,roundIndex\)/);
 assert.match(js,/function coachReplayFrame\(clip,canvas,ms,issue\)/);
 assert.match(js,/function saveAimCoachWebM\(\)/);
 assert.match(js,/canvas\.captureStream\(30\)/);
 assert.match(js,/new MediaRecorder\(stream/);
 assert.match(js,/video\/webm/);
 assert.match(js,/ไม่ใช่ภาพอัดเกม/);
 assert.match(js,/renderCoachPanel\(s\)/);
 assert.match(js,/const bestClips=new Set\(/);
 assert.match(js,/coach:r\.coach\?coachRound\(r\):null/);
});
test('All existing Finder modes preserve scoring and controls alongside passive recording',()=>{
 assert.match(js,/const modes=\['Flick','Micro','Tracking','Switching'\]/);
 assert.match(js,/if\(row\.mode==='Switching'&&row\.switchHoldMode\)/);
 assert.match(js,/const SWITCH_HOLD_SECONDS=\.10/);
 assert.match(js,/function coachSample\(dt\)/);
 assert.match(js,/run\.active\+=dt;updateHoldSwitching\(dt\);coachSample\(dt\)/);
 assert.match(js,/if\(run\.coach\)coachEvent\('hit'\)/);
});
