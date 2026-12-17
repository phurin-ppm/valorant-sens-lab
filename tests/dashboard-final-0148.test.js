const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const read=p=>fs.readFileSync(p,'utf8');
const app=read('assets/cinematic-v2.js');
const page=read('index.html');
const css=read('assets/dashboard-final-0148.css');

test('01.48 approved reference is last stylesheet with independent image files',()=>{
 assert.match(page,/dashboard-final-0148\.css\?v=01\.48/);
 assert.ok(page.indexOf('dashboard-final-0148.css')>page.indexOf('dashboard-reference-0147.css'));
 assert.match(page,/cinematic-v2\.js\?v=01\.48/);
 assert.match(page,/brand-build">01\.51/);
 for(const f of ['hero-cinematic-ref-0148.webp','card-sens-ref-0148.webp','card-aim-ref-0148.webp','card-crosshair-ref-0148.webp']){
  const file=fs.readFileSync('assets/'+f);
  assert.equal(file.toString('ascii',0,4),'RIFF',f+' WebP signature');
  assert.equal(file.toString('ascii',8,12),'WEBP',f+' WebP type');
  assert.ok(file.length>=15000,f+' missing high quality image detail');
 }
});
test('Reyna hero is precomposed at the exact 4:1 reference aspect, not a pasted whole-agent portrait',()=>{
 assert.match(css,/hero-cinematic-ref-0148\.webp/);
 assert.match(css,/height:356px!important/);
 assert.match(css,/width:250px!important/);
 assert.doesNotMatch(app,/<img class="cin-hero-reyna"/);
});
test('Three card artworks keep the original mouse, target and crosshair detail — never cover-crop or distort',()=>{
 for(const file of ['card-sens-ref-0148.webp','card-aim-ref-0148.webp','card-crosshair-ref-0148.webp']){
  assert.ok(app.includes('src="assets/'+file+'"'),file+' not used in actual DOM');
 }
 assert.match(css,/object-fit:contain!important/);
 assert.match(css,/height:218px!important/);
 assert.doesNotMatch(css,/object-fit:fill!important/);
});
test('Every card remains one clickable accessible anchor without arrow badge',()=>{
 assert.equal((app.match(/<a class="cin-feature"/g)||[]).length,3);
 assert.doesNotMatch(css,/\.cin-feature:(?:after|:after)\s*\{/);
 assert.doesNotMatch(css,/content:\s*["'](?:›|→)["']/);
 assert.match(css,/\.cin-feature:focus-visible/);
 for(const route of ['Find Your Sensitivity','Aim Training','Crosshair Studio'])assert.ok(app.includes("go(\\'"+route+"\\')"));
});
test('DPI, Sens, eDPI, accuracy, sessions and chart remain real application data',()=>{
 for(const pattern of [/sens\.toFixed\(3\)/,/Math\.round\(dpi\*sens\)/,/historyGraph\(history\)/,/const count=entries\.length/,/const accuracy=record/])assert.match(app,pattern);
 assert.doesNotMatch(css,/#arena|#cv|\.finder-layout|\.training-drills/);
});
test('Multi-viewport browser visual QA checks click and geometry before deployment',()=>{
 const t=read('tests/dashboard-final-0148.browser.cjs');
 assert.match(t,/width:1672,height:941/);
 assert.match(t,/width:390,height:844/);
 assert.match(t,/naturalWidth>=430/);
 assert.match(t,/fit,'contain'/);
 assert.match(t,/Full-card surface click fails/);
 assert.match(t,/Keyboard Enter must activate feature card/);
 assert.match(t,/horizontalOverflow/);
});