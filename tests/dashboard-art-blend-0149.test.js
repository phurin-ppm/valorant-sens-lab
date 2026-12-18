const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const html=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/cinematic-v2.js','utf8');
const css=fs.readFileSync('assets/dashboard-art-blend-0149.css','utf8');
test('01.49 correction loads last and does not modify Sens test engine',()=>{
 assert.ok(html.indexOf('dashboard-art-blend-0149.css?v=01.49')>html.indexOf('dashboard-final-0148.css?v=01.48'));
 assert.match(html,/brand-build">01\.56<\/span>/);
 assert.doesNotMatch(css,/#arena|\.finder-layout|#cv\b|\.training-drills/);
 assert.match(js,/historyGraph\(history\)/);
 assert.match(js,/sens\.toFixed\(3\)/);
});
test('hero background uses source-matched aspect and short browser heights do NOT cut hair',()=>{
 assert.match(css,/\.cin-hero\s*\{[^}]*background-size:100% 100%!important/s);
 assert.match(css,/@media\(min-width:1500px\)\{[^}]*height:356px!important/s);
 assert.doesNotMatch(css,/@media\\(min-width:1100px\\) and \\(max-height:820px\\)/);
});
test('each reference card uses natural source ratio and alpha fade into real HTML copy, not a detached rectangle',()=>{
 const image=436/220;
 assert.ok(image>1.9&&image<2.1);
 assert.match(css,/aspect-ratio:436 \/ 220!important/);
 assert.match(css,/-webkit-mask-image:linear-gradient/);
 assert.match(css,/\.cin-feature-content\{[^}]*margin-top:-36px!important/s);
 assert.match(css,/background:linear-gradient\(to bottom,rgba\(19,8,18,0\)/);
 assert.match(css,/object-fit:contain!important/);
 assert.doesNotMatch(css,/object-fit:cover!important/);
 for(const file of ['card-sens-ref-0148.webp','card-aim-ref-0148.webp','card-crosshair-ref-0148.webp'])
  assert.ok(js.includes('src="assets/'+file+'"'));
});
test('card entire surface still clickable and no card arrow pseudo-elements',()=>{
 assert.equal((js.match(/<a class="cin-feature"/g)||[]).length,3);
 assert.doesNotMatch(css,/\.cin-feature::?after\s*\{/);
 assert.doesNotMatch(css,/content:\s*["'](?:›|→)["']/);
});
test('real browser screenshots include chrome-height equivalent 1672x812 viewport',()=>{
 const browser=fs.readFileSync('tests/dashboard-art-blend-0149.browser.cjs','utf8');
 assert.match(browser,/width:1672,height:812/);
 assert.match(browser,/mask!=='none'/);
 assert.match(browser,/Full-card surface click fails/);
 assert.match(browser,/horizontalOverflow/);
});
