// Run with: node --test tests/core.test.js
// Dependency-free regression checks for the single-file browser prototype.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8');
const script=(html.match(/<script>([\s\S]*?)<\/script>/)||[])[1];
test('HTML contains parsable application JS',()=>{assert.ok(script);new vm.Script(script)});
const begin=script.indexOf('function scoreSensRound(row){');
const finish=script.indexOf('function sensAnalysisCard(a){',begin);
assert.ok(begin>=0&&finish>begin,'standalone analysis function boundaries found');
const env={settings:{sens:.32}};
vm.runInNewContext(script.slice(begin,finish),env);
const round=(mode,sens,rep,boost)=>({
 mode,sens,rep,complete:true,seconds:25,shots:25,hits:boost?24:17,trackN:25,
 onTarget:boost?23:14,trackSum:boost?.001:.02,frameStalls:0,stallMs:0
});
function session(repeats=2,opt={}){
 const sens=[.28,.32,.34],modes=['Flick','Micro','Tracking','Switching'],plan=[],results=[];
 for(let rep=0;rep<repeats;rep++)for(const mode of modes)for(const value of sens){
  plan.push({mode,sens:value,rep,seed:12345+100*rep+modes.indexOf(mode)});
  results.push(round(mode,value,rep,!opt.equal&&value===.28));
 }
 return {duel:true,kind:repeats===1?'Quick':'Advanced',baseSens:.32,values:plan.map(p=>p.sens),plan,results};
}
test('advanced repeated trials may surface a provisional candidate',()=>{
 const result=env.analyseSens(session(),false);
 assert.equal(result.status,'candidate');assert.equal(result.suggested,.28);assert.equal(result.blocks,8);
});
test('Quick Test is screening only even with a clear high scorer',()=>{
 const result=env.analyseSens(session(1),false);
 assert.equal(result.status,'screening');assert.equal(result.suggested,null);
});
test('partial test never recommends sensitivity',()=>{
 const result=env.analyseSens(session(),true);
 assert.equal(result.status,'insufficient');
});
test('frame stalls invalidate a candidate group instead of biasing the outcome',()=>{
 const s=session();s.results[0].frameStalls=3;
 assert.equal(env.analyseSens(s,false).status,'insufficient');
});
test('missing or incomplete candidate round prevents a recommendation',()=>{
 const s=session();s.results.pop();
 assert.equal(env.analyseSens(s,false).status,'insufficient');
});
test('equal candidates keep existing sensitivity',()=>{
 const result=env.analyseSens(session(2,{equal:true}),false);
 assert.equal(result.status,'keep');assert.equal(result.suggested,null);
});
test('single-skill comparison stays exploratory',()=>{
 const plan=[{mode:'Flick',sens:.32,rep:0},{mode:'Flick',sens:.272,rep:0}];
 const r={duel:true,diagnostic:true,kind:'Sensitivity Check',baseSens:.32,values:plan.map(p=>p.sens),
 plan,results:[round('Flick',.32,0,false),round('Flick',.272,0,true)]};
 assert.equal(env.analyseSens(r,false).status,'screening');
});
test('bad shot and Tracking sample sizes are rejected',()=>{
 assert.equal(env.scoreSensRound({...round('Flick',.32,0,true),shots:4}),null);
 assert.equal(env.scoreSensRound({...round('Tracking',.32,0,true),trackN:9}),null);
});
test('report keeps calibration explicitly unverified',()=>{
 assert.match(html,/Estimated cm\/360 \(assuming raw movement\)/);
 assert.match(html,/Raw Input/);
});


test('Minimal training background draws zero world-grid lines and preserves target contrast',()=>{
 const start=script.indexOf('function drawArenaBackground(){');
 const end=script.indexOf('function frame(now){',start);
 assert.ok(start>=0&&end>start,'background renderer found');
 const trace=[],gradient={addColorStop(){}};
 const ctx={
  createLinearGradient(){return gradient},createRadialGradient(){return gradient},
  fillRect(){trace.push('fill')},beginPath(){},moveTo(){},lineTo(){},stroke(){trace.push('horizon')},
  save(){},restore(){}
 };
 const settings={trainingBackground:'minimal'};
 const sandbox={settings,cv:{width:1920,height:1080},ctx,devicePixelRatio:1,
  backdropCache:null,Math,line(){trace.push('grid')},
  backgroundMode(){return ['minimal','standard','immersive'].includes(settings.trainingBackground)?settings.trainingBackground:'minimal'}};
 vm.runInNewContext(script.slice(start,end),sandbox);
 sandbox.drawArenaBackground();
 assert.equal(trace.filter(x=>x==='grid').length,0);
 assert.equal(trace.filter(x=>x==='fill').length,2);
 trace.length=0;settings.trainingBackground='standard';sandbox.drawArenaBackground();
 assert.equal(trace.filter(x=>x==='grid').length,0);
 trace.length=0;settings.trainingBackground='immersive';sandbox.drawArenaBackground();
 assert.ok(trace.filter(x=>x==='grid').length>0);
 trace.length=0;settings.trainingBackground='invalid';sandbox.drawArenaBackground();
 assert.equal(trace.filter(x=>x==='grid').length,0);
});
test('Training background presets are visible and Minimal is the default',()=>{
 assert.match(script,/trainingBackground:'minimal'/);
 assert.match(script,/Training Background/);
 assert.match(script,/aria-pressed/);
 assert.match(script,/Minimal/);
 assert.match(script,/Standard/);
 assert.match(script,/Immersive/);
});
