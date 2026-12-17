const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const read=p=>fs.readFileSync(p,'utf8');
const html=read('index.html'),app=read('assets/cinematic-v2.js'),css=read('assets/dashboard-reference-0147.css');
test('Approved red dashboard visual correction is layered last, no Finder or arena style leakage',()=>{
 assert.match(html,/assets\/dashboard-reference-0147\.css\?v=01\.47/);
 assert.ok(html.indexOf('dashboard-reference-0147.css')>html.indexOf('dashboard-fidelity-0146.css'));
 assert.ok(html.indexOf('dashboard-final-0148.css')>html.indexOf('dashboard-reference-0147.css'));
 assert.match(html,/dashboard-final-0148\.css\?v=01\.48/);
 assert.match(html,/assets\/cinematic-v2\.js\?v=01\.48/);
 assert.match(html,/brand-build">01\.51<\/span>/);
 assert.match(css,/#page \.cin-dashboard \.cin-hero/);
 assert.doesNotMatch(css,/#arena|#cv|\.finder-layout|\.training-drills/);
});
test('Restored reference-inspired cinematic art: correct Reyna pose, red highlights and three different photographic feature scenes',()=>{
 assert.match(css,/background:#110811 url\("hero-reyna-red\.webp"\)/);
 assert.match(css,/\.cin-hero-reyna\{\s*display:none!important/);
 assert.doesNotMatch(app,/<img class="cin-hero-reyna"/);
 for(const name of ['card-sens-ref-0148.webp','card-aim-ref-0148.webp','card-crosshair-ref-0148.webp']){
  assert.ok(app.includes('src="assets/'+name+'"'),'expected original cinematic feature art '+name);
  const asset=fs.readFileSync('assets/'+name);
  assert.ok(asset.length>20000,name+' source art invalid or empty');
 }
});
test('Feature cards are one large accessible link each with no added arrow badges',()=>{
 assert.equal((app.match(/<a class="cin-feature"/g)||[]).length,3);
 for(const route of ['Find Your Sensitivity','Aim Training','Crosshair Studio'])assert.ok(app.includes("go(\\'"+route+"\\')"));
 assert.doesNotMatch(css,/\.cin-feature:(?:after|:after)\s*\{/);
 assert.doesNotMatch(css,/content:\s*["'](?:›|→)["']/);
 assert.match(css,/\.cin-feature:focus-visible/);
 assert.match(css,/pointer-events:none!important/);
});
test('Sensitivity and progress remain genuine data, not painted-on reference statistics',()=>{
 assert.match(app,/sens\.toFixed\(3\)/);
 assert.match(app,/Math\.round\(dpi\*sens\)/);
 assert.match(app,/historyGraph\(history\)/);
 assert.match(app,/\bconst count=entries\.length/);
 assert.match(app,/\bconst accuracy=record/);
});
test('Chrome validation covers the exact reference viewport and 5 additional responsive viewports',()=>{
 const qa=read('tests/dashboard-reference-0147.browser.cjs');
 assert.match(qa,/width:1672,height:941/);
 assert.match(qa,/width:390,height:844/);
 assert.match(qa,/Full-card surface click fails/);
 assert.match(qa,/Keyboard Enter must activate feature card/);
 assert.match(qa,/horizontalOverflow/);
 assert.match(css,/prefers-reduced-motion:reduce/);
});
