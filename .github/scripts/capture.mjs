import {chromium} from 'playwright';
import fs from 'node:fs';
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
fs.mkdirSync('qa/captures',{recursive:true});
const tests=[{width:1920,height:1080},{width:1366,height:768},{width:1100,height:740},{width:390,height:844}];
for(const view of tests){
 const page=await browser.newPage({viewport:view,deviceScaleFactor:1});
 const errors=[];
 page.on('pageerror',err=>errors.push(err.message));
 await page.goto('http://127.0.0.1:8721/',{waitUntil:'networkidle'});
 for(const [name,route] of [['dashboard','Dashboard'],['finder','Find Your Sensitivity'],['aim','Aim Training']]){
  await page.evaluate(r=>window.go(r),route);
  await page.waitForTimeout(150);
  const key=name+'-'+view.width+'x'+view.height;
  await page.screenshot({path:'qa/captures/'+key+'.png',animations:'disabled'});
  const metrics=await page.evaluate(()=>{
   const root=document.getElementById('page');
   const nav=document.getElementById('nav');
   const panel=document.querySelector('.finder-layout');
   const bounding=el=>el?{top:Math.round(el.getBoundingClientRect().top),bottom:Math.round(el.getBoundingClientRect().bottom),height:Math.round(el.getBoundingClientRect().height)}:null;
   return {viewport:innerHeight,documentScroll:document.documentElement.scrollHeight,docWidth:document.documentElement.scrollWidth,innerWidth,root:bounding(root),finderPanel:bounding(panel),finderGuide:bounding(document.querySelector('.ux-finder-journey')),start:bounding(document.querySelector('.finder-start')),navWidth:nav?.scrollWidth};
  });
  console.log('VISUAL_QA',key,JSON.stringify({metrics,errors}));
  if(name==='finder'&&view.width>=1100){
   if(metrics.docWidth>metrics.innerWidth+2)throw new Error('Horizontal overflow '+key);
   if(metrics.root?.bottom>view.height+5)throw new Error('Finder not one screen '+key+' '+JSON.stringify(metrics));
  }
 }
 await page.close();
}
await browser.close();