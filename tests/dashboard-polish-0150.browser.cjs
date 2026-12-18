/* Build 01.50: real Chromium layout AND legibility regression.
   Capture actual HTML + CSS, never a replacement mockup. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {chromium}=require('playwright-core');
const DIR='qa/dashboard-0150';
const sizes=[
 {width:1672,height:941},{width:1672,height:812},
 {width:1440,height:810},{width:1366,height:768},
 {width:1100,height:740},{width:1024,height:768},{width:960,height:780},{width:768,height:900},{width:390,height:844}
];
async function run(){
 fs.mkdirSync(DIR,{recursive:true});
 const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',
  headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']});
 try{
  for(const size of sizes){
   const page=await browser.newPage({viewport:size,deviceScaleFactor:1,reducedMotion:'reduce'});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.goto('http://127.0.0.1:8123/',{waitUntil:'networkidle',timeout:45000});
   await page.evaluate(()=>document.fonts.ready);
   await page.waitForTimeout(300);
   const data=await page.evaluate(()=>{
    const rect=e=>{const r=e.getBoundingClientRect();return{x:r.x,y:r.y,right:r.right,bottom:r.bottom,width:r.width,height:r.height}};
    const style=e=>getComputedStyle(e);
    const cards=[...document.querySelectorAll('.cin-feature')];
    const hero=document.querySelector('.cin-hero');
    const progress=document.querySelector('.cin-progress');
    const sens=document.querySelector('.cin-sens-panel');
    return {
     scrollWidth:document.documentElement.scrollWidth,innerWidth,
     hero:rect(hero),heroSize:style(hero).backgroundSize,
     sidebarPhotoMask:getComputedStyle(document.querySelector('#site-header'),'::before').maskImage,
     sidebarPhotoBorder:getComputedStyle(document.querySelector('#site-header'),'::before').borderTopWidth,
     settingsSeparator:getComputedStyle(document.querySelector('#site-header nav button:has([data-cin-separator])'),'::before').content,
     heroArtworkSize:style(hero).backgroundSize,
     heroFadeHeight:parseFloat(getComputedStyle(hero,'::after').height),
     heroBottomBorder:parseFloat(style(hero).borderBottomWidth),
     grid:rect(document.querySelector('.cin-feature-grid')),
     pageBackground:style(document.querySelector('.cin-dashboard')).backgroundImage,
     sens:rect(sens),progress:rect(progress),
     cards:cards.map(c=>{
      const art=c.querySelector('.cin-feature-art'),img=art.querySelector('img');
      const content=c.querySelector('.cin-feature-content'),h=c.querySelector('h2'),p=c.querySelector('p');
      return {box:rect(c),art:rect(art),image:rect(img),content:rect(content),title:rect(h),
       desc:rect(p),titlePx:parseFloat(style(h).fontSize),descPx:parseFloat(style(p).fontSize),
       border:style(c).borderTopColor,borderWidth:parseFloat(style(c).borderTopWidth),
       shadow:style(c).boxShadow,aspect:rect(art).width/rect(art).height,
       imageRatio:img.naturalWidth/img.naturalHeight,
       naturalWidth:img.naturalWidth,loaded:img.complete,
       fit:style(img).objectFit,mask:style(img).maskImage,
       cardImage:style(c).backgroundImage,
       artVeil:getComputedStyle(art,'::after').content,
       copyBackground:style(content).backgroundImage,
       imageCount:art.querySelectorAll('img').length,
       tag:c.tagName,href:c.getAttribute('href'),tabIndex:c.tabIndex,
       pseudo:style(c,'::after').content};
     }),
     progressChildren:[...progress.children].map(rect)
    };
   });
   assert.deepEqual(errors,[],size.width+'x'+size.height+' console errors');
   assert.equal(data.cards.length,3,'Three clickable feature cards');
   assert.ok(['none','normal'].includes(data.settingsSeparator),'Settings separator line is still visible');
   assert.equal(data.heroBottomBorder,0,'No hard hero/card border');
   if(size.width>=801){
    assert.notEqual(data.sidebarPhotoMask,'none','Sidebar must fade its one original photo into the upper menu background');
    assert.ok(data.sidebarPhotoMask.includes('linear-gradient'),'Sidebar photo fade should be gradual');
    assert.equal(parseFloat(data.sidebarPhotoBorder),0,'Sidebar image layer must not have a top border seam');
   }
   assert.ok(data.heroFadeHeight>=50,'Hero border fade must blend with page without altering Reyna image');
   assert.ok(data.heroArtworkSize.includes('auto 100%')||size.width<1100,'Hero must keep 01.50 aspect-preserving desktop background');
   assert.ok(data.scrollWidth<=data.innerWidth+2,'Horizontal overflow '+JSON.stringify({size,data}));
   if(size.width>=1100){
    assert.ok(data.heroArtworkSize.includes('auto 100%'),'Reyna artwork must keep its source aspect ratio');
    assert.ok(data.heroFadeHeight>=50,'Small hero seam-only fade must remain visible');
    assert.ok(data.hero.height>=330,'Desktop hero must not shrink with viewport height');
    assert.ok(data.sens.right<=data.hero.right+2,'Sensitivity panel must remain in hero');
    assert.ok(data.cards[0].box.width<=515,'Card too wide for full-content row');
    if(size.width===1672){
     assert.ok(data.cards[0].box.width>=430,'01.51-style shrinking creates large empty gutters');
     assert.ok(data.grid.x-data.hero.x<=40,'Menu starts too far from hero left edge');
     assert.ok(Math.abs(data.cards[0].box.x-data.progress.x)<=12,'Left-side card gutter must align with Progress left edge');
     assert.ok(Math.abs(data.cards[2].box.right-data.progress.right)<=12,'Right-side card gutter must align with Progress right edge');
     assert.ok(data.progress.width>=1350,'Do not shrink full-width Progress & History like 01.51');
     assert.ok(data.cards[0].title.y>=data.cards[0].art.bottom-36,'Title too high over important photo');
    }
   }
   for(const [i,c] of data.cards.entries()){
    assert.equal(c.tag,'A','whole card should be link');
    assert.equal(c.tabIndex,0,'whole card keyboard reachable');
    assert.ok(c.loaded&&c.naturalWidth>=430,'Art source unavailable '+i);
    assert.equal(c.fit,'contain','Do not crop art '+i);
    assert.equal(c.imageCount,1,'Photo duplicated inside card '+i);
    assert.equal(c.copyBackground,'none','Independent dark text strip remains in card '+i);
    assert.ok(['none','normal'].includes(c.artVeil),'Extra dark photo veil remains in card '+i);
    if(size.width>=631)assert.ok(!c.cardImage.includes('url('),'No duplicate photograph as card background '+i);
    assert.ok(Math.abs(c.aspect-436/220)<.04,'Art image frame stretched '+i);
    assert.ok(Math.abs(c.imageRatio-436/220)<.04,'Unexpected image source '+i);
    assert.notEqual(c.mask,'none','Gradual image/text blend required');
    assert.ok(c.borderWidth>=1.5,'Feature border too faint '+i);
    assert.ok(c.shadow!=='none'&&c.shadow.includes('rgb'),'Visible luminous border missing '+i);
    assert.ok(c.content.bottom<=c.box.bottom+2,'Text container overflows card bottom '+i);
    assert.ok(c.desc.bottom<=c.box.bottom-10,'Text cut by card bottom '+i+' '+JSON.stringify(c));
    assert.ok(c.desc.right<=c.box.right-8,'Text cut at right border '+i);
    if(size.width>=1100){
     assert.ok(c.title.y>=c.art.bottom-36,'Heading overlaps art subject '+i);
     assert.ok(c.desc.y>=c.art.bottom+(size.width>=1250?7:5),'Description covers photograph '+i);
    }
    assert.ok(c.title.y>=c.box.y&&c.title.bottom<=c.box.bottom-18,'Title clipped '+i);
    assert.ok(c.descPx>=(size.width>=1250?14:13.4),'Card descriptive copy too small '+i);
    assert.ok(c.titlePx>=(size.width>=1250?22:19),'Card title too small '+i);
    assert.ok(c.pseudo==='none'||c.pseudo==='normal'||c.pseudo==='""','No arrow badges');
   }
   if(size.width>=631&&size.width<=1099){
    const third=data.cards[2];
    assert.ok(third.mask.includes('right')||third.mask.includes('90deg'),
      'The zoom/tablet third card must feather its IMAGE HORIZONTALLY');
    assert.ok(third.art.right>third.content.x+48,
      'The single crosshair image must feather UNDER text instead of ending at a hard vertical edge');
    for(let i=0;i<2;i++)assert.ok(data.cards[i].mask.includes('linear-gradient')&&data.cards[i].mask!=='none',
      'First two cards must retain the alpha feather instead of a solid rectangular image');
   }
   if(size.width>=1100){
    for(let i=0;i<2;i++)assert.ok(data.cards[i].box.right<data.cards[i+1].box.x-7,'Cards have no separation');
    assert.ok(data.cards[0].box.height>=(size.width<=1240?210:240),'Cards too shallow for imagery and copy');
    if(size.width===1672)assert.ok(data.cards[0].box.height<325,'Menu card too tall');
   }
   for(const c of data.progressChildren){
    assert.ok(c.bottom<=data.progress.bottom+3,'Progress child below panel');
    assert.ok(c.right<=data.progress.right+3,'Progress child outside panel');
   }
   if(size.width===1672&&size.height===941){
    /* Image-level negative QA: a CSS gradient can exist while still
       painting the near-black slab that was repeatedly reported.
       Sample the actual screenshot below the artwork with live Thai text
       masked out, and reject the old ~25-red-value black footer. */
    const screenshot=await page.screenshot({type:'png',animations:'disabled'});
    const medians=await page.evaluate(async ({base64,cards})=>{
      const img=new Image();
      img.src='data:image/png;base64,'+base64;
      await img.decode();
      const cvs=document.createElement('canvas');
      cvs.width=img.naturalWidth;cvs.height=img.naturalHeight;
      const ctx=cvs.getContext('2d',{willReadFrequently:true});
      ctx.drawImage(img,0,0);
      return cards.map(c=>{
        const x=Math.round(c.box.x+20),width=Math.max(1,Math.round(c.box.width-40));
        const y=Math.round(c.box.bottom-32),height=17;
        const rgba=ctx.getImageData(x,y,width,height).data;
        const red=[];
        for(let i=0;i<rgba.length;i+=4){
          const r=rgba[i],g=rgba[i+1],b=rgba[i+2];
          if(Math.max(r,g,b)<115)red.push(r);
        }
        red.sort((a,b)=>a-b);
        return red[Math.floor(red.length/2)]??0;
      });
    },{base64:screenshot.toString('base64'),cards:data.cards});
    assert.ok(medians.every(red=>red>=36),
      'The art-to-text area is still a nearly-black rectangular slab: '+JSON.stringify(medians));
    console.log('DASHBOARD_CARD_AMBIENT_PAINT_PASS '+medians.join(','));
   }
   fs.writeFileSync(DIR+'/'+size.width+'x'+size.height+'.json',JSON.stringify(data,null,2));
   await page.screenshot({path:DIR+'/'+size.width+'x'+size.height+'.png',fullPage:size.width<=1100});
   if(process.env.VSL_PRINT_PREVIEW==='1'&&
     ((size.width===1672&&(size.height===812||size.height===941))||size.width===960||size.width===768||size.width===390)){
     const jpeg=await page.screenshot({type:'jpeg',quality:47,fullPage:size.width===390,animations:'disabled'});
     console.log('VSL_QA_PREVIEW_'+size.width+'x'+size.height+':'+jpeg.toString('base64'));
   }
   if(size.width===1672&&size.height===941){
    await page.locator('.cin-feature').nth(0).click();
    assert.equal((await page.locator('#crumb').textContent()).trim(),'Find Your Sensitivity','Card click navigates');
    await page.evaluate(()=>go('Dashboard'));
    await page.locator('.cin-feature').nth(1).focus();
    await page.keyboard.press('Enter');
    assert.equal((await page.locator('#crumb').textContent()).trim(),'Aim Training','Keyboard Enter navigates');
   }
   console.log('DESIGN_QA_PASS '+size.width+'x'+size.height+' '+data.cards.map(c=>Math.round(c.box.width)+'x'+Math.round(c.box.height)).join(',')+
      ' title='+data.cards[0].titlePx+' copy='+data.cards[0].descPx+' heroArt='+data.heroArtworkSize);
   await page.close();
  }
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exit(1)});
