const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8');
const uxjs=fs.readFileSync('assets/ux-quality.js','utf8');
const uxcss=fs.readFileSync('assets/ux-quality.css','utf8');
const spec=fs.readFileSync('spec.md','utf8');
function ui(){
 const doc={querySelector(){return null},querySelectorAll(){return []},getElementById(){return null},createElement(){return {setAttribute(){},appendChild(){},classList:{add(){}},style:{},innerHTML:''}}};
 const context={window:{document:doc}};vm.runInNewContext(uxjs,context);return context.window.UxQuality;
}
test('New visual enhancement scripts are loaded and do not intercept the engine',()=>{
 assert.match(html,/assets\/ux-quality\.css\?v=01\.40/);
 assert.match(html,/assets\/ux-quality\.js\?v=01\.40/);
 assert.match(html,/UxQuality\.decorate\(page\)/);
 assert.match(html,/function scoreSensRound\(row\)\{/);
 assert.match(html,/const SWITCH_HOLD_SECONDS=\.10/);
 assert.match(html,/function frame\(now\)\{/);
 assert.doesNotMatch(uxjs,/localStorage|requestPointerLock|pointerlockchange|fetch\(|XMLHttpRequest|eval\(/);
});
test('All five training cards have distinct graphics, without altering drill modes',()=>{
 const ux=ui();assert.ok(ux);
 const art=Array.from({length:5},(_,i)=>ux.drillSvg(i));
 assert.equal(new Set(art).size,5);
 for(const [i,svg] of art.entries()){
  assert.match(svg,/<svg/);
  assert.match(svg,/<defs>/);
  assert.match(svg,/<circle/);
  assert.match(svg,/viewBox="0 0 900 350"/);
  assert.ok(svg.length>1600,'scene '+i+' must have compositional detail');
 }
 for(const mode of ['Flick','Micro','Tracking','Switching','MovingSwitch']){
  assert.ok(html.includes("mode:'"+mode+"'"),mode);
 }
 assert.match(uxcss,/\.training-drills \.ux-drill-art/);
});
test('Finder is a substantive guide, not fake performance results',()=>{
 assert.match(uxjs,/THE METHOD/);
 assert.match(uxjs,/Flick/);
 assert.match(uxjs,/Tracking/);
 assert.match(uxjs,/Review evidence/);
 assert.match(uxjs,/ความไม่แน่นอน/);
 assert.match(uxcss,/\.ux-finder-journey/);
 assert.match(uxcss,/\.ux-finder-stages/);
 assert.doesNotMatch(uxjs,/82\.6|35\.8%|6h 42m/);
});
test('Specs record honest actual implementation and design decisions',()=>{
 assert.match(spec,/CURRENT PROJECT HANDOFF/);
 assert.match(spec,/single-page HTML\/JavaScript/);
 assert.match(spec,/No decorative guns/);
 assert.match(spec,/Dashboard/);
 assert.match(spec,/2026-12-17/);
 assert.match(spec,/GitHub Pages/);
});
