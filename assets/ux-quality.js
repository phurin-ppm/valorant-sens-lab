/* Build 01.40 visual experience: modifies only the rendered DOM, never input,
 * sensitivity selection, telemetry or canvas hit detection. */
(function(global){
'use strict';
const doc=global.document;
const names=['Center Flick','Micro Precision','Smooth Tracking','Hold Switching','Moving Switching · X'];
const kinds=['FLICK','MICRO','TRACKING','SWITCHING','MOVING X'];
const tags=['SNAP ACQUISITION','FINE CORRECTION','CONTINUOUS CONTROL','TARGET TRANSITIONS','MOVING TARGETS'];
const colors=['#f8a3d8','#83dbff','#e0a4ff','#ffc4a3','#a8b1ff'];
function target(x,y,r,c,id){
return '<g><circle cx="'+x+'" cy="'+y+'" r="'+(r*2.7)+'" fill="url(#'+id+'-glow)" opacity=".4"/><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#241b39" stroke="'+c+'" stroke-width="3"/><circle cx="'+x+'" cy="'+y+'" r="'+r*.61+'" fill="none" stroke="'+c+'" stroke-width="2" opacity=".82"/><circle cx="'+x+'" cy="'+y+'" r="5" fill="'+c+'"/><path d="M'+(x-r-10)+' '+y+'h14 M'+(x+r-4)+' '+y+'h14 M'+x+' '+(y-r-10)+'v14 M'+x+' '+(y+r-4)+'v14" stroke="'+c+'" stroke-width="2"/></g>';
}
function drillSvg(i){
const c=colors[i],id='uxdrill'+i;
const defs='<defs><linearGradient id="'+id+'-bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#10152f"/><stop offset=".6" stop-color="'+['#402047','#193852','#35214e','#3c2b46','#232253'][i]+'"/><stop offset="1" stop-color="#12152c"/></linearGradient><radialGradient id="'+id+'-glow"><stop stop-color="'+c+'" stop-opacity=".75"/><stop offset="1" stop-color="'+c+'" stop-opacity="0"/></radialGradient></defs>';
const room='<rect width="900" height="350" fill="url(#'+id+'-bg)"/><path d="M0 238 178 179 722 179 900 238V350H0Z" fill="#2a2b4b" opacity=".57"/><path d="M0 70 178 151v120L0 227ZM900 70 722 151v120l178-44Z" fill="#111b35" opacity=".82"/><g stroke="'+c+'" stroke-width="1.5" opacity=".16"><path d="M0 70 178 151h544l178-81M178 151v120M722 151v120M0 302h900 M450 179 62 350M450 179 248 350M450 179v171M450 179 660 350M450 179 835 350"/></g><path d="M180 155h540" stroke="'+c+'" stroke-opacity=".3" stroke-width="3"/>';
let overlay='';
if(i===0)overlay='<path d="M450 133Q341 145 266 222M450 133Q570 153 672 222" stroke="#efb2e7" stroke-width="4" stroke-dasharray="12 11" fill="none"/>'+target(450,129,34,c,id)+target(259,217,23,'#ff738f',id)+target(676,219,23,'#ff738f',id)+'<circle cx="450" cy="129" r="57" fill="none" stroke="#ffbaf5" stroke-width="2" stroke-dasharray="7 11"/>';
if(i===1)overlay='<circle cx="447" cy="180" r="113" stroke="#99d6ff" stroke-opacity=".6" stroke-width="3" fill="none"/><circle cx="447" cy="180" r="83" stroke="#94d6ff" stroke-dasharray="5 10" stroke-width="2" fill="none"/>'+target(471,167,13,c,id)+'<path d="M399 209 471 167" stroke="#e2a2ff" stroke-width="3" stroke-dasharray="5 7"/><circle cx="399" cy="209" r="7" fill="#e3a2ff"/><g stroke="#82defb" stroke-width="2" opacity=".55"><path d="M445 34v90M445 230v90M260 180h108M530 180h107M620 75v174M602 95h35M602 145h35M602 195h35"/></g>';
if(i===2)overlay='<path d="M75 245C200 75 290 85 365 192S553 290 672 155 811 136 852 175" fill="none" stroke="#9deafa" stroke-width="10" opacity=".23"/><path d="M75 245C200 75 290 85 365 192S553 290 672 155 811 136 852 175" fill="none" stroke="#edbeff" stroke-width="4" stroke-dasharray="11 10"/>'+target(627,199,32,c,id)+'<path d="M698 160l24-31m-19 2h19v19" fill="none" stroke="#9bf5ef" stroke-width="5"/>';
if(i===3)overlay='<path d="M253 224 450 134 660 225" stroke="#ffc6a3" stroke-width="3" stroke-dasharray="8 12" fill="none"/>'+target(250,217,27,'#ffa7df',id)+target(450,129,35,c,id)+target(670,218,27,'#ffa7df',id)+'<g stroke="#7dffdd" stroke-width="7" stroke-linecap="round"><path d="M213 168h74M410 65h89M634 167h73"/></g>';
if(i===4)overlay='<path d="M54 160h788M54 264h788" stroke="#d4c1ff" stroke-opacity=".3" stroke-width="2" stroke-dasharray="9 11"/>'+target(206,220,28,'#b5a0ff',id)+target(462,117,34,'#ffa3eb',id)+target(706,214,27,'#89dfff',id)+'<g stroke="#c4b6ff" stroke-width="5" fill="none"><path d="M140 282h112m-24-12 24 12-24 12M398 64h118m-24-12 24 12-24 12M643 282h115m-24-12 24 12-24 12"/></g><g stroke="#80f3cf" stroke-width="6" stroke-linecap="round"><path d="M171 167h79M420 59h89M669 170h78"/></g>';
return '<svg class="ux-drill-svg" viewBox="0 0 900 350" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+defs+room+overlay+'<path d="M0 348H900" stroke="'+c+'" stroke-width="4" opacity=".42"/></svg>';
}
function decorateDrills(){
const cards=Array.from(doc.querySelectorAll('.training-drills .visual-card'));
if(cards.length!==5)return;
cards.forEach((card,i)=>{
card.classList.add('ux-drill-card','ux-drill-'+i);
const old=card.querySelector('.ui-art');
if(old){const art=doc.createElement('div');art.className='ux-drill-art';art.setAttribute('role','img');art.setAttribute('aria-label',names[i]+' training preview');art.innerHTML=drillSvg(i);old.replaceWith(art);}
const body=card.querySelector('.visual-body');
if(body){const tag=doc.createElement('small');tag.className='ux-drill-trait';tag.textContent=tags[i];body.insertBefore(tag,body.firstChild);}
const title=card.querySelector('.visual-body h3');
if(title)title.innerHTML='<span class="ux-drill-tag">'+kinds[i]+'</span><span>0'+(i+1)+' · '+names[i]+'</span>';
});
const intro=doc.querySelector('.training-intro p');if(intro)intro.textContent='ฝึกทักษะการเล็ง 5 รูปแบบที่ต่างกัน · โหมดละ 60 วินาที · ไม่แสดงปืนตกแต่งเพื่อให้มองเห็นเป้าชัดเจน';
const notes=Array.from(doc.querySelectorAll('#page>p.muted'));
const old=notes.find(x=>x.textContent.includes('ภาพอาวุธมุมมอง FPS'));
if(old)old.textContent='ใช้เมาส์กับ Pointer Lock ในสนามฝึก · บันทึกผลในเครื่อง · โมเดลปืนที่ยังไม่สมจริงถูกซ่อนไว้';
}
function decorateFinder(){
const root=doc.getElementById('page');if(!root||root.querySelector('.ux-finder-journey'))return;
const guide=doc.createElement('section');guide.className='ux-finder-journey';
guide.innerHTML='<div class="ux-finder-intro"><div><span class="ux-overline">THE METHOD · FOUR CORE SKILLS</span><h2>รู้ก่อนเริ่มทดสอบว่าเราวัดอะไร</h2><p>ระบบนี้เปรียบเทียบการเล็งของคุณระหว่างค่า Sens หลายค่า โดยใช้เงื่อนไขทดสอบที่ใกล้เคียงกัน ไม่ใช่การสุ่มตัวเลขหรือประเมินจาก eDPI เพียงอย่างเดียว</p><div class="ux-skill-chips"><span>Flick</span><span>Micro</span><span>Tracking</span><span>Switching</span></div></div><div class="ux-finder-visual" aria-hidden="true"><div class="ux-visual-orbit orbit-a"></div><div class="ux-visual-orbit orbit-b"></div><div class="ux-visual-target t1"></div><div class="ux-visual-target t2"></div><div class="ux-visual-target t3"></div><div class="ux-visual-reticle"><i></i></div><span class="ux-visual-label">MEASURE · COMPARE · REFINE</span></div></div>'+
'<div class="ux-finder-stages"><article><b>01</b><strong>Set up</strong><p>กำหนด DPI และ Sens ให้ตรงกับที่ใช้จริง</p></article><article><b>02</b><strong>Run drills</strong><p>ทดสอบ Flick, Micro, Tracking และ Switching</p></article><article><b>03</b><strong>Review evidence</strong><p>ตรวจความแม่นยำ ความนิ่ง และความสม่ำเสมอ</p></article><article><b>04</b><strong>Choose next step</strong><p>แสดงผลพร้อมข้อจำกัดและความไม่แน่นอน</p></article></div>'+
'<p class="ux-finder-disclaimer">ผลทดสอบยังเป็นข้อมูลทดลอง ไม่ใช่การรับรองว่า Sens ที่แนะนำจะดีที่สุดใน VALORANT จนกว่าจะผ่านการตรวจสอบกับเกมจริง</p>';
const note=root.querySelector('.finder-note');if(note)note.insertAdjacentElement('afterend',guide);else root.appendChild(guide);
Array.from(root.querySelectorAll('.finder-choice')).forEach((button,i)=>{const icon=doc.createElement('span');icon.className='ux-mode-icon';icon.setAttribute('aria-hidden','true');icon.textContent=['◷','◈','✦'][i];button.prepend(icon);const caption=doc.createElement('span');caption.className='ux-mode-caption';caption.textContent=['FAST SCREENING','FIRST-TIME USERS','DEEP COMPARISON'][i];button.appendChild(caption);});
}
function decorateDashboard(){
const cards=doc.querySelector('.cin-feature-grid');if(cards)cards.setAttribute('aria-label','Click anywhere on a card to open that tool');
const button=doc.querySelector('.cin-cta');
if(button){const spans=button.querySelectorAll('span');const last=spans[spans.length-1];if(last&&last.textContent.trim()==='→')last.remove();}
}
function ensureMobileMenu(){
 const header=doc.getElementById('site-header');
 if(!header)return;
 let control=doc.getElementById('ux-mobile-menu');
 if(!control){
  control=doc.createElement('button');control.id='ux-mobile-menu';control.type='button';control.className='ux-mobile-menu';
  control.textContent='☰  เมนู';control.setAttribute('aria-controls','nav');control.setAttribute('aria-expanded','false');
  const brand=header.querySelector('.site-brand');
  if(brand&&brand.nextSibling)header.insertBefore(control,brand.nextSibling);else header.appendChild(control);
  control.addEventListener('click',()=>{const open=header.classList.toggle('ux-nav-open');control.setAttribute('aria-expanded',String(open));});
 }
 header.classList.remove('ux-nav-open');control.setAttribute('aria-expanded','false');
}
global.UxQuality={decorate(page){ensureMobileMenu();if(page==='Aim Training')decorateDrills();if(page==='Find Your Sensitivity')decorateFinder();if(page==='Dashboard')decorateDashboard();},drillSvg};
})(window);
