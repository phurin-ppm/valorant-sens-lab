const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const html=fs.readFileSync('index.html','utf8');
const css=fs.readFileSync('assets/dashboard-0142.css','utf8');
const dashboard=fs.readFileSync('assets/cinematic-v2.js','utf8');
const screenshotWorkflow=fs.readFileSync('.github/workflows/dashboard-qa.yml','utf8');
test('Dashboard candidate is loaded last and scoped to only the homepage',()=>{
 assert.match(html,/assets\/fidelity-0141\.css\?v=01\.41/);
 assert.match(html,/assets\/dashboard-0142\.css\?v=01\.42/);
 assert.ok(html.indexOf('dashboard-0142.css')>html.indexOf('fidelity-0141.css'));
 assert.match(css,/#page \.cin-dashboard \.cin-hero/);
 assert.match(css,/#page \.cin-dashboard \.cin-feature/);
 assert.doesNotMatch(css,/\.finder-layout|\.training-drills|#cv|#arena|\.report-main/);
});
test('Original HQ graphics and actual local-data progress remain in use',()=>{
 assert.match(css,/hero-cinematic-hq\.webp/);
 assert.match(dashboard,/card-find-sens-hq\.webp/);
 assert.match(dashboard,/card-aim-training-hq\.webp/);
 assert.match(dashboard,/card-crosshair-studio-hq\.webp/);
 assert.match(dashboard,/historyGraph\(history\)/);
 assert.doesNotMatch(css,/82\.6|35\.8%|6h42m/);
});
test('Feature tiles remain full clickable surfaces with focus feedback',()=>{
 assert.equal((dashboard.match(/<a class="cin-feature"/g)||[]).length,3);
 assert.doesNotMatch(dashboard,/cin-feature-action/);
 assert.match(css, /\.cin-feature:focus-visible/);
 assert.match(dashboard, /cin-sens-stats/);
 assert.match(dashboard, /eDPI/);
});
test('Screenshot QA checks real page at three desktop widths',()=>{
 for(const dimensions of ['1440,810','1649,820','1100,740']){
  assert.ok(screenshotWorkflow.includes('--window-size='+dimensions));
 }
 assert.match(screenshotWorkflow,/http:\/\/127\.0\.0\.1:8123\//);
 assert.match(screenshotWorkflow,/actions\/upload-artifact@v4/);
});
