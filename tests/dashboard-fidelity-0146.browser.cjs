// Browser QA is intentionally independent of the visual implementation.
// Actual Chromium DOM + screenshot assertions, not a claim of perceptual pixel parity.
const assert = require('node:assert/strict');
const { chromium } = require('playwright-core');
const fs = require('node:fs');
const { mkdirSync } = require('node:fs');
const base='http://127.0.0.1:8123/';
async function main(){
 const exe=process.env.CHROME||'/usr/bin/chromium';
 const browser=await chromium.launch({headless:true,executablePath:exe,args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']});
 const cases=[
  {width:1672,height:941},
  {width:1440,height:810},
  {width:1366,height:768},
  {width:1100,height:740},
  {width:390,height:844},
 ];
 mkdirSync('qa/dashboard-0146',{recursive:true});
 try{
  for(const v of cases){
   const page=await browser.newPage({viewport:v,deviceScaleFactor:1,reducedMotion:'reduce'});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.goto(base,{waitUntil:'networkidle',timeout:40000});
   await page.evaluate(()=>document.fonts.ready);
   await page.locator('.cin-feature-art img').last().waitFor({state:'visible'});
   await page.waitForTimeout(450);
   const info=await page.evaluate(()=>{
    const el=s=>document.querySelector(s);
    const r=e=>{const a=e.getBoundingClientRect();return {x:a.x,y:a.y,width:a.width,height:a.height,bottom:a.bottom,right:a.right}};
    const cards=Array.from(document.querySelectorAll('.cin-feature'));
    const images=Array.from(document.querySelectorAll('.cin-feature-art img'));
    const heroImg=el('.cin-hero-reyna');
    return {
     hero:r(el('.cin-hero')),portrait:{loaded:heroImg.complete&&heroImg.naturalWidth>0,width:heroImg.naturalWidth,height:heroImg.naturalHeight},
     cards:cards.map(r),cardImages:images.map(e=>({src:e.currentSrc,width:e.naturalWidth,height:e.naturalHeight,render:r(e)})),
     cardHeadingSizes:cards.map(e=>parseFloat(getComputedStyle(e.querySelector('h2')).fontSize)),
     cardBodySizes:cards.map(e=>parseFloat(getComputedStyle(e.querySelector('p')).fontSize)),
     cardPseudo:cards.map(e=>getComputedStyle(e,'::after').content),
     history:r(el('.cin-progress')),
     horizontalOverflow:document.documentElement.scrollWidth>innerWidth+2,
     overflowDetails:{documentWidth:document.documentElement.scrollWidth,bodyWidth:document.body.scrollWidth,viewport:innerWidth,culprits:Array.from(document.querySelectorAll('*')).filter(e=>e.getBoundingClientRect().right>innerWidth+3&&getComputedStyle(e).position!=='absolute').slice(0,12).map(e=>({tag:e.tagName,className:String(e.className?.baseVal||e.className).slice(0,90),right:Math.round(e.getBoundingClientRect().right),width:Math.round(e.getBoundingClientRect().width)}))},
     tabTargets:cards.map(e=>({tag:e.tagName,href:e.getAttribute('href'),onclick:e.getAttribute('onclick'),tabIndex:e.tabIndex})),
     links:Array.from(document.querySelectorAll('#site-header nav button')).length,
     bodyScrollHeight:document.documentElement.scrollHeight
    };
   });
   assert.equal(errors.length,0,v.width+' JS errors '+errors.join('; '));
   assert.equal(info.cards.length,3,v.width+' expects three cards');
   if(info.horizontalOverflow) console.log('OVERFLOW DIAG '+v.width,JSON.stringify(info.overflowDetails));
   await page.screenshot({path:'qa/dashboard-0146/dashboard-'+v.width+'x'+v.height+'.png',fullPage:v.width<=1100});
   fs.writeFileSync('qa/dashboard-0146/metrics-'+v.width+'x'+v.height+'.json',JSON.stringify(info,null,2));
   assert.equal(info.horizontalOverflow,false,v.width+' horizontal page overflow');
   assert.ok(info.portrait.loaded && info.portrait.width>=1500,v.width+' portrait is missing or low resolution: '+JSON.stringify(info.portrait));
   for(const [i,img] of info.cardImages.entries()){
    assert.ok(img.width>=1200&&img.height>=600,v.width+' card art '+i+' is missing or undersized');
    assert.ok(Math.abs(img.render.width/img.render.height-2)<.08,v.width+' 2:1 uncropped card art area '+i);
    assert.ok(info.cardPseudo[i]==='none'||info.cardPseudo[i]==='normal'||info.cardPseudo[i]==='""',v.width+' arrow pseudo-element reappeared '+i+': '+info.cardPseudo[i]);
    assert.ok(info.cardHeadingSizes[i]>=17,v.width+' card heading is too small '+i+': '+info.cardHeadingSizes[i]);
    assert.ok(info.cardBodySizes[i]>=12,v.width+' card body is too small '+i+': '+info.cardBodySizes[i]);
    assert.equal(info.tabTargets[i].tag,'A');
    assert.equal(info.tabTargets[i].tabIndex,0);
   }
   if(v.width>=1366){
    assert.ok(info.cards[0].height>=230,v.width+' feature cards too short');
    assert.ok(info.hero.height>=300&&info.hero.height<=440,v.width+' hero height visually out of bounds: '+info.hero.height);
   }
   console.log('PASS geometry / artwork / arrow-free / typography at '+v.width+'x'+v.height,JSON.stringify({hero:info.hero.height,card:info.cards[0].height,portrait:info.portrait,history:info.history.bottom,overflow:info.horizontalOverflow}));
   if(v.width===1672){
    const targets=['Find Your Sensitivity','Aim Training','Crosshair Studio'];
    for(let i=0;i<3;i++){
     await page.evaluate(()=>go('Dashboard'));
     const card=page.locator('.cin-feature').nth(i);
     const art=card.locator('.cin-feature-art');
     await art.click({position:{x:Math.min(50,(await art.boundingBox()).width/2),y:55}});
     const route=await page.locator('#crumb').textContent();
     assert.equal(route?.trim(),targets[i],'Full art click did not navigate '+targets[i]);
    }
    await page.evaluate(()=>go('Dashboard'));
    await page.locator('.cin-feature').first().focus();
    await page.keyboard.press('Enter');
    assert.equal((await page.locator('#crumb').textContent()).trim(),'Find Your Sensitivity','Keyboard Enter must activate a card');
    console.log('PASS full-surface click for 3 features and keyboard Enter');
   }
   await page.close();
  }
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exit(1)});
