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
  assert.equal((html.match(/<article class="avtv-card(?:\s[^"]*)?"/g)||[]).length,37);
  assert.match(worker,/style#av-case-slider-v8-critical/);
  assert.match(worker,/data-av-motion-budget','boot'/);
  assert.match(orbit,/av-chronos-shimmer\{0%,55%\{transform:translateX\(0\)/);
  assert.match(planets,/av-home-motion-ready/);
  const paths=JSON.parse(config).assets.run_worker_first;
  assert.ok(paths.includes('!/assets/vendor/astronomy-engine-2.1.19.min.js'));
  assert.ok(paths.includes('!/assets/home-planetary-strip-live.js'));
});
