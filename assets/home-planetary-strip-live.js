(()=>{"use strict";if(window.__AV_HOME_PLANET_STRIP_LIVE__)return;window.__AV_HOME_PLANET_STRIP_LIVE__=1;const SIGNS=[["Berbec","♈"],["Taur","♉"],["Gemeni","♊"],["Rac","♋"],["Leu","♌"],["Fecioară","♍"],["Balanță","♎"],["Scorpion","♏"],["Săgetător","♐"],["Capricorn","♑"],["Vărsător","♒"],["Pești","♓"]],BODIES=[["Sun","Soare","☉"],["Moon","Lună","☽"],["Mercury","Mercur","☿"],["Venus","Venus","♀"],["Mars","Marte","♂"],["Jupiter","Jupiter","♃"],["Saturn","Saturn","♄"],["Uranus","Uranus","♅"],["Neptune","Neptun","♆"],["Pluto","Pluto","♇"]],norm=x=>(x%360+360)%360;function lon(body,date){return norm(Astronomy.Ecliptic(Astronomy.GeoVector(body,date,true)).elon)}function angles(date){if(typeof Astronomy.SiderealTime!=='function'||typeof Astronomy.Rotation_EQD_ECT!=='function')return [];const rad=Math.PI/180,phi=44.4268*rad,theta=norm(Astronomy.SiderealTime(date)*15+26.1025)*rad,rot=Astronomy.Rotation_EQD_ECT(date).rot,ce=rot[1][1],se=rot[2][1],asc=norm(Math.atan2(-Math.cos(theta),Math.sin(theta)*ce+Math.tan(phi)*se)/rad+180),mc=norm(Math.atan2(Math.sin(theta),Math.cos(theta)*ce)/rad);return [{label:'ASC',glyph:'↗',...pos(asc),retro:false},{label:'MC',glyph:'↑',...pos(mc),retro:false}]}function pos(x){x=norm(x);let s=Math.floor(x/30),v=x-s*30,d=Math.floor(v),m=Math.round((v-d)*60);if(m===60){m=0;d++;if(d===30){d=0;s=(s+1)%12}}return{symbol:SIGNS[s][1],name:SIGNS[s][0],deg:d,min:m}}const motionBudgetPending=()=>{const state=document.documentElement?.getAttribute?.('data-av-motion-budget');return state==='boot'||state==='hidden'};
function mountPortraitMotionFallback(portrait,buttons,value){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'), pause=document.querySelector('[data-portrait-pause]');
 const revolutionMs=30000, slotMs=revolutionMs/buttons.length;
 const mobileMotion=matchMedia('(max-width:820px)');let lastDraw=0,halfW=0,halfH=0;
 const miniatures=buttons.map(b=>b.firstElementChild);
 // Cache geometry on resize. Animate on the compositor instead of changing layout coordinates.
 const measure=()=>{halfW=portrait.clientWidth/100;halfH=portrait.clientHeight/100};
 buttons.forEach(b=>{b.style.left='50%';b.style.top='50%'});
 let stopped=reduced.matches, inView=!('IntersectionObserver' in window), elapsed=0, last=0, frame=0, lastSlot=0;
 const draw=()=>{const offset=elapsed*360/revolutionMs,depth=mobileMotion.matches ? .045 : .115;buttons.forEach((b,i)=>{const a=(-90+i*36+offset)*Math.PI/180,sin=Math.sin(a),radius=32.5+Math.max(0,sin),x=halfW*radius*Math.cos(a),y=halfH*radius*390/315*sin;b.style.transform=`translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) translate(-50%,-50%)`;miniatures[i].style.scale=reduced.matches?'1':(1+sin*depth).toFixed(3)})};
 const refreshGeometry=()=>{measure();draw()};
 if('ResizeObserver' in window)new ResizeObserver(refreshGeometry).observe(portrait);else window.addEventListener('resize',refreshGeometry,{passive:true});
 mobileMotion.addEventListener('change',refreshGeometry);
 const view=portrait.closest('.av-orbit-view');
 const pointerFine=matchMedia('(hover:hover) and (pointer:fine) and (min-width:821px)');
 const drift=(x,y)=>{view?.style.setProperty('--av-drift-x',x+'px');view?.style.setProperty('--av-drift-y',y+'px')};
 view?.addEventListener('pointermove',ev=>{if(stopped||reduced.matches||!pointerFine.matches)return;const r=view.getBoundingClientRect();drift(14*((ev.clientX-r.left)/r.width-.5),10*((ev.clientY-r.top)/r.height-.5))},{passive:true});
 view?.addEventListener('pointerleave',()=>drift(0,0),{passive:true});
 const setReading=(b)=>{buttons.forEach(x=>x.setAttribute('aria-current',String(x===b)));if(b.dataset.position)value.textContent=b.dataset.position};
 const toggleLabel=()=>{if(pause){pause.textContent=stopped?'Pornește':'Pauză';pause.setAttribute('aria-label',stopped?'Pornește orbita':'Pune orbita pe pauză')}};
 const tick=(ts)=>{frame=0;if(!inView||stopped||document.hidden||motionBudgetPending()||portrait.contains(document.activeElement)){last=0;return}if(last)elapsed+=Math.min(64,ts-last);last=ts;if(!mobileMotion.matches||!lastDraw||ts-lastDraw>=30){draw();lastDraw=ts}const slot=Math.floor(elapsed/slotMs);if(slot!==lastSlot){lastSlot=slot;setReading(buttons[(buttons.length-slot%buttons.length)%buttons.length])}frame=requestAnimationFrame(tick)};
 const wake=()=>{if(!frame&&inView&&!stopped&&!document.hidden&&!motionBudgetPending())frame=requestAnimationFrame(tick)};
 if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;if(inView)wake()}).observe(portrait);
 if(pause)pause.addEventListener('click',()=>{stopped=!stopped;if(stopped)drift(0,0);toggleLabel();if(stopped&&frame){cancelAnimationFrame(frame);frame=0;last=0}else wake()});
 reduced.addEventListener('change',()=>{stopped=reduced.matches;toggleLabel();draw();wake()});
 portrait.addEventListener('focusout',()=>requestAnimationFrame(wake));
 document.addEventListener('av-home-motion-ready',wake,{once:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){if(frame)cancelAnimationFrame(frame);frame=0;last=0}else wake()});
 toggleLabel();refreshGeometry();wake();
}
function mountPortraitMotion(portrait,buttons,value){
 if(typeof buttons[0]?.animate!=='function'||!('ResizeObserver'in window)){mountPortraitMotionFallback(portrait,buttons,value);return}
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),mobile=matchMedia('(max-width:820px)'),pause=document.querySelector('[data-portrait-pause]'),view=portrait.closest('.av-orbit-view');
 const period=30000,slotMs=period/buttons.length,miniatures=buttons.map(b=>b.firstElementChild);
 const pointerFine=matchMedia('(hover:hover) and (pointer:fine) and (min-width:821px)');
 let stopped=reduced.matches,inView=false,animations=[],lastSlot=0,timer=0,lastW=-1,lastH=-1,lastDepth=-1;
 const time=()=>Number(animations[0]?.currentTime)||0;
 const running=()=>inView&&!stopped&&!document.hidden&&!motionBudgetPending()&&!portrait.contains(document.activeElement);
 const drift=(x,y)=>{view?.style.setProperty('--av-drift-x',x+'px');view?.style.setProperty('--av-drift-y',y+'px')};
 view?.addEventListener('pointermove',ev=>{if(stopped||reduced.matches||!pointerFine.matches)return;const r=view.getBoundingClientRect();drift(14*((ev.clientX-r.left)/r.width-.5),10*((ev.clientY-r.top)/r.height-.5))},{passive:true});
 view?.addEventListener('pointerleave',()=>drift(0,0),{passive:true});
 const setReading=(b)=>{buttons.forEach(x=>x.setAttribute('aria-current',String(x===b)));if(b.dataset.position)value.textContent=b.dataset.position};
 const toggleLabel=()=>{if(pause){pause.textContent=stopped?'Pornește':'Pauză';pause.setAttribute('aria-label',stopped?'Pornește orbita':'Pune orbita pe pauză')}};
 function updateReading(){clearTimeout(timer);timer=0;const now=time(),slot=Math.floor(now/slotMs);if(slot!==lastSlot){lastSlot=slot;setReading(buttons[(buttons.length-slot%buttons.length)%buttons.length])}if(running())timer=setTimeout(updateReading,Math.max(100,slotMs-(now%slotMs)+30))}
 function sync(){const play=running();for(const a of animations){if(play&&a.playState!=='running')a.play();else if(!play&&a.playState!=='paused')a.pause()}clearTimeout(timer);timer=0;if(play)updateReading()}
 function rebuild(){
  if(motionBudgetPending())return;
  const w=portrait.clientWidth,h=portrait.clientHeight,depth=reduced.matches?0:mobile.matches ? .045 : .115;
  if(!w||!h||(w===lastW&&h===lastH&&depth===lastDepth))return;
  lastW=w;lastH=h;lastDepth=depth;const elapsed=time();animations.forEach(a=>a.cancel());animations=[];
  const opts={duration:period,iterations:Infinity,easing:'linear'};
  buttons.forEach((b,i)=>{
   b.style.left='50%';b.style.top='50%';
   const positions=[],scales=[];
   const segments=mobile.matches?18:36;
   for(let j=0;j<=segments;j++){
    const a=(-90+i*36+j*360/segments)*Math.PI/180,sin=Math.sin(a),radius=32.5+Math.max(0,sin),x=w*radius*Math.cos(a)/100,y=h*radius*390/315*sin/100;
    positions.push({transform:'translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0) translate(-50%,-50%)'});
    scales.push({transform:'scale('+(1+sin*depth).toFixed(3)+')'});
   }
   for(const a of [b.animate(positions,opts),miniatures[i].animate(scales,opts)]){a.pause();a.currentTime=elapsed;animations.push(a)}
  });
  sync();
 }
 new ResizeObserver(rebuild).observe(portrait);
 if('IntersectionObserver'in window)new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;sync()}).observe(portrait);else inView=true;
 if(pause)pause.addEventListener('click',()=>{stopped=!stopped;if(stopped)drift(0,0);toggleLabel();sync()});
 reduced.addEventListener('change',()=>{stopped=reduced.matches;toggleLabel();rebuild();sync()});
 mobile.addEventListener('change',rebuild);
 portrait.addEventListener('focusin',sync);
 portrait.addEventListener('focusout',()=>requestAnimationFrame(sync));
 document.addEventListener('av-home-motion-ready',()=>{rebuild();sync()},{once:true});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)rebuild();sync()});
 toggleLabel();rebuild();sync();
}
const yieldToPage=()=>new Promise(resolve=>setTimeout(resolve,0));
async function render(){if(!window.Astronomy||typeof Astronomy.GeoVector!=="function"||typeof Astronomy.Ecliptic!=="function")return false;const now=new Date(),later=new Date(now.getTime()+864e5),planets=[];for(const [i,[body,label,glyph]] of BODIES.entries()){const x=lon(body,now),p=pos(x),delta=(lon(body,later)-x+540)%360-180;planets.push({label,glyph,...p,retro:i>1&&delta<-.0005});if(i<BODIES.length-1)await yieldToPage()}const t=now.toLocaleTimeString("ro-RO",{timeZone:"Europe/Bucharest",hour:"2-digit",minute:"2-digit"});const portrait=document.querySelector('[data-portrait-planets]');if(portrait){const value=document.getElementById('av-portrait-planet-value');const details=p=>p.label+' · '+p.name+' '+String(p.deg).padStart(2,'0')+'°'+String(p.min).padStart(2,'0')+'′'+(p.retro?' · Retrograd':'');let buttons=Array.from(portrait.querySelectorAll('button'));if(buttons.length!==planets.length){portrait.replaceChildren();buttons=planets.map((p,i)=>{const a=(-90+i*36)*Math.PI/180,b=document.createElement('button'),symbol=document.createElement('span');b.type='button';b.className='av-planet-node';symbol.setAttribute('aria-hidden','true');const image=document.createElement('img');image.alt='';image.decoding='async';image.src='/assets/astrovip-world-'+["soare","luna","mercur","venus","marte","jupiter","saturn","uranus","neptun","pluto"][i]+'.svg?v=1';const mini=document.createElement('span');mini.className='av-mini-glyph';mini.textContent=p.glyph;symbol.className='av-planet-miniature';symbol.append(image,mini);b.append(symbol);b.style.setProperty('--planet-x',50+34.3*Math.cos(a)+'%');b.style.setProperty('--planet-y',50+42.4*Math.sin(a)+'%');b.setAttribute('aria-current',String(i===0));b.addEventListener('click',()=>{buttons.forEach(x=>x.setAttribute('aria-current',String(x===b)));value.textContent=b.dataset.position});portrait.append(b);return b});const startMotion=()=>mountPortraitMotion(portrait,buttons,value);if("requestIdleCallback" in window)requestIdleCallback(startMotion,{timeout:1000});else setTimeout(startMotion,0)}buttons.forEach((b,i)=>{b.dataset.position=details(planets[i]);b.setAttribute('aria-label',b.dataset.position);b.title=b.dataset.position});const selected=buttons.find(b=>b.getAttribute('aria-current')==='true');if(selected)value.textContent=selected.dataset.position}const strips=[...document.querySelectorAll("[data-av-home-planets]")];strips.forEach(el=>{const context=`<span class="av-hps-context">București · 44.4268° N · 26.1025° E · Koch · ${t}</span>`,items=[...angles(now),...planets].map(p=>`<span class="av-hps-item"><span class="av-hps-glyph" aria-hidden="true">${p.glyph}</span><strong>${p.label}</strong><span class="av-hps-value">${String(p.deg).padStart(2,"0")}°${String(p.min).padStart(2,"0")}′</span><b class="av-hps-sign" aria-hidden="true">${p.symbol}&#xfe0e;</b><span class="av-hps-sign-name">${p.name}</span>${p.retro?'<em>R</em>':''}</span>`).join("");const seq=(el.hasAttribute('data-orbit-planets')?'':context)+items;el.innerHTML=`<div class="av-hps-track"><div class="av-hps-sequence">${seq}</div><div class="av-hps-sequence" aria-hidden="true">${seq}</div></div>`;});const tracks=strips.map(el=>el.querySelector(".av-hps-track"));const widths=tracks.map(track=>track?.firstElementChild?.getBoundingClientRect().width||0);tracks.forEach((track,i)=>{if(track&&widths[i])track.style.setProperty("--av-hps-duration",`${Math.max(36,widths[i]/52)}s`)});document.querySelectorAll("[data-av-home-planets-meta]").forEach(el=>{el.textContent=`București · 44.4268° N · 26.1025° E · Koch · ${t}`});return true}let tries=0;
function watchHeroMotion(){
 const hero=document.getElementById("av-orbit-hero");if(!hero)return;
 let seen=true;
 const sync=()=>hero.setAttribute("data-av-motion-suspended",String(document.hidden||!seen));
 if("IntersectionObserver" in window)new IntersectionObserver(([entry])=>{seen=entry.isIntersecting;sync()}).observe(hero);
 document.addEventListener("visibilitychange",sync);sync();
}
async function boot(){
 try{if(await render())return}catch(error){console.warn("AstroVip: pozițiile planetelor nu au putut fi calculate",error);return}
 if(tries++<80)setTimeout(boot,150)
}
function start(){watchHeroMotion();if("requestIdleCallback" in window)requestIdleCallback(boot,{timeout:900});else setTimeout(boot,0)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});else start()})();