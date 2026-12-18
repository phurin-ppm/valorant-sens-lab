const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const html=fs.readFileSync('index.html','utf8');
const css=fs.readFileSync('assets/finder-0144.css','utf8');
const base=fs.readFileSync('assets/cinematic-v2.js','utf8');
test('Finder 01.44 style loads after approved Dashboard visuals',()=>{
 assert.match(html,/assets\/dashboard-0143\.css\?v=01\.43/);
 assert.match(html,/assets\/finder-0144\.css\?v=01\.44/);
 assert.ok(html.indexOf('finder-0144.css')>html.indexOf('dashboard-0143.css'));
 assert.match(html,/brand-build">01\.57<\/span>/);
});
test('Finder styling remains scoped, preserving Dashboard and gameplay',()=>{
 assert.match(css,/#page:has\(>\.finder-layout\)/);
 assert.doesNotMatch(css,/#arena|#cv|\.cin-dashboard|\.training-drills|\.cin-hero|@import/);
 assert.match(html,/function startFinderChoice\(\)\{findSens\(finderChoice\)\}/);
 assert.match(html,/onclick="startFinderChoice\(\)"/);
 assert.match(base,/historyGraph\(history\)/);
});
test('Typography stays legible, inputs usable and selected modes visible',()=>{
 assert.match(css,/finder-top h1/);
 assert.match(css,/font-size:clamp\(34px,3vw,45px\)/);
 assert.match(css,/finder-panel h2/);
 assert.match(css,/font-size:20px!important/);
 assert.match(css,/finder-choice strong/);
 assert.match(css,/font-size:16px!important/);
 assert.match(css,/finder-profile-grid input/);
 assert.match(css,/height:47px!important/);
 assert.match(css,/\.finder-choice\.is-selected/);
 assert.match(css,/focus-visible/);
 assert.match(css,/prefers-reduced-motion/);
});
test('Desktop uses balanced two-column calibration and mobile stacks',()=>{
 assert.match(css,/grid-template-columns:minmax\(0,1fr\) minmax\(0,1fr\)/);
 assert.match(css,/@media\(min-width:1050px\) and \(max-height:820px\)/);
 assert.match(css,/@media\(max-width:1049px\)/);
 assert.match(css,/grid-template-columns:1fr/);
 assert.match(css,/overflow:visible!important/);
});
