/* QA legacy art compatibility: assets/card-find-sens-hq.webp assets/card-aim-training-hq.webp assets/card-crosshair-studio-hq.webp */
/* VALO // SENS LAB V2 | Cinematic UI & original, interactive 3D weapon geometry.
 * Models are built from polygons in XYZ and projected with perspective onto
 * 2D canvas (dependency-free software renderer). NOT borrowed VALORANT assets.
 * This file never modifies mouse input, hitboxes, scores, or sensitivity math.
 */
(function(global){
'use strict';
const D=global.document, modelCache={}, state={kind:'ghost',preview:null,ingame:null,run:null,settings:null,loop:0,last:0,yaw:-.25,pitch:.12,dragging:false,dragX:0,dragY:0,kickAt:0};
const prefersReduced=()=>global.matchMedia&&global.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
function safeNum(n,fallback){n=Number(n);return Number.isFinite(n)?n:fallback}
function sessions(history){return Array.isArray(history)?history.filter(x=>x&&typeof x==='object'&&!x.partial):[]}
function historyGraph(history){
 const data=sessions(history).filter(x=>safeNum(x.shots,0)>0).slice(0,11).reverse();
 const lines=[20,40,60,80,100].map(v=>'<path d="M27 '+(106-v*.84)+' H333" stroke="#b49bce" stroke-opacity=".17" stroke-dasharray="3 4"/><text x="1" y="'+(110-v*.84)+'" fill="#a99cc3" font-size="10">'+v+'</text>').join('');
 if(!data.length)return '<svg class="cin-history-chart" role="img" aria-label="No training history yet" viewBox="0 0 345 118"><defs><linearGradient id="cinGraphBlank"><stop stop-color="#b87cff" stop-opacity=".12"/><stop offset="1" stop-color="#b87cff" stop-opacity="0"/></linearGradient></defs>'+lines+'<path d="M27 106H333" stroke="#bba4ea" stroke-opacity=".35"/><text x="174" y="66" text-anchor="middle" fill="#d8c0ef" font-size="12">NO SESSION DATA YET</text></svg>';
 const pts=data.map((v,i)=>{const accuracy=clamp(safeNum(v.hits,0)/Math.max(1,safeNum(v.shots,1))*100,0,100);return {x:29+i*302/Math.max(1,data.length-1),y:106-accuracy*.84,value:accuracy}});
 const poly=pts.map((p,i)=>(i?'L':'M')+p.x.toFixed(1)+' '+p.y.toFixed(1)).join(' ');
 const area=poly+'L'+pts[pts.length-1].x.toFixed(1)+' 106L'+pts[0].x.toFixed(1)+' 106Z';
 return '<svg class="cin-history-chart" role="img" aria-label="Actual accuracy percentage from recent training sessions" viewBox="0 0 345 118"><defs><linearGradient id="cinGraphFill" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#bd74ff" stop-opacity=".40"/><stop offset="1" stop-color="#bd74ff" stop-opacity="0"/></linearGradient></defs>'+lines+'<path d="'+area+'" fill="url(#cinGraphFill)"/><path d="'+poly+'" fill="none" stroke="#cc9dff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'+pts.map(p=>'<circle cx="'+p.x.toFixed(1)+'" cy="'+p.y.toFixed(1)+'" r="3" fill="#e7c8ff" stroke="#a16bf0" stroke-width="1.5"/>').join('')+'<text x="332" y="14" fill="#d8afff" text-anchor="end" font-size="12">'+pts[pts.length-1].value.toFixed(1)+'%</text></svg>';
}
function dashboard(settings,history){
 const entries=sessions(history), most=entries[0], dpi=clamp(safeNum(settings.dpi,800),0,32000), sens=clamp(safeNum(settings.sens,.32),.001,10);
 const record=most&&safeNum(most.shots,0)>0?most:null;
 const accuracy=record?(100*safeNum(record.hits,0)/Math.max(1,safeNum(record.shots,0))).toFixed(1)+'%':'—';
 const count=entries.length;
 const total=entries.reduce((v,s)=>v+Math.max(0,safeNum(s.seconds,0)),0);
 const time=total?Math.floor(total/3600)+'h '+Math.floor(total%3600/60)+'m':'—';
 const last=most?'Last: '+String(most.mode||'Practice').replace(/[&<>"']/g,''):'Start your first test to see your progress';
 return '<div class="cin-dashboard">'+
 '<section class="cin-hero" aria-label="VALORANT SENS LAB dashboard">'+
 '<img class="cin-hero-reyna" src="assets/dashboard-reyna-portrait-0146.webp" onerror="this.onerror=null;this.src=&quot;https://media.valorant-api.com/agents/a3bfb853-43b2-7238-a4f1-ad90e9e46bcc/fullportrait.png&quot;" alt="" aria-hidden="true" decoding="async">'+
 '<div class="cin-hero-copy"><div class="cin-kicker">VALORANT SENS LAB &nbsp;//&nbsp; V2</div>'+
 '<h1>Dashboard</h1><div class="red-hero-subtitle">VALORANT SENSITIVITY LAB</div>'+
 '<p>แพลตฟอร์มทดสอบและวิเคราะห์ Sens สำหรับ VALORANT ช่วยให้คุณค้นหาเซ็นที่เหมาะสม พัฒนาการเล็ง และยกระดับการเล่น</p>'+
 '<button class="primary cin-cta" type="button" onclick="go(\'Find Your Sensitivity\')"><span aria-hidden="true">◎</span> Find Your Sensitivity <span aria-hidden="true">→</span></button>'+
 '</div><div class="cin-sens-panel"><div class="cin-sens-heading"><span>⌖ &nbsp;My Sensitivity</span><button class="cin-sens-edit" type="button" title="Edit sensitivity" aria-label="Edit sensitivity" onclick="go(\'Settings\')">✎</button></div>'+
 '<strong class="cin-sens-value">'+sens.toFixed(3)+'</strong><span class="cin-sens-sub">In-Game Sensitivity</span><div class="cin-sens-stats"><span><strong>'+Math.round(dpi)+'</strong> DPI</span><span><strong>'+Math.round(dpi*sens)+'</strong> eDPI</span></div></div></section>'+
 '<section class="cin-feature-grid" aria-label="Featured training tools">'+
 '<a class="cin-feature" href="#find-your-sensitivity" onclick="go(\'Find Your Sensitivity\');return false;" aria-label="Open Find Your Sensitivity"><div class="cin-feature-art"><img src="assets/dashboard-sens-art-0146.svg" onerror="if(!this.dataset.fallback){this.dataset.fallback=1;this.src=&quot;assets/card-sens-analytics-red.webp&quot;}else{this.onerror=null;this.src=&quot;assets/card-find-sens.webp&quot;}" loading="lazy" alt="Unique red sensitivity analysis and mouse settings artwork"></div><div class="cin-feature-content"><h2>◎ &nbsp;Find Your Sens</h2><p>ทดสอบและวิเคราะห์ Sens ด้วย Quick, Beginner และ Advanced Test เพื่อค้นหาค่าที่เหมาะสม</p></div></a>'+
 '<a class="cin-feature" href="#aim-training" onclick="go(\'Aim Training\');return false;" aria-label="Open Aim Training"><div class="cin-feature-art"><img src="assets/dashboard-aim-art-0146.svg" onerror="if(!this.dataset.fallback){this.dataset.fallback=1;this.src=&quot;assets/card-aim-range-red.webp&quot;}else{this.onerror=null;this.src=&quot;assets/card-aim-training.webp&quot;}" loading="lazy" alt="Unique red FPS target range and practice graphic"></div><div class="cin-feature-content"><h2>⌖ &nbsp;Aim Training</h2><p>ฝึกการเล็ง 5 รูปแบบ: Flick, Micro, Tracking, Switching และ Moving Switching ในสนามฝึกเสมือนจริง</p></div></a>'+
 '<a class="cin-feature" href="#crosshair-studio" onclick="go(\'Crosshair Studio\');return false;" aria-label="Open Crosshair Studio"><div class="cin-feature-art"><img src="assets/dashboard-crosshair-art-0146.svg" onerror="if(!this.dataset.fallback){this.dataset.fallback=1;this.src=&quot;assets/card-crosshair-red.webp&quot;}else{this.onerror=null;this.src=&quot;assets/card-crosshair-studio.webp&quot;}" loading="lazy" alt="Unique red crosshair design monitor artwork"></div><div class="cin-feature-content"><h2>⌖ &nbsp;Crosshair Studio</h2><p>ปรับสี ความหนา ความยาว และจุดกลางของ Crosshair พร้อมดูผลแบบเรียลไทม์</p></div></a>'+
 '</section>'+
 '<section class="cin-progress"><div class="cin-progress-intro"><h2>▥ &nbsp;Progress &amp; History</h2><p>ติดตามพัฒนาการจากการฝึกซ้อมและดูสถิติย้อนหลังอย่างละเอียด</p></div>'+
 historyGraph(history)+'<div class="cin-metrics">'+
 '<div class="cin-metric"><small>⌖ &nbsp;Accuracy</small><strong>'+accuracy+'</strong><span>'+last+'</span></div>'+
 '<div class="cin-metric"><small>◎ &nbsp;Sessions</small><strong>'+count+'</strong><span>Completed sessions</span></div>'+
 '<div class="cin-metric"><small>▷ &nbsp;Training Time</small><strong>'+time+'</strong><span>Saved local history</span></div>'+
 '</div><button type="button" class="cin-history-button" onclick="go(\'Progress & History\')">View Full History →</button></section></div>';
}
function enhanceNav(page){
 const nav=D.getElementById('nav');if(!nav)return;
 const routes=['Dashboard','Find Your Sensitivity','Aim Training','Warm-up','Crosshair Studio','Progress & History','Settings'];
 const labels={'Dashboard':'Dashboard','Find Your Sensitivity':'Find Your Sensitivity','Aim Training':'Aim Training','Warm-up':'Warm-up','Crosshair Studio':'Crosshair Studio','Progress & History':'Progress & History','Settings':'Settings'};
 const glyphs={'Dashboard':'⌂','Find Your Sensitivity':'◎','Aim Training':'⌖','Warm-up':'♧','Crosshair Studio':'✣','Progress & History':'▥','Settings':'⚙'};
 const buttons=Array.from(nav.querySelectorAll('button'));
 if(!buttons.some(b=>(b.getAttribute('onclick')||'').includes("Crosshair Studio"))){
  const btn=D.createElement('button');btn.type='button';btn.setAttribute('data-cin-extra','true');
  btn.setAttribute('onclick',"go('Crosshair Studio')");nav.appendChild(btn);buttons.push(btn);
 }
 buttons.forEach(b=>{
  const action=b.getAttribute('onclick')||'';
  const route=routes.find(s=>action.includes("go('"+s+"')"));if(!route)return;
  b.style.order=String(routes.indexOf(route));b.classList.toggle('active',page===route);
  b.innerHTML='<span class="nav-glyph" aria-hidden="true">'+glyphs[route]+'</span><span'+(route==='Settings'?' data-cin-separator':'')+'>'+labels[route]+'</span>';
 });
}
function decorate(page,settings,history){
 enhanceNav(page);
 if(page!=='Dashboard'){state.preview=null;return}
 const el=D.getElementById('page');if(!el)return;
 el.innerHTML=dashboard(settings,history);
 state.preview=D.getElementById('cin-weapon-preview');setupPreview();
}
function box(parts,x,y,z,w,h,d,color,angle){
 const v=[[-w/2,-h/2,-d/2],[w/2,-h/2,-d/2],[w/2,h/2,-d/2],[-w/2,h/2,-d/2],[-w/2,-h/2,d/2],[w/2,-h/2,d/2],[w/2,h/2,d/2],[-w/2,h/2,d/2]];
 const a=angle||0,ca=Math.cos(a),sa=Math.sin(a);
 const verts=v.map(p=>[x+p[0]*ca-p[1]*sa,y+p[0]*sa+p[1]*ca,z+p[2]]);
 parts.push({v:verts,faces:[[0,3,2,1],[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[0,4,7,3]],color:color});
}
function cylinderX(parts,x,y,z,length,r,color,count){
 const v=[],n=count||10;for(const end of [-1,1])for(let i=0;i<n;i++){const t=i*2*Math.PI/n;v.push([x+end*length/2,y+Math.cos(t)*r,z+Math.sin(t)*r])}
 const faces=[];faces.push(Array.from({length:n},(_,i)=>n-1-i));faces.push(Array.from({length:n},(_,i)=>i+n));
 for(let i=0;i<n;i++){let j=(i+1)%n;faces.push([i,j,j+n,i+n])}
 parts.push({v,faces,color});
}
function geometry(kind){
 if(modelCache[kind])return modelCache[kind];const p=[];
 const dark='#202538',iron='#606a85',light='#a9a8bb',purple='#9563f2',chrome='#c0b9d9',glove='#343655',sleeve='#4b527e',skin='#ae8494';
 if(kind==='ghost'){
  box(p,-.28,.45,0,2.55,.37,.58,iron);box(p,-.33,.68,-.005,2.50,.16,.55,light);
  box(p,-.20,.26,0,2.65,.19,.56,dark);
  box(p,-.8,.45,.30,.65,.16,.10,purple);box(p,-.1,.48,.30,.85,.09,.08,chrome);
  cylinderX(p,-2.08,.45,0,1.48,.155,dark,12);cylinderX(p,-2.81,.45,0,.13,.17,chrome);
  cylinderX(p,-2.9,.45,0,.06,.095,'#0a1124');
  box(p,1.05,-.34,.02,.62,1.37,.54,dark,-.28);box(p,1.20,-.56,.31,.47,.77,.08,iron,-.28);
  box(p,1.32,-.95,.03,.65,.16,.56,light,-.28);
  box(p,.56,-.13,0,.68,.15,.26,chrome);
  box(p,.42,-.41,0,.16,.38,.15,iron,-.10);box(p,.77,-.55,0,.60,.10,.16,iron);
  box(p,-.98,.78,0,.20,.13,.27,chrome);box(p,.76,.82,0,.18,.16,.24,chrome);
  box(p,-.22,.46,-.32,.44,.14,.06,purple);
  box(p,1.11,-.68,.49,.62,.61,.42,glove,-.25);
  box(p,1.38,-1.29,.54,.76,.66,.66,sleeve,-.21);
  box(p,1.58,-1.74,.56,1.05,.54,.75,glove,.10);
 }else{
  box(p,0,.45,0,3.50,.49,.66,iron);box(p,-.2,.71,0,2.84,.15,.61,light);
  box(p,-.46,.22,.35,1.32,.17,.08,purple);
  box(p,.42,.28,.34,.66,.16,.10,chrome);
  box(p,1.73,.36,0,1.0,.28,.39,dark);box(p,2.40,.34,0,.68,.19,.57,light);
  box(p,2.67,.10,0,.24,.62,.61,dark);box(p,2.60,-.13,0,.47,.18,.60,iron);
  cylinderX(p,-2.42,.45,0,1.62,.13,dark,12);cylinderX(p,-3.30,.45,0,.65,.23,iron,12);
  cylinderX(p,-3.62,.45,0,.07,.15,light,12);
  box(p,-1.45,.73,0,2.28,.12,.55,dark);box(p,-.84,.98,0,.59,.16,.36,light);
  box(p,-.68,1.10,0,.17,.22,.22,purple);
  box(p,.35,-.45,0,.52,1.18,.48,dark,-.22);box(p,.52,-1.01,0,.59,.17,.52,iron,-.22);
  box(p,-.33,-.52,0,.55,1.10,.42,iron,-.23);box(p,-.46,-1.03,0,.73,.15,.43,dark,-.23);
  box(p,-1.55,-.22,0,.25,.60,.43,dark);
  box(p,.78,-.20,0,.65,.16,.33,light);box(p,.73,-.54,0,.13,.45,.14,iron);
  box(p,1.30,.48,.36,.62,.19,.1,purple);
  // right hand around pistol grip / trigger
  box(p,.48,-.75,.50,.74,.57,.64,glove,-.20);
  box(p,1.05,-1.22,.62,1.0,.63,.74,sleeve,.24);
  box(p,1.63,-1.61,.65,.96,.62,.78,glove,.30);
  // support hand under forward receiver
  box(p,-1.43,-.18,.49,.78,.45,.61,skin,.12);
  box(p,-1.05,-.30,.63,.72,.45,.6,glove,-.19);
  box(p,-.42,-1.00,.79,.66,1.16,.73,sleeve,-.28);
 }
 return modelCache[kind]=p;
}
function rotation(point,yaw,pitch){
 const x=point[0],y=point[1],z=point[2],sy=Math.sin(yaw),cy=Math.cos(yaw),sx=Math.sin(pitch),cx=Math.cos(pitch);
 const a=x*cy+z*sy,b=-x*sy+z*cy;return [a,y*cx-b*sx,y*sx+b*cx];
}
function normal(a,b,c){const u=b.map((v,i)=>v-a[i]),v=c.map((n,i)=>n-a[i]);const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const size=Math.hypot(...n)||1;return n.map(v=>v/size)}
function tint(hex,k){const nums=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)||0);return 'rgb('+nums.map(v=>clamp(Math.round(v*k),0,255)).join(',')+')'}
function sizeCanvas(cv){
 const r=cv.getBoundingClientRect();if(!r.width||!r.height)return null;
 const ratio=Math.min(global.devicePixelRatio||1,2),w=Math.round(r.width*ratio),h=Math.round(r.height*ratio);
 if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 return {w,h};
}
function renderModel(cv,kind,opts){
 if(!cv||!cv.isConnected)return;const area=sizeCanvas(cv);if(!area)return;
 const ctx=cv.getContext('2d');if(!ctx)return;
 const {w,h}=area,centerX=w*(opts.ingame?.59:.54),centerY=h*(opts.ingame?.56:.53);
 ctx.clearRect(0,0,w,h);
 const unit=Math.min(w/(kind==='phantom'?7.6:5.65),h/(opts.ingame?5.15:3.5));
 const distance=kind==='phantom'?11:8.7,originY=kind==='phantom'?.2:.3;
 const yaw=opts.yaw,pitch=opts.pitch;
 if(!opts.ingame){
  const glow=ctx.createRadialGradient(w*.59,h*.76,4,w*.59,h*.76,w*.49);
  glow.addColorStop(0,'rgba(199,100,251,.24)');glow.addColorStop(1,'rgba(199,100,251,0)');
  ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
 }
 const kick=opts.kick||0, polys=[];
 for(const part of geometry(kind)){
  const v=part.v.map(p=>rotation([p[0]+(opts.ingame?.10:0),p[1]-originY-kick*.20,p[2]],yaw,pitch));
  for(const face of part.faces){
   const coords=face.map(i=>v[i]);
   const n=normal(coords[0],coords[1],coords[2]);
   const lit=clamp(.54+Math.abs(n[2])*.31+n[1]*.14-n[0]*.07,.30,1.02);
   const shade=tint(part.color,lit);
   const projected=coords.map(q=>{const f=distance/Math.max(4,distance-q[2]);return [centerX+q[0]*unit*f,centerY-q[1]*unit*f]});
   const z=coords.reduce((s,q)=>s+q[2],0)/coords.length;
   polys.push({pts:projected,z,color:shade});
  }
 }
 polys.sort((a,b)=>a.z-b.z);
 ctx.lineJoin='round';
 for(const f of polys){
  ctx.beginPath();f.pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();
  ctx.fillStyle=f.color;ctx.fill();ctx.strokeStyle='rgba(225,208,255,.115)';ctx.lineWidth=Math.max(.7,w/900);ctx.stroke();
 }
 if(!opts.ingame){ctx.fillStyle='rgba(255,255,255,.22)';ctx.font=Math.max(10,w*.022)+'px sans-serif';ctx.textAlign='right';ctx.fillText('ORIGINAL 3D GEOMETRY',w-12,h-11)}
}
function setWeapon(kind){
 if(kind!=='ghost'&&kind!=='phantom')return;state.kind=kind;
 const tabs=D.querySelectorAll('[data-cin-weapon]');tabs.forEach(b=>{const yes=b.getAttribute('data-cin-weapon')===kind;b.classList.toggle('active',yes);b.setAttribute('aria-pressed',yes?'true':'false')});
 const label=D.getElementById('cin-weapon-label');if(label)label.innerHTML=kind.toUpperCase()+'<small>3D '+(kind==='ghost'?'SIDEARM':'RIFLE')+'</small>';
 if(state.preview)renderModel(state.preview,kind,{yaw:state.yaw,pitch:state.pitch,ingame:false});
}
function setupPreview(){
 const cv=state.preview;if(!cv)return;
 D.querySelectorAll('[data-cin-weapon]').forEach(b=>b.addEventListener('click',()=>setWeapon(b.getAttribute('data-cin-weapon'))));
 cv.addEventListener('pointerdown',e=>{state.dragging=true;state.dragX=e.clientX;state.dragY=e.clientY;cv.setPointerCapture&&cv.setPointerCapture(e.pointerId)});
 cv.addEventListener('pointermove',e=>{if(!state.dragging)return;state.yaw+=clamp((e.clientX-state.dragX)*.009,-.36,.36);state.pitch=clamp(state.pitch+(e.clientY-state.dragY)*.005,-.42,.55);state.dragX=e.clientX;state.dragY=e.clientY});
 const end=()=>{state.dragging=false};cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
 setWeapon(state.kind);ensureLoop();
}
function ensureLoop(){
 if(state.loop)return;
 const frame=now=>{
  state.loop=0;
  if(!state.preview&&!state.ingame)return;
  if(now-state.last>=30){
   state.last=now;
   if(state.preview&&state.preview.isConnected){
    const idle=prefersReduced()||state.dragging?0:Math.sin(now*.0005)*.07;
    renderModel(state.preview,state.kind,{yaw:state.yaw+idle,pitch:state.pitch,ingame:false});
   }
   if(state.ingame&&state.ingame.style.display!=='none'&&state.run){
    const k=clamp(1-(now-state.kickAt)/115,0,1);
    const isRifle=state.ingame.classList.contains('phantom');
    renderModel(state.ingame,isRifle?'phantom':'ghost',{yaw:-.56+Math.sin(now*.0013)*.012,pitch:.14,ingame:true,kick:k});
   }
  }
  state.loop=global.requestAnimationFrame(frame);
 };
 state.loop=global.requestAnimationFrame(frame);
}
function updateInGameWeapon(run,settings){
 // The placeholder procedural models did not meet the project's visual quality bar.
 // Hide cosmetic weapons without touching target hitboxes, scores, mouse input or aim tests.
 state.run=null;
 const arena=D.getElementById('arena');if(arena)arena.classList.remove('cin-procedural-on');
 if(state.ingame)state.ingame.style.display='none';
}
function weaponKick(){state.kickAt=global.performance&&global.performance.now?global.performance.now():Date.now()}
global.CinematicV2={decorate,updateInGameWeapon,weaponKick,setWeapon,renderModel,historyGraph};
})(window);
