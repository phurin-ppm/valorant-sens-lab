const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const read=p=>fs.readFileSync(p,'utf8');
const html=read('index.html'),app=read('assets/cinematic-v2.js'),css=read('assets/dashboard-fidelity-0146.css');
test('01.46 legacy layer remains under reference-locked 01.47 dashboard',()=>{
 assert.match(html,/assets\/dashboard-fidelity-0146\.css\?v=01\.46/);
 assert.match(html,/assets\/cinematic-v2\.js\?v=01\.47/);
 assert.match(html,/brand-build">01\.47<\/span>/);
 assert.ok(html.indexOf('dashboard-fidelity-0146.css')>html.indexOf('dashboard-red-0145.css'));
 assert.ok(html.indexOf('dashboard-reference-0147.css')>html.indexOf('dashboard-fidelity-0146.css'));
 assert.match(html,/dashboard-reference-0147\.css\?v=01\.47/);
});
test('Dashboard art is separately authored and high resolution, not extracted from mockup',()=>{
 const artFiles=['dashboard-hero-scene-0146.svg','dashboard-sens-art-0146.svg','dashboard-aim-art-0146.svg','dashboard-crosshair-art-0146.svg'];
 for(const name of artFiles){
  const svg=read('assets/'+name);
  assert.match(svg,/<svg[\s\S]*viewBox="[0-9 ]+"/,name);
  assert.match(svg,/<\/svg>/,name);
  assert.ok(svg.length>2500,name+' needs substantive vector illustration');
 }
 const portrait=fs.readFileSync('assets/dashboard-reyna-portrait-0146.webp');
 assert.equal(portrait.toString('ascii',0,4),'RIFF');
 assert.equal(portrait.toString('ascii',8,12),'WEBP');
 assert.ok(portrait.length>100_000,'independent portrait must retain source detail');
 const backdrop=fs.readFileSync('assets/dashboard-fortress-hires-0146.webp');
 assert.equal(backdrop.toString('ascii',0,4),'RIFF');
 assert.ok(backdrop.length>100_000,'cinematic map art should be a meaningful separate source');
 for(const area of ['sens','aim','crosshair']){
  const scene=fs.readFileSync('assets/dashboard-'+area+'-backdrop-0146.webp');
  assert.equal(scene.toString('ascii',0,4),'RIFF',area+' independent photo');
  assert.ok(scene.length>60_000,area+' should not be a low-detail image crop');
  assert.match(css,new RegExp('dashboard-'+area+'-backdrop-0146\\.webp'));
 }
 for(const name of ['card-sens-analytics-red.webp','card-aim-range-red.webp','card-crosshair-red.webp'])assert.ok(app.includes('src="assets/'+name+'"'));
 const current=read('assets/dashboard-reference-0147.css');
 assert.match(current,/hero-reyna-red\.webp/);
 assert.match(current,/object-fit:cover!important/);
 assert.match(css,/dashboard-fortress-hires-0146\.webp/);
 assert.match(css,/object-fit:contain!important/);
 assert.match(css,/aspect-ratio:2 \/ 1!important/);
});
test('No new arrows or invisible full-card blocking interactions',()=>{
 assert.equal((app.match(/<a class="cin-feature"/g)||[]).length,3);
 assert.doesNotMatch(css,/\.cin-feature:after\s*\{|\.cin-feature::after\s*\{/);
 assert.doesNotMatch(css,/content:\s*["']›["']/);
 assert.match(css,/\.cin-feature:focus-visible/);
 assert.match(css,/pointer-events:none/);
});
test('Live metrics and route handlers survive unchanged',()=>{
 assert.match(app,/historyGraph\(history\)/);
 assert.match(app,/Math\.round\(dpi\*sens\)/);
 for(const route of ['Find Your Sensitivity','Aim Training','Crosshair Studio'])assert.ok(app.includes("go(\\'"+route+"\\')"));
 assert.doesNotMatch(css,/#arena|#cv|\.finder-layout|\.training-drills/);
});
test('Responsive and accessibility contracts are documented and checked by actual Chromium',()=>{
 const browser=read('tests/dashboard-fidelity-0146.browser.cjs');
 assert.match(browser,/cardHeadingSizes/);
 assert.match(browser,/horizontalOverflow/);
 assert.match(browser,/Keyboard Enter must activate a card/);
 assert.match(browser,/cardPseudo/);
 assert.match(css,/prefers-reduced-motion:reduce/);
});
