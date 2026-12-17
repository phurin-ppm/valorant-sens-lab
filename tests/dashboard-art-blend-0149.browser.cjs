/* Real Chromium geometric QA of approved Dashboard visual proportions.
   Deliberately independent of the old 01.46 assertions and old flat illustration sources.
   Screenshots are evidence, NOT proof of perceptual match without a human review. */
const assert=require('node:assert/strict');
const { chromium }=require('playwright-core');
const fs=require('node:fs');
const dir='qa/dashboard-0149';
const cases=[
 {width:1672,height:941},{width:1672,height:812},{width:1440,height:810},
 {width:1366,height:768},{width:1100,height:740},
 {width:768,height:900},{width:390,height:844}
];
function close(a,b,tolerance){return Math.abs(a-b)<=tolerance}
async function main(){
 fs.mkdirSync(dir,{recursive:true});
 const browser=await chromium.launch({
  executablePath:process.env.CHROME||'/usr/bin/chromium',
  headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']
 });
 try{
  for(const size of cases){
   const p=await browser.newPage({viewport:size,deviceScaleFactor:1,reducedMotion:'reduce'});
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.goto('http://127.0.0.1:8123/',{waitUntil:'networkidle',timeout:45000});
   await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(350);
   const m=await p.evaluate(()=>{
    const q=s=>document.querySelector(s),qr=e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height,bottom:r.bottom,right:r.right}};
    const hero=q('.cin-hero'),cards=Array.from(document.querySelectorAll('.cin-feature'));
    const imgs=cards.map(e=>e.querySelector('img'));
    return {hero:qr(hero),
     sidebar:qr(q('#site-header')),
     cards:cards.map(qr),
     images:imgs.map(e=>({src:e.getAttribute('src'),complete:e.complete,naturalWidth:e.naturalWidth,naturalHeight:e.naturalHeight,fit:getComputedStyle(e).objectFit,rect:qr(e)})),
     art:cards.map(e=>qr(e.querySelector('.cin-feature-art'))),
     blends:cards.map(e=>({mask:getComputedStyle(e.querySelector('img')).maskImage,artBottom:qr(e.querySelector('.cin-feature-art')).bottom,copyTop:qr(e.querySelector('.cin-feature-content')).y,copyBottom:qr(e.querySelector('.cin-feature-content')).bottom,cardBottom:qr(e).bottom})),
     titles:cards.map(e=>({text:e.querySelector('h2').textContent,size:parseFloat(getComputedStyle(e.querySelector('h2')).fontSize)})),
     paragraphs:cards.map(e=>({text:e.querySelector('p').textContent,size:parseFloat(getComputedStyle(e.querySelector('p')).fontSize)})),
     cardPseudo:cards.map(e=>getComputedStyle(e,'::after').content),
     history:qr(q('.cin-progress')),
     historyChildren:Array.from(q('.cin-progress').children).map(e=>({tag:e.tagName,cls:typeof e.className==='string'?e.className:'chart',rect:qr(e)})),
     sens:qr(q('.cin-sens-panel')),
     heroBackground:getComputedStyle(hero).backgroundImage+' '+getComputedStyle(hero,'::before').backgroundImage,
     heroSize:getComputedStyle(hero,'::before').backgroundSize,
     hasDuplicatePortrait:!!q('.cin-hero-reyna'),
     links:cards.map(e=>({tag:e.tagName,tabIndex:e.tabIndex,href:e.getAttribute('href')})),
     horizontalOverflow:document.documentElement.scrollWidth>innerWidth+2,
     documentWidth:document.documentElement.scrollWidth,windowWidth:innerWidth
    };
   });
   await p.screenshot({path:dir+'/dashboard-'+size.width+'x'+size.height+'.png',fullPage:size.width<=1100||size.height===812});
   fs.writeFileSync(dir+'/metrics-'+size.width+'x'+size.height+'.json',JSON.stringify(m,null,2));
   assert.deepEqual(errors,[],size.width+' JS errors');
   assert.equal(m.cards.length,3,'must have 3 feature cards');
   assert.equal(m.horizontalOverflow,false,size.width+' document horizontally overflowing: '+JSON.stringify({width:m.windowWidth,document:m.documentWidth}));
   for(const child of m.historyChildren){
    assert.ok(child.rect.bottom<=m.history.bottom+5,size.width+' Progress & History overflow: '+JSON.stringify(child));
    assert.ok(child.rect.right<=m.history.right+5,size.width+' Progress & History horizontal overflow: '+JSON.stringify(child));
   }
   if(size.width===768){
    assert.equal(m.sidebar.width,768,'tablet navigation must be full width rather than a 76px rail');
    assert.ok(m.sidebar.height<=100,'tablet navigation should fit one row, not stretch over 3 rows: '+m.sidebar.height);
   }
   assert.ok(m.heroBackground.includes('hero-cinematic-ref-0148.webp'),'hero must use the full-body Reyna composition from the approved reference');
   assert.equal(m.hasDuplicatePortrait,false,'old fullPortrait agent must not be pasted over the composite hero');
   for(let i=0;i<3;i++){
    assert.ok(m.images[i].complete&&m.images[i].naturalWidth>=430,size.width+' card '+i+' source art not loading');
    assert.equal(m.images[i].fit,'contain',size.width+' card '+i+' must NOT cover-crop approved art');
    const imgRatio=m.art[i].width/m.art[i].height;
    assert.ok(Math.abs(imgRatio-(436/220))<.065,size.width+' card '+i+' visible art ratio incorrect; edges or mouse may be lost: '+imgRatio);
    assert.ok(m.blends[i].mask!=='none',size.width+' card '+i+' art needs a graduated mask into live text');
    assert.ok(m.blends[i].artBottom-m.blends[i].copyTop>=24,size.width+' card '+i+' art must overlap copy to remove the hard horizontal seam');
    assert.ok(m.blends[i].copyBottom<=m.blends[i].cardBottom+9,size.width+' card '+i+' copy clips below border');
    assert.ok(m.images[i].src.includes(['card-sens-ref-0148.webp','card-aim-ref-0148.webp','card-crosshair-ref-0148.webp'][i]),'Wrong independent art asset for card '+i);
    assert.equal(m.links[i].tag,'A','whole card must be an anchor');
    assert.equal(m.links[i].tabIndex,0,'whole card keyboard reachable');
    assert.ok(m.cardPseudo[i]==='none'||m.cardPseudo[i]==='normal'||m.cardPseudo[i]==='""',size.width+' card contains unwanted arrow badge '+i);
   }
   if(size.width===1672){
    assert.ok(m.heroSize.includes('auto 100%'),'hero pseudo-layer must retain original Reyna image ratio');
    assert.ok(close(m.sidebar.width,250,3),'sidebar width is not reference-matched '+m.sidebar.width);
    assert.ok(close(m.hero.height,356,5),'hero height is not reference-matched '+m.hero.height);
    assert.ok(m.cards[0].x>300&&m.cards[0].x<400,'compact cards must be centered '+m.cards[0].x);
    assert.ok(close(m.cards[0].y,356,15),'card row starts too far from reference '+m.cards[0].y);
    assert.ok(m.cards[0].width>=390&&m.cards[0].width<=430,'compact card width must not stretch '+m.cards[0].width);
    assert.ok(m.cards[0].height>=255&&m.cards[0].height<=310,'feature height should be compact without clipping '+m.cards[0].height);
    assert.ok(close(m.history.height,164,5),'progress bar height differs from reference '+m.history.height);
    assert.ok(m.cards.every((c,i)=>m.titles[i].size>=22),'card titles too small');
    assert.ok(m.cards.every((c,i)=>m.paragraphs[i].size>=13),'card descriptions too small');
   }
   if(size.width===1672 && size.height===941){
    for(const [idx,route] of ['Find Your Sensitivity','Aim Training','Crosshair Studio'].entries()){
     await p.evaluate(()=>go('Dashboard'));
     await p.locator('.cin-feature').nth(idx).locator('.cin-feature-art').click({position:{x:50,y:50}});
     assert.equal((await p.locator('#crumb').textContent()).trim(),route,'Full-card surface click fails for '+route);
    }
    await p.evaluate(()=>go('Dashboard'));await p.locator('.cin-feature').first().focus();
    await p.keyboard.press('Enter');
    assert.equal((await p.locator('#crumb').textContent()).trim(),'Find Your Sensitivity','Keyboard Enter must activate feature card');
   }
   console.log('PASS '+size.width+'x'+size.height+' hero='+m.hero.height+' cards='+m.cards[0].width+'x'+m.cards[0].height+' history='+m.history.height);
   await p.close();
  }
 }finally{await browser.close();}
}
main().catch(e=>{console.error(e);process.exit(1)});
