const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const css=fs.readFileSync('assets/dashboard-unified-0151.css','utf8');
const html=fs.readFileSync('index.html','utf8');
test('01.51 loads after 01.50, stays Dashboard-only and preserves live engine',()=>{
 assert.ok(html.indexOf('dashboard-unified-0151.css?v=01.51')>html.indexOf('dashboard-polish-0150.css?v=01.50'));
 assert.match(html,/brand-build">01\.51<\/span>/);
 assert.doesNotMatch(css,/#arena|\.finder-layout|#cv\b|\.training-drills|#settings/);
});
test('Reyna art uses a non-distorted image layer and fades into continuous page background',()=>{
 assert.match(css,/background-size:100% 100%,auto 100%!important/);
 assert.match(css,/hero-cinematic-ref-0148\.webp/);
 assert.match(css,/\.cin-hero::before[\s\S]*mask-image:linear-gradient/);
 assert.match(css,/border-bottom:0!important/);
 assert.match(css,/\.cin-hero::after[\s\S]*height:96px!important/);
});
test('Menu tiles are capped, no fixed height, with full original art and accessible live text',()=>{
 assert.match(css,/max-width:1288px!important/);
 assert.match(css,/grid-template-columns:repeat\(3,minmax\(0,1fr\)\)!important/);
 assert.match(css,/height:auto!important;min-height:0!important/);
 assert.match(css,/aspect-ratio:436 \/ 220!important/);
 assert.match(css,/object-fit:contain!important/);
 assert.match(css,/\.cin-feature-content[\s\S]*margin-top:-48px!important/);
 assert.doesNotMatch(css,/\.cin-feature::after/);
});

test('full-bleed card art continues behind live copy with no opaque black band',()=>{
 for(const file of ['card-sens-ref-0148.webp','card-aim-ref-0148.webp','card-crosshair-ref-0148.webp']){
  assert.ok(css.includes('url("'+file+'")!important'),'missing continuous backdrop for '+file);
 }
 assert.match(css,/background-size:100% 100%,cover!important/);
 assert.match(css,/background:transparent!important/);
 assert.match(css,/rgba\(13,5,14,\.48\) 100%/);
 assert.doesNotMatch(css,/\.cin-feature-content\{[^}]*background:\s*#000/i);
});
