import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
import {HOME_MOTION_BUDGET} from '../homepage-motion-budget.js';
import {createCanonicalMenuCache} from '../homepage-menu-cache.js';

class Element {
  constructor(init={}){this.attributes=new Map(Object.entries(init));this.dataset={};}
  hasAttribute(k){return this.attributes.has(k)}
  getAttribute(k){return this.attributes.get(k)||null}
  setAttribute(k,v){this.attributes.set(k,String(v))}
}
function emitter(target={}){
  const events=new Map();
  target.addEventListener=(type,fn,opts={})=>{
    if(!events.has(type))events.set(type,[]);
    events.get(type).push({fn,once:opts.once});
  };
  target.dispatchEvent=event=>{
    const list=events.get(event.type)||[];
    events.set(event.type,list.filter(e=>!e.once));
    for(const entry of list)entry.fn(event);
  };
  return target;
}
function harness({observe=true}={}){
  const root=new Element({'data-av-motion-budget':'boot'}),zones=[new Element(),new Element()];
  const document=emitter({documentElement:root,readyState:'loading',hidden:false,querySelectorAll:()=>zones});
  const window=emitter({});
  let observed=[],notify,serial=0,idle,readyEvents=0;
  const timers=new Map();
  const setTimeout=(fn,ms)=>{timers.set(++serial,{fn,ms});return serial;};
  const clearTimeout=id=>timers.delete(id);
  const runTimer=ms=>{const entry=[...timers].find(([,e])=>e.ms===ms);assert.ok(entry,'timer '+ms);timers.delete(entry[0]);entry[1].fn();};
  class IntersectionObserver{
    constructor(fn){notify=fn}
    observe(el){observed.push(el)}
  }
  if(observe)window.IntersectionObserver=IntersectionObserver;
  window.requestIdleCallback=fn=>{idle=fn;};
  document.addEventListener('av-home-motion-ready',()=>readyEvents++);
  const body=HOME_MOTION_BUDGET.match(/<script[^>]*>([\s\S]*?)<\/script>/)[1];
  vm.runInNewContext(body,{window,document,IntersectionObserver,setTimeout,clearTimeout,Event});
  document.dispatchEvent(new Event('DOMContentLoaded'));
  return {root,zones,document,window,observed,notify:(entries)=>notify(entries),runTimer,idle:()=>idle(),readyEvents:()=>readyEvents};
}
test('decorative motion waits for load and idle, and pauses outside the viewport or in hidden tabs',()=>{
  const h=harness();
  assert.equal(h.root.getAttribute('data-av-motion-budget'),'boot');
  assert.equal(h.observed.length,2);
  assert.equal(h.zones[1].getAttribute('data-av-motion-visible'),'false');
  h.notify([{target:h.zones[0],isIntersecting:true}]);
  assert.equal(h.zones[0].getAttribute('data-av-motion-visible'),'true');
  h.window.dispatchEvent(new Event('load'));
  h.runTimer(450);
  assert.equal(h.root.getAttribute('data-av-motion-budget'),'boot');
  h.idle();
  assert.equal(h.root.getAttribute('data-av-motion-budget'),'ready');
  assert.equal(h.readyEvents(),1);
  h.notify([{target:h.zones[0],isIntersecting:false}]);
  assert.equal(h.zones[0].getAttribute('data-av-motion-visible'),'false');
  h.document.hidden=true;h.document.dispatchEvent(new Event('visibilitychange'));
  assert.equal(h.root.getAttribute('data-av-motion-budget'),'hidden');
  h.document.hidden=false;h.document.dispatchEvent(new Event('visibilitychange'));
  assert.equal(h.root.getAttribute('data-av-motion-budget'),'ready');
  assert.equal(h.readyEvents(),1);
});
test('motion still starts via bounded timeout without IntersectionObserver',()=>{
  const h=harness({observe:false});
  assert.equal(h.zones[0].getAttribute('data-av-motion-visible'),'true');
  h.runTimer(3500);
  assert.equal(h.root.getAttribute('data-av-motion-budget'),'ready');
  assert.equal(h.readyEvents(),1);
});
test('public navigation is reused only for the same origin until expiry',async()=>{
  let t=100,calls=0;
  const get=createCanonicalMenuCache({ttlMs:1000,now:()=>t});
  const assets={fetch:async request=>{
    calls++;
    assert.equal(new URL(request.url).pathname,'/index.html');
    return {ok:true,text:async()=>'<nav aria-label="Navigare principală" class="menu" id="menu"><a href="/">Acasă</a><a href="/booking/">Programare</a><a href="#contact">Contact</a></nav>'};
  }};
  const one=await get(assets,new URL('https://astrovip.ro/consultatii/'));
  assert.equal(one.markup,'<a href="/booking/">Programare</a>');
  assert.equal((await get(assets,new URL('https://astrovip.ro/alte-pagini/'))).markup,one.markup);
  assert.equal(calls,1);
  await get(assets,new URL('https://astrovip.astrovip33.workers.dev/consultatii/'));
  assert.equal(calls,2);
  t+=1001;
  await get(assets,new URL('https://astrovip.ro/consultatii/'));
  assert.equal(calls,3);
});
test('failed or malformed navigation fetches are never cached',async()=>{
  let calls=0;
  const get=createCanonicalMenuCache();
  const assets={fetch:async()=>{calls++;return calls===1?{ok:false}:{ok:true,text:async()=>'<html>missing menu</html>'};}};
  const url=new URL('https://astrovip.ro/servicii/');
  assert.equal(await get(assets,url),null);
  assert.equal(await get(assets,url),null);
  assert.equal(await get(assets,url),null);
  assert.equal(calls,3);
});
test('current carousel and Hero remain while retired resources are excluded and JS assets bypass Worker',async()=>{
  const read=p=>readFile(new URL('../'+p,import.meta.url),'utf8');
  const [html,worker,orbit,planets,config]=await Promise.all(['index.html','worker-ai-discovery.js','homepage-observatory-orbit.js','assets/home-planetary-strip-live.js','wrangler.jsonc'].map(read));
  const style=html.match(/<style id="homepage-bundle-base-inline">([\s\S]*?)<\/style>/)[1];
  assert.ok(!style.includes('#oportunitati-astrovip .avx-title{'));
  assert.ok(!html.includes('id="astrovip-case-mobile-visibility-20261108"'));
  assert.match(html,/id="av-chrono-ticker"/);
  assert.equal((html.match(/<article class="avtv-card(?:\s[^"]*)?"/g)||[]).length,38);
  assert.match(worker,/style#av-case-slider-v8-critical/);
  assert.match(worker,/data-av-motion-budget','boot'/);
  assert.match(orbit,/av-chronos-shimmer\{0%,55%\{transform:translateX\(0\)/);
  assert.match(planets,/av-home-motion-ready/);
  const paths=JSON.parse(config).assets.run_worker_first;
  assert.ok(paths.includes('!/assets/vendor/astronomy-engine-2.1.19.min.js'));
  assert.ok(paths.includes('!/assets/home-planetary-strip-live.js'));
});

test('gradient detection waits for the homepage paint and batches style reads before writes',async()=>{
  const script=await readFile(new URL('../assets/all-yellow-card-surfaces-20261031.js',import.meta.url),'utf8');
  const log=[],queue=[];
  class Card extends Element{
    constructor(id,parent=null){super();this.id=id;this.className='premium-card';this.parentElement=parent;this.classes=new Set();
      this.classList={contains:token=>this.classes.has(token),add:token=>{log.push('write:'+this.id);this.classes.add(token)}};
    }
    querySelector(){return null}
    contains(node){return node===this||node.parentElement===this}
  }
  const root=new Element({'data-av-motion-budget':'boot'});
  const main=new Card('main');
  const cards=Array.from({length:6},(_,i)=>new Card('card-'+i,main));
  main.querySelectorAll=()=>cards;
  const document=emitter({
    documentElement:root,body:main,readyState:'complete',
    querySelectorAll:selector=>selector==='main'?[main]:[],
    getElementById:id=>id==='menu'?{querySelector:()=>({})}:null
  });
  const window={innerWidth:390,requestIdleCallback:fn=>queue.push(fn)};
  class MutationObserver{observe(){}disconnect(){}}
  let clock=0;
  vm.runInNewContext(script,{document,window,HTMLElement:Card,MutationObserver,location:{pathname:'/'},
    performance:{now:()=>clock+=0.1},setTimeout:()=>0,
    getComputedStyle:el=>{log.push('read:'+el.id);return {backgroundClip:'border-box',backgroundColor:'rgb(255, 202, 66)',backgroundImage:'none'};}
  });
  assert.equal(queue.length,0);
  root.setAttribute('data-av-motion-budget','ready');
  document.dispatchEvent(new Event('av-home-motion-ready'));
  assert.equal(queue.length,1);
  while(queue.length)queue.shift()({didTimeout:false,timeRemaining:()=>10});
  assert.equal(log.length,12);
  assert.ok(log.slice(0,6).every(x=>x.startsWith('read:')));
  assert.ok(log.slice(6).every(x=>x.startsWith('write:')));
  assert.ok(cards.every(x=>x.classes.has('av-all-yellow-card-gradient')));
});
test('homepage starts with responsive high-priority Hero preloads while preserving the approved live style order',async()=>{
  const read=p=>readFile(new URL('../'+p,import.meta.url),'utf8');
  const [worker,footer,source]=await Promise.all(['worker-ai-discovery.js','assets/footer-orbit-20261026.js','src/premium-v11/main.ts'].map(read));
  assert.match(worker,/av-future-cards av-premium-v9/);
  assert.match(worker,/element\.prepend\('<link id="av-hero-preload-mobile"[^>]+max-width: 820px[^>]+fetchpriority="high"><link id="av-hero-preload-desktop"[^>]+min-width: 821px[^>]+fetchpriority="high">/);
  assert.ok(!worker.includes('const currentHomeStyles=isHome'));
  assert.ok(!worker.includes('The L7X stylesheet is entirely preview-scoped'));
  assert.match(footer,/id = 'av-l7x-live-css'/);
  assert.match(footer,/if \(!document.body.classList.contains\('av-l7x-preview'\)\)/);
  assert.match(source,/filter\(token => !root.classList.contains\(token\)\)/);
});

test('all chronological thumbnails have real responsive candidates and a two-step fallback',async()=>{
  const html=await readFile(new URL('../index.html',import.meta.url),'utf8');
  const tags=[...html.matchAll(/<img src="(\/assets\/astrovip-tv\/thumbs-20261230\/[^"]+)" srcset="([^"]+)" sizes="([^"]+)"[^>]+>/g)];
  assert.equal(tags.length,35);
  const variants=new Set();
  for(const [,original,candidates,sizes] of tags){
    const [[small,sw],[large,lw]]=candidates.split(', ').map(c=>c.split(' '));
    assert.equal(large,original);
    assert.ok(parseInt(sw)<parseInt(lw));
    assert.ok(sizes.includes('px'));
    variants.add(small);
  }
  assert.equal(variants.size,15);
  for(const path of variants){
    const bytes=await readFile(new URL('..'+path,import.meta.url));
    assert.equal(bytes.subarray(0,4).toString(),'RIFF');
    assert.equal(bytes.subarray(8,12).toString(),'WEBP');
  }
  assert.match(html,/if\(img.hasAttribute\('srcset'\)\)\{img.removeAttribute\('srcset'\);img.removeAttribute\('sizes'\);return\}/);
});
test('legacy scripts have root guards, footer ticker has a real touch target and current year',async()=>{
  const read=p=>readFile(new URL('../'+p,import.meta.url),'utf8');
  const [html,worker,cwv,motion]=await Promise.all(['index.html','worker-ai-discovery.js','assets/cwv-runtime.js','assets/motion-lite.js'].map(read));
  assert.match(worker,/script\[src\^="\/assets\/motion-lite\.js"\]/);
  assert.match(cwv,/if\(document.querySelector\("\[data-planet-ticker\]"\)\)\{/);
  assert.match(cwv,/if\(counter\)\{/);
  assert.match(motion,/if\(!document.querySelector\('#v63d-studii,\.v63-mobile-prod,\.av-case-real-art'\)\)return/);
  assert.match(html,/class="avf-social-pause"[^>]+aria-pressed="false"/);
  assert.match(html,/avf-social-pause:not\(\[hidden\]\)\{position:relative!important;z-index:3;flex:0 0 44px!important;width:44px!important/);
  assert.match(html,/btn.setAttribute\('aria-pressed',String\(paused\)\)/);
  assert.match(worker,/timeZone:'Europe\/Bucharest'/);
});

test('visible labels are included in accessible names and axis placeholders retain listitem semantics',async()=>{
  const read=p=>readFile(new URL('../'+p,import.meta.url),'utf8');
  const [html,worker,home,footer,config]=await Promise.all(['index.html','worker-ai-discovery.js','worker-home-ultra.js','assets/footer-orbit-20261026.js','wrangler.jsonc'].map(read));
  const links=[...html.matchAll(/class="avtv-(?:secondary|read) avtv-event-card" aria-label="([^"]+)"[^>]*><time[^>]*>([^<]+)<\/time><span class="avtv-event-name">([^<]+)<\/span>/g)];
  assert.equal(links.length,37);
  for(const [,label,date,name] of links)assert.ok(label.startsWith(date+' '+name)||label.startsWith('Câștig la Loto — Roma 2024'),label);
  assert.match(html,/aria-label="E-mail: contact@astrovip\.ro — trimite un mesaj AstroVip"/);
  assert.match(home,/aria-label="Plătește cu cardul · 500 lei → — consultația AstroVip"/);
  assert.match(worker,/footer \.av-canonical-nap a\{display:inline-flex!important;align-items:center!important;min-height:28px!important;[^}]+text-decoration:underline!important/);
  assert.match(worker,/el.setAttribute\('aria-label',label \+/);
  assert.match(footer,/class="avra-state" role="listitem"/);
  assert.match(footer,/state.setAttribute\('role','listitem'\)/);
  assert.match(html,/infiintare-firma-cinema-3000-540\.webp 540w/);
  assert.match(html,/infiintare-firma-cinema-3000-1080\.webp 1080w/);
  assert.ok(JSON.parse(config).assets.run_worker_first.includes('!/assets/infiintare-firma-cinema-3000*.webp'));
});
