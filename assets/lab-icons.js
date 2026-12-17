/* UI polish 01.41: consistent sharp SVG icon language.
   These are original inline line icons; not glyphs from installed fonts.
   No engine/event/score code is changed. */
(function(global){
'use strict';
const D=global.document;
const paths={
 dashboard:'<path d="m3 10 9-7 9 7"/><path d="M5 9.5V21h14V9.5M9 21v-7h6v7"/>',
 sens:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/>',
 aim:'<path d="M12 2v6M12 16v6M2 12h6M16 12h6"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".9" fill="currentColor" stroke="none"/>',
 warmup:'<path d="M12 22c4.1 0 7-2.8 7-7 0-2.7-1.3-5.1-4-7.2-.3 2-1.1 3.1-2.1 3.5C13.4 6.4 11 3.6 8.7 2c.2 4.4-3.6 6.6-3.7 12.6C5 19 8 22 12 22Z"/><path d="M12 22c2.3 0 3.7-1.6 3.7-3.6 0-1.7-.8-3-2.5-4.2-.4 1.3-1.5 2.1-2 2.5-.4-1.4-1.1-2.4-2-3.1-.2 2.3-1 3.4-1 4.9C8.2 20.5 9.7 22 12 22Z"/>',
 crosshair:'<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M12 18v3M8 21h8M12 6.7v2M12 13.4v2M6.7 11h2M15.3 11h2"/><circle cx="12" cy="11" r="1.2" fill="currentColor" stroke="none"/>',
 history:'<path d="M3 20V13h4v7M10 20V8h4v12M17 20V4h4v16M2 21h20" stroke-linejoin="round"/>',
 settings:'<path d="M10.4 2h3.2l.6 2.3 1.7.7 2-.9 2.3 2.3-1 2 .7 1.6 2.1.7v3.3l-2.1.6-.7 1.8 1 2-2.3 2.2-2-.9-1.7.7-.6 2.2h-3.2l-.6-2.2-1.7-.7-2 .9-2.3-2.2 1-2-.7-1.8-2.1-.6v-3.3l2.1-.7.7-1.6-1-2L5.9 4l2 .9 1.7-.7.8-2.2Z"/><circle cx="12" cy="12" r="3.5"/>',
 stopwatch:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6M19 5l2 2"/>',
 edit:'<path d="m4 20 4.4-1 11.1-11.2-3.1-3.1L5.2 15.9 4 20Z"/><path d="m14.8 6.4 3.1 3.1"/>'
};
function svg(name,extra=''){
 return '<svg class="lab-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" '+extra+'>'+paths[name]+'</svg>';
}
function polishNavigation(){
 const nav=D.getElementById('nav');if(!nav)return;
 const lookup={'Dashboard':'dashboard','Find Your Sensitivity':'sens','Aim Training':'aim','Warm-up':'warmup','Crosshair Studio':'crosshair','Progress & History':'history','Settings':'settings'};
 Array.from(nav.querySelectorAll('button')).forEach(button=>{
  const action=button.getAttribute('onclick')||'';
  const route=Object.keys(lookup).find(name=>action.includes("go('"+name+"')"));
  if(!route)return;
  const slot=button.querySelector('.nav-glyph');if(slot)slot.innerHTML=svg(lookup[route]);
 });
}
function polishDashboard(){
 const titles=[
  ['.cin-feature:nth-child(1) h2','sens','Find Your Sens'],
  ['.cin-feature:nth-child(2) h2','aim','Aim Training'],
  ['.cin-feature:nth-child(3) h2','crosshair','Crosshair Studio']
 ];
 for(const [sel,icon,label] of titles){
  const el=D.querySelector(sel);if(el)el.innerHTML=svg(icon)+'<span>'+label+'</span>';
 }
 const head=D.querySelector('.cin-sens-heading>span');if(head)head.innerHTML=svg('sens')+'<span>My Sensitivity</span>';
 const ed=D.querySelector('.cin-sens-edit');if(ed)ed.innerHTML=svg('edit');
 const foot=D.querySelector('.cin-progress-intro h2');if(foot)foot.innerHTML=svg('history')+'<span>Progress &amp; History</span>';
 const cta=D.querySelector('.cin-cta');if(cta){
  const first=cta.querySelector('span');if(first)first.innerHTML=svg('sens');
 }
}
function polishFinder(){
 const title=D.querySelector('.finder-title .finder-icon');if(title)title.innerHTML=svg('sens');
 const panelTitle=D.querySelector('.finder-panel h2');if(panelTitle)panelTitle.classList.add('lab-ui-heading');
}
function apply(page){polishNavigation();if(page==='Dashboard')polishDashboard();if(page==='Find Your Sensitivity')polishFinder();}
global.LabIcons={apply,svg};
})(window);
