const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8');
const icons=fs.readFileSync('assets/lab-icons.js','utf8');
const css=fs.readFileSync('assets/fidelity-0141.css','utf8');
const existingCss=fs.readFileSync('assets/visual-refine.css','utf8');
const spec=fs.readFileSync('spec.md','utf8');

test('Build 01.43 preserves original visual layers and loads Dashboard polish last',()=>{
 assert.match(html,/assets\/fidelity-0141\.css\?v=01\.41/);
 assert.match(html,/assets\/lab-icons\.js\?v=01\.45/);
 assert.match(html,/LabIcons\.apply\(page\)/);
 assert.match(html,/brand-build">01\.54<\/span>/);
 assert.ok(html.indexOf('ux-quality.css?v=01.40')<html.indexOf('fidelity-0141.css?v=01.41'));
 assert.ok(html.indexOf('ux-quality.js?v=01.40')<html.indexOf('lab-icons.js?v=01.45'));
});

test('Navigation uses a consistent screen-reader-neutral vector SVG icon set',()=>{
 const dom={getElementById(){return null},querySelector(){return null}};
 const ctx={window:{document:dom}};
 vm.runInNewContext(icons,ctx);
 const api=ctx.window.LabIcons;
 for(const n of ['dashboard','sens','aim','warmup','crosshair','history','settings','edit']){
  const vector=api.svg(n);
  assert.match(vector,/^<svg class="lab-icon"/);
  assert.match(vector,/viewBox="0 0 24 24"/);
  assert.match(vector,/aria-hidden="true"/);
  assert.match(vector,/<path|<circle/);
 }
 assert.doesNotMatch(icons,/localStorage|fetch\(|requestPointerLock|eval\(/);
});

test('Finder viewport layout avoids forced desktop scroll and balances panels',()=>{
 assert.match(css,/@media\(min-width:1050px\) and \(min-height:620px\)/);
 assert.match(css, /body:not\(\.arena-running\):has\(#page>\.finder-layout\)>main\{padding-bottom:0!important\}/);
 assert.match(css, /#page:has\(>\.finder-layout\)\{height:100dvh!important/);
 assert.match(css,/grid-template-rows:auto auto auto auto auto;align-content:center/);
 assert.match(css,/grid-template-columns:minmax\(0,1fr\) minmax\(0,1fr\)/);
 assert.match(css,/@media\(max-width:630px\)/);
});

test('Cinematic cards and a two-line desktop hero retain reference composition',()=>{
 assert.match(css,/#page \.cin-hero h1 span\{white-space:nowrap\}/);
 assert.match(css,/#page \.cin-hero h1\{font-size:clamp\(36px,2\.98vw,57px\)/);
 assert.match(css,/\.cin-feature-art img/);
 assert.match(existingCss,/#arena #weapon-view,#arena #weapon-procedural\{display:none!important\}/);
 assert.match(html,/const SWITCH_HOLD_SECONDS=\.10/);
});

test('Spec handoff keeps approved design, remaining gaps and current stack',()=>{
 assert.match(spec,/CURRENT PROJECT HANDOFF/);
 assert.match(spec,/single-page HTML\/JavaScript/);
 assert.match(spec,/No decorative guns/);
});
