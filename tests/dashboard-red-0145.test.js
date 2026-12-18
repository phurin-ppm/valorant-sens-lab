const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const html=fs.readFileSync('index.html','utf8');
const dashboard=fs.readFileSync('assets/cinematic-v2.js','utf8');
const css=fs.readFileSync('assets/dashboard-red-0145.css','utf8');
const icons=fs.readFileSync('assets/lab-icons.js','utf8');
test('Crimson dashboard is a last-loaded, dashboard-scoped visual layer',()=>{
 assert.match(html,/assets\/dashboard-red-0145\.css\?v=01\.45a/);
 assert.match(html,/assets\/cinematic-v2\.js\?v=01\.48/);
 assert.match(html,/assets\/lab-icons\.js\?v=01\.45/);
 assert.match(html,/brand-build">01\.56<\/span>/);
 assert.ok(html.indexOf('finder-0144.css')<html.indexOf('dashboard-red-0145.css'));
 assert.match(css,/#page \.cin-dashboard \.cin-hero/);
 assert.match(css,/body:has\(#page \.cin-dashboard\)/);
 assert.doesNotMatch(css,/\.finder-layout|\.training-drills|#arena|#cv|#crosshair-preview/);
});
test('Original-source Reyna and three distinct red dashboard images are bundled and nontrivial',()=>{
 for(const file of ['hero-reyna-red.webp','card-sens-analytics-red.webp','card-aim-range-red.webp','card-crosshair-red.webp','sidebar-ruins-red.webp']){
  const raw=fs.readFileSync('assets/'+file);
  assert.equal(raw.toString('ascii',0,4),'RIFF',file);
  assert.equal(raw.toString('ascii',8,12),'WEBP',file);
  assert.ok(raw.length>18_000,file+' should contain image detail');
 }
 assert.match(css,/hero-reyna-red\.webp/);
 for(const file of ['card-sens-analytics-red.webp','card-aim-range-red.webp','card-crosshair-red.webp']) assert.match(dashboard,new RegExp(file.replace('.','\\.')));
});
test('Live dashboard preserves real progress, controls, and full-card links',()=>{
 assert.match(dashboard,/historyGraph\(history\)/);
 assert.match(dashboard,/const accuracy=record\?/);
 assert.match(dashboard,/Math\.round\(dpi\*sens\)/);
 assert.equal((dashboard.match(/<a class="cin-feature"/g)||[]).length,3);
 assert.match(dashboard,/onclick="go\(\\'Find Your Sensitivity\\'\);return false;"/);
 assert.match(dashboard,/onclick="go\(\\'Aim Training\\'\);return false;"/);
 assert.match(dashboard,/onclick="go\(\\'Crosshair Studio\\'\);return false;"/);
 assert.doesNotMatch(css,/96\.4%|2h 34m|12 sessions|202 eDPI/);
});
test('Aim icon is a reticle while Crosshair Studio icon is monitor-based',()=>{
 assert.match(icons,/aim:'<path d="M12 2v6/);
 assert.match(icons,/crosshair:'<rect x="3" y="4"/);
 assert.match(icons,/polishNavigation/);
 assert.match(css,/prefers-reduced-motion:reduce/);
 assert.match(css,/:focus-visible/);
});

test('Dashboard feature cards have no separate arrow controls or pseudo-element arrows',()=>{
 assert.equal((dashboard.match(/<a class="cin-feature"/g)||[]).length,3);
 assert.doesNotMatch(dashboard,/cin-feature-action|cin-feature-arrow/);
 assert.doesNotMatch(css,/\.cin-feature:after\s*\{|\.cin-feature::after\s*\{/);
 assert.doesNotMatch(css,/content:\s*["']›["']/);
 assert.match(css,/\.cin-feature:focus-visible/);
});
