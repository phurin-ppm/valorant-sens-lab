const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const html=fs.readFileSync('index.html','utf8');
const css=fs.readFileSync('assets/dashboard-recovery-0152.css','utf8');
const history=fs.readFileSync('docs/visual-qa-lessons.md','utf8');
const spec=fs.readFileSync('spec.md','utf8');

test('01.56 activates ONLY surgical fix after good 01.50 baseline',()=>{
 const anchor='assets/dashboard-polish-0150.css?v=01.50';
 const updated='assets/dashboard-recovery-0152.css?v=01.56';
 assert.ok(html.includes(anchor)&&html.includes(updated));
 assert.ok(html.indexOf(updated)>html.indexOf(anchor));
 assert.ok(!html.includes('assets/dashboard-unified-0151.css?v=01.51'),'Rejected visual layer MUST be detached');
 assert.match(html,/brand-build">01\.56<\/span>/);
});

test('No duplicate cover photo beneath menu text; one original image per card',()=>{
 assert.match(css,/background-image:radial-gradient/);
 assert.match(css,/aspect-ratio:436 \/ 220!important/);
 assert.match(css,/object-fit:contain!important/);
 assert.doesNotMatch(css,/url\(["']card-(?:aim|sens|crosshair)-ref-0148\.webp/);
 assert.doesNotMatch(css,/background-size:\s*cover/);
 assert.match(css,/margin-top:-33px!important/);
});

test('Local card/hero refinements and the sidebar photo mask only; no page/game changes',()=>{
 assert.match(css,/max-width:none!important/);
 assert.match(css,/gap:22px!important/);
 assert.match(css,/width:100%!important/);
 assert.match(css,/rgba\(23,8,21,0\) 0%/);
 assert.match(css,/border-bottom:0!important/);
 assert.match(css,/height:58px!important/);
 assert.doesNotMatch(css,/#page \.cin-dashboard \.cin-progress[\s{]/);
 assert.doesNotMatch(css,/#page \.cin-dashboard \.cin-sens-panel[\s{]/);
 assert.doesNotMatch(css,/#site-header(?:\s*\{|\s+nav\s*\{)|#arena|#cv\b|\.finder-layout|\.training-drills/);
 assert.doesNotMatch(css,/background-size:100%\s+100%/);
});

test('Lessons documented for subsequent non-Dashboard work',()=>{
 for(const phrase of ['01.49','01.50','01.51','Finder','Aim Training','Warm-up','Crosshair Studio','Progress & History','Settings','negative','same branch']){
  assert.ok(history.includes(phrase),'Missing recurring QA lesson: '+phrase);
 }
 assert.ok(spec.includes('docs/visual-qa-lessons.md'),'Spec must link to living failure log');
});

test('Sidebar bottom photograph fades in once, without a hard horizontal border',()=>{
 assert.match(css,/#site-header::before/);
 assert.match(css,/border-top:0!important/);
 assert.match(css,/mask-image:linear-gradient\(to bottom/);
 assert.doesNotMatch(css,/url\(["']sidebar-ruins-red\.webp/);
});

test('01.56 removes all separate art veil and copy panel layers',()=>{
 assert.match(css,/Build 01\.55/);
 assert.match(css,/\.cin-feature-art::after\{[\s\S]*?content:none!important/);
 assert.match(css,/\.cin-feature-content\{[\s\S]*?background:transparent!important/);
 assert.match(css,/\.cin-feature:nth-child\(3\) \.cin-feature-art img\{[\s\S]*?mask-image:linear-gradient\(to right/);
 assert.doesNotMatch(css,/url\(["']card-(?:sens|aim|crosshair)-ref-0148\.webp/);
});
test('01.56 removes only the Dashboard Settings separator, not the nav buttons',()=>{
 assert.match(css,/#site-header nav button:has\(\[data-cin-separator\]\)::before/);
 assert.match(css,/content:none!important/);
 assert.doesNotMatch(css,/#site-header nav\s*\{/);
});

test('01.56 fixes residual near-black card slab with a single ambient layer',()=>{
 assert.match(css,/Build 01\.56 — fix the remaining/);
 assert.match(css,/linear-gradient\(180deg,#1d0b1b 0%,#2c1125 56%,#301427 100%\)/);
 assert.match(css,/rgba\(0,0,0,.025\) 94%/);
 assert.match(css,/transparent 98%,transparent 100%/);
 assert.doesNotMatch(css,/url\(["']card-(?:sens|aim|crosshair)-ref-0148\.webp/);
 assert.match(css,/\.cin-feature-art::after\{[\s\S]*?content:none!important/);
 assert.match(css,/\.cin-feature-content\{[\s\S]*?background:transparent!important/);
});
