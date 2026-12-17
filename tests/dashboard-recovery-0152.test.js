const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const html=fs.readFileSync('index.html','utf8');
const css=fs.readFileSync('assets/dashboard-recovery-0152.css','utf8');
const history=fs.readFileSync('docs/visual-qa-lessons.md','utf8');
const spec=fs.readFileSync('spec.md','utf8');

test('01.54 activates ONLY surgical fix after good 01.50 baseline',()=>{
 const anchor='assets/dashboard-polish-0150.css?v=01.50';
 const updated='assets/dashboard-recovery-0152.css?v=01.54';
 assert.ok(html.includes(anchor)&&html.includes(updated));
 assert.ok(html.indexOf(updated)>html.indexOf(anchor));
 assert.ok(!html.includes('assets/dashboard-unified-0151.css?v=01.51'),'Rejected visual layer MUST be detached');
 assert.match(html,/brand-build">01\.54<\/span>/);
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
 assert.doesNotMatch(css,/#site-header(?:\s*\{|\s+nav\b)|#arena|#cv\b|\.finder-layout|\.training-drills/);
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
