const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const html=fs.readFileSync('index.html','utf8');
const retired=fs.readFileSync('assets/dashboard-unified-0151.css','utf8');
const repair=fs.readFileSync('assets/dashboard-recovery-0152.css','utf8');
test('01.51 is kept as source history but is NOT loaded onto the live dashboard',()=>{
 assert.ok(retired.includes('max-width:1288px!important'));
 assert.ok(retired.includes('card-aim-ref-0148.webp'));
 assert.ok(!html.includes('dashboard-unified-0151.css?v=01.51'));
 assert.ok(html.includes('dashboard-recovery-0152.css?v=01.52'));
 assert.match(html,/brand-build">01\.52<\/span>/);
});
test('01.52 restores the good 01.50 layout with only targeted refinements',()=>{
 assert.ok(html.indexOf('dashboard-recovery-0152.css?v=01.52')>html.indexOf('dashboard-polish-0150.css?v=01.50'));
 assert.match(repair,/max-width:1348px!important/);
 assert.match(repair,/background-image:none!important/);
 assert.match(repair,/margin-top:-17px!important/);
 assert.doesNotMatch(repair,/#arena|\.finder-layout|#cv\b|\.training-drills|\.cin-sens-panel|\.cin-progress/);
});
