// node --test tests/premium-ui.test.js
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8');
const css=fs.readFileSync('assets/premium-ui.css','utf8');
const hero=fs.readFileSync('assets/tactical-range.svg','utf8');
const ghost=fs.readFileSync('assets/ghost-first-person.svg','utf8');
const phantom=fs.readFileSync('assets/phantom-first-person.svg','utf8');
const js=html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(js);
function section(start,end){
 const i=js.indexOf(start),j=js.indexOf(end,i);
 assert.ok(i>=0&&j>i,start+' -> '+end);
 return js.slice(i,j);
}
test('Concept 01 ships cinematic original art, violet-blue palette and 4 Home entry cards',()=>{
 assert.match(html,/assets\/premium-ui\.css/);
 assert.match(css,/url\("tactical-range\.svg"\)/);
 assert.match(html,/class="site-brand"/);
 assert.match(html,/id="nav"/);
 assert.match(js,/function menuCard\(/);
 assert.match(js,/menuCard\('Find Your Sensitivity'/);
 assert.match(js,/menuCard\('Aim Training'/);
 assert.match(js,/menuCard\('Warm-up'/);
 assert.match(js,/menuCard\('Progress & History'/);
 assert.match(css,/\.home-actions\{display:grid;grid-template-columns:repeat\(4,/);
 assert.match(css,/\.finder-layout\{display:grid/);
 assert.match(css,/\.training-drills\{display:grid/);
 assert.match(css,/\.settings-grid\{display:grid/);
 assert.match(css,/@media\(max-width:670px\)/);
 assert.match(css, /--lab-purple:#9872ff/);
 assert.match(hero,/^<svg/);
 assert.match(hero,/viewBox="0 0 1440 760"/);
 assert.doesNotMatch(hero.replace(/xmlns="http:\/\/www.w3.org\/2000\/svg"/,''),/<image\b|<script\b|xlink:href|https?:\/\//i);
});
test('Ghost and Phantom are local original SVG illustrations with a gloved grip, not outside assets',()=>{
 for(const [source,label] of [[ghost,'sidearm'],[phantom,'assault rifle']]){
  assert.match(source,/^<svg/);
  assert.match(source,/viewBox="0 0/);
  assert.match(source,/gloved|glove/i);
  assert.match(source,new RegExp(label));
  assert.doesNotMatch(source.replace(/xmlns="http:\/\/www.w3.org\/2000\/svg"/,''),/<image\b|<script\b|xlink:href|https?:\/\//i);
  assert.ok(source.length>4500);
 }
 assert.match(html,/<img id="weapon-view" alt="" aria-hidden="true">/);
 assert.match(css,/#weapon-view\{[^}]*pointer-events:none/);
 assert.match(css,/#weapon-view\.weapon-ghost/);
 assert.match(css,/#weapon-view\.weapon-phantom/);
});
test('Weapon visuals map all Aim Training modes to Ghost or Phantom without affecting Sens Finder',()=>{
 const code=section('const topMenu=','function render(){');
 const element={style:{display:'none'},className:'',src:'',
  getAttribute(k){return k==='src'?this.src:null},
  setAttribute(k,v){if(k==='src')this.src=v}};
 const s={Math,settings:{weaponView:1},document:{querySelectorAll(){return []}},page:'Dashboard',
  run:null, uniqueArt:()=>'<svg></svg>',
  $:id=>id==='weapon-view'?element:{innerHTML:'',textContent:''}};
 vm.createContext(s);vm.runInContext(code,s);
 for(const mode of ['Flick','Micro','Tracking']){
  s.run={mode,source:'aim'};
  s.updateWeaponView();
  assert.equal(element.style.display,'block');
  assert.equal(element.className,'weapon-ghost');
  assert.equal(element.src,'assets/ghost-first-person.svg?v=01.36');
 }
 for(const mode of ['Switching','MovingSwitch']){
  s.run={mode,source:'aim'};
  s.updateWeaponView();
  assert.equal(element.className,'weapon-phantom');
  assert.equal(element.src,'assets/phantom-first-person.svg?v=01.36');
 }
 s.run={mode:'Gridshot',source:'warmup'};s.updateWeaponView();
 assert.equal(element.className,'weapon-ghost');
 s.run={mode:'Switching',source:undefined};s.updateWeaponView();
 assert.equal(element.style.display,'none','testing Sens must not acquire a weapon overlay');
 s.run=null;s.updateWeaponView();
 assert.equal(element.style.display,'none');
});
test('UI navigation and Finder choices remain real buttons wired to original workflows',()=>{
 const src=section('const topMenu=','function render(){');
 const nav={innerHTML:''},more={innerHTML:''},label={textContent:''};
 const s={Math,page:'Dashboard',run:null,
  uniqueArt:()=>'<svg></svg>', document:{querySelectorAll(){return []}},
  $:id=>id==='nav'?nav:id==='nav-more-content'?more:id==='finderCurrentMode'?label:{textContent:''},
  findSens(mode){s.lastMode=mode}};
 vm.createContext(s);vm.runInContext(src,s);
 s.renderNav();
 for(const item of ['Dashboard','Aim Training','Find Your Sensitivity','Warm-up','Progress & History','Settings'])
  assert.ok(nav.innerHTML.includes("go('"+item+"')"),item);
 assert.match(more.innerHTML,/Crosshair Studio/);
 s.selectFinderMode('Advanced');s.startFinderChoice();
 assert.equal(s.lastMode,'Advanced');assert.match(label.textContent,/ADVANCED/);
 s.selectFinderMode('Quick');s.startFinderChoice();
 assert.equal(s.lastMode,'Quick');
 assert.match(js,/onclick="duel\(\)"/);
 assert.match(js,/onclick="compareSens\(\)"/);
 assert.match(js,/5 AIM TRAINING MODES/);
 assert.match(js,/function startAimTraining\(mode\)/);
 assert.match(js,/const modes=\['Flick','Micro','Tracking','Switching'\]/);
});
test('Gameplay input, sensitivity scorer, and Aim Coach remain unchanged by presentation assets',()=>{
 for(const term of ['const SWITCH_HOLD_SECONDS=.10','function scoreSensRound(row){',
 'function coachSample(dt){','function frame(now){','function trackingPath(t,seconds){',
 'function movingSwitchPosition(t,seconds){','function startGridshot(){']){
  assert.ok(js.includes(term),term);
 }
 assert.match(js,/run\.source='aim';run\.duration=60;run\.limit=90;if\(typeof updateWeaponView/);
 assert.match(js,/run\.source='warmup';run\.duration=60;run\.limit=90;if\(typeof updateWeaponView/);
});


test('Fullscreen Aim Training never leaves a browser scrollbar over the playfield',()=>{
 assert.match(css,/body\.arena-running\{overflow:hidden!important\}/);
 assert.match(js,/document\.body\.classList\.add\('arena-running'\)/);
 assert.match(js,/document\.body\?\.classList\?\.remove\('arena-running'\)/);
 assert.match(css,/#arena #hud\{[^}]*backdrop-filter:blur\(/);
 assert.match(css,/#arena #overlay>div\{/);
 assert.match(js,/function drawRangeDetails\(mode\)/);
 assert.match(js,/if\(mode==='competitive'\)return/);
 assert.match(js,/Open skylight between dark structural edges/);
});
test('Compact Aimlabs-style FPS model leaves room for targets',()=>{
 assert.match(css,/#arena #weapon-view\{[^}]*pointer-events:none!important/);
 assert.match(css,/#arena #weapon-view\.weapon-ghost\{\s*width:min\(30vw,56vh,475px\)/);
 assert.match(css,/#arena #weapon-view\.weapon-phantom\{\s*width:min\(37vw,70vh,650px\)/);
 assert.match(css,/right:-\.6vw;bottom:-8vh;transform:rotate\(1\.5deg\)/);
 assert.match(css,/right:-2vw;bottom:-8vh;transform:rotate\(1\.5deg\)/);
 assert.match(css,/@media\(max-width:700px\)/);
 assert.match(css,/@media\(max-height:600px\)/);
 assert.match(css,/@media\(prefers-reduced-motion:reduce\)/);
 for(const [source,kind] of [[ghost,'Ghost'],[phantom,'Phantom']]){
  assert.match(source,/Perspective/);
  assert.match(source,/rotate\(/);
  assert.match(source,/gloved|glove/i);
  assert.match(source,/cuff|lower arm|right-arm|forearm/i);
  assert.match(source,/viewBox="0 0 \d+ \d+"/);
  assert.ok(source.length>4500);
  assert.doesNotMatch(source,/<image\b|<script\b|xlink:href/i);
  assert.equal((source.match(/<g(?:\s|>)/g)||[]).length,
    (source.match(/<\/g>/g)||[]).length,kind+' SVG groups must be balanced');
 }
 const width=1650,height=812;
 const ghostWidth=Math.min(width*.30,height*.56,475);
 const phantomWidth=Math.min(width*.37,height*.70,650);
 assert.ok(ghostWidth/width<.3,'pistol must not dominate scene');
 assert.ok(phantomWidth/width<.38,'rifle must not dominate scene');
 assert.ok(ghostWidth<width*.53*.65,'pistol much narrower than previous art');
 assert.ok(phantomWidth<width*.59*.65,'rifle much narrower than previous art');
});
test('Weapon overlay can be turned off without disabling scoring or other Aim modes',()=>{
 const weaponScript=section('function updateWeaponView(){','function render(){');
 const element={style:{display:'none'},className:'',src:'',getAttribute(k){return k==='src'?this.src:null},
  setAttribute(k,v){if(k==='src')this.src=v}};
 const s={run:{mode:'Flick',source:'aim'},settings:{weaponView:1},
  $:()=>element,save(k,v){s.saved={k,v}},render(){s.renders=(s.renders||0)+1}};
 vm.createContext(s);vm.runInContext(weaponScript,s);
 s.updateWeaponView();
 assert.equal(element.style.display,'block');
 s.setWeaponVisible(false);
 assert.equal(element.style.display,'none');
 assert.equal(s.saved.k,'vsl-settings');assert.equal(s.saved.v.weaponView,0);
 s.setWeaponVisible(true);
 assert.equal(element.style.display,'block');
 s.run.mode='Switching';s.updateWeaponView();
 assert.equal(element.className,'weapon-phantom');
 s.run={mode:'Micro',source:'aim'};s.updateWeaponView();
 assert.equal(element.className,'weapon-ghost');
 s.run={mode:'Switching'};s.updateWeaponView();
 assert.equal(element.style.display,'none','Finder must remain free of decorative gun');
 assert.match(js,/แสดงปืนมุมมอง FPS ใน Aim Training/);
 assert.match(js,/function weaponKick\(\)/);
});
test('Build 01.38 refines the cinematic layer without breaking original game art',()=>{
 assert.match(html,/brand-build">01\.38</);
 assert.match(html,/assets\/premium-ui\.css\?v=01\.36/);
 assert.match(js,/assets\/ghost-first-person\.svg\?v=01\.36/);
 assert.match(js,/assets\/phantom-first-person\.svg\?v=01\.36/);
 assert.match(js,/const SWITCH_HOLD_SECONDS=\.10/);
});
