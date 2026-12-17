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
  assert.equal(element.src,'assets/ghost-first-person.svg?v=01.35');
 }
 for(const mode of ['Switching','MovingSwitch']){
  s.run={mode,source:'aim'};
  s.updateWeaponView();
  assert.equal(element.className,'weapon-phantom');
  assert.equal(element.src,'assets/phantom-first-person.svg?v=01.35');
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
