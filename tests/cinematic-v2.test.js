// Test the opt-in cinematic presentation; never alter sensitivity scoring.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/cinematic-v2.js','utf8');
const css=fs.readFileSync('assets/cinematic-v2.css','utf8');
const scene=fs.readFileSync('assets/cinematic-range.svg','utf8');
const sensArt=fs.readFileSync('assets/illustration-sensitivity.svg','utf8');
const trainArt=fs.readFileSync('assets/illustration-training.svg','utf8');
function setup(){
 const added=new Set();
 const arena={appendChild(element){element.isConnected=true},classList:{add(v){added.add(v)},remove(v){added.delete(v)}}};
 const doc={getElementById(id){return id==='arena'?arena:null},createElement(){return {style:{},className:'',isConnected:true,setAttribute(){},getBoundingClientRect(){return {width:360,height:190}}}},querySelectorAll(){return []}};
 const window={document:doc,requestAnimationFrame(){return 1},matchMedia(){return {matches:true}},devicePixelRatio:1,performance:{now(){return 200}}};
 vm.runInNewContext(js,{window});
 return {cin:window.CinematicV2,arena,added,doc};
}
test('Original cinematic graphics load locally and game logic remains untouched',()=>{
 assert.match(html,/assets\/cinematic-v2\.css\?v=01\.38/);
 assert.match(html,/assets\/cinematic-v2\.js\?v=01\.38/);
 assert.match(html,/CinematicV2\.decorate\(page,settings,history\)/);
 assert.match(html,/CinematicV2\.updateInGameWeapon\(run,settings\)/);
 assert.match(html,/CinematicV2\.weaponKick\(\)/);
 assert.match(css,/#site-header\{position:fixed/);
 assert.match(css,/cin-feature-grid/);
 assert.match(css,/cin-sens-panel/);
 for(const asset of [scene,sensArt,trainArt]){
  assert.match(asset,/^<svg xmlns="http:\/\/www.w3.org\/2000\/svg"/);
  assert.doesNotMatch(asset,/<script\b|<image\b|xlink:href|https?:\/\/(?!www\.w3\.org)/i);
 }
 assert.match(scene,/TRAINING RANGE/);
 assert.match(js,/function renderModel\(cv,kind,opts\)/);
 assert.match(js,/function geometry\(kind\)/);
 assert.match(js,/function rotation\(point,yaw,pitch\)/);
 assert.match(js,/function updateInGameWeapon\(run,settings\)/);
 assert.doesNotMatch(js,/fetch\(|XMLHttpRequest|localStorage|eval\(/);
 assert.match(html,/function scoreSensRound\(row\)\{/);
 assert.match(html,/const SWITCH_HOLD_SECONDS=\.10/);
});
test('Dashboard chart uses real history and never invents training scores',()=>{
 const {cin}=setup();
 assert.ok(cin);
 const blank=cin.historyGraph([]);
 assert.match(blank,/NO SESSION DATA YET/);
 const chart=cin.historyGraph([
  {mode:'Flick',shots:20,hits:10,seconds:30,id:1},
  {mode:'Micro',shots:10,hits:9,seconds:30,id:2}
 ]);
 assert.match(chart,/50\.0%/); // newest entry is first, when sorted reverse
 assert.doesNotMatch(chart,/82\.6/);
 assert.ok(chart.includes('<circle'));
});
test('Original Ghost and Phantom have perspective-projected polygon geometry and gloved hands',()=>{
 const {cin}=setup();
 const calls={fill:0,move:0};
 const ctx={clearRect(){},createRadialGradient(){return {addColorStop(){}}},fillRect(){},beginPath(){},moveTo(){calls.move++},lineTo(){},closePath(){},fill(){calls.fill++},stroke(){},fillText(){}};
 const cv={width:0,height:0,isConnected:true,getBoundingClientRect(){return {width:410,height:185}},getContext(){return ctx}};
 cin.renderModel(cv,'ghost',{yaw:-.25,pitch:.10,ingame:false});
 const ghostFaces=calls.fill;assert.ok(ghostFaces>65,'Ghost must render many polygonal faces');
 cin.renderModel(cv,'phantom',{yaw:-.4,pitch:.15,ingame:false});
 assert.ok(calls.fill>ghostFaces+90,'Phantom rifle should render distinct, detailed geometry');
 assert.ok(cv.width>0&&cv.height>0);
});
test('Unpolished 3D cosmetic overlays are disabled, leaving training unobstructed',()=>{
 const {cin,added}=setup();
 for(const source of ['aim','warmup','finder']){
  cin.updateInGameWeapon({mode:'Flick',source},{weaponView:1});
  assert.ok(!added.has('cin-procedural-on'));
 }
 const visualCss=fs.readFileSync('assets/visual-refine.css','utf8');
 assert.match(visualCss,/#arena #weapon-view,#arena #weapon-procedural\{display:none!important\}/);
});
test('Dashboard uses bundled cinematic WebP files instead of flat vector cards',()=>{
 const visualCss=fs.readFileSync('assets/visual-refine.css','utf8');
 for(const filename of ['hero-cinematic.webp','card-find-sens.webp','card-aim-training.webp','card-crosshair-studio.webp']){
  const raw=fs.readFileSync('assets/'+filename);
  assert.equal(raw.toString('ascii',0,4),'RIFF',filename+' must be a valid RIFF WebP file');
  assert.equal(raw.toString('ascii',8,12),'WEBP',filename+' must be a WebP image');
  assert.ok(raw.length>2000,filename+' should contain real raster artwork');
 }
 assert.match(visualCss,/url\("hero-cinematic\.webp"\)/);
 assert.match(js,/assets\/card-find-sens\.webp/);
 assert.match(js,/assets\/card-aim-training\.webp/);
 assert.match(js,/assets\/card-crosshair-studio\.webp/);
 assert.doesNotMatch(js,/id="cin-weapon-preview"/);
 assert.match(html,/assets\/visual-refine\.css\?v=01\.38/);
});
