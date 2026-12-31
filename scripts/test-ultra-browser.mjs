import fs from 'node:fs/promises';
import {chromium} from 'playwright';
import {ORBIT_HERO_HTML,ORBIT_HERO_STYLE} from '../homepage-observatory-orbit.js';
const worker=await fs.readFile('worker-ai-discovery.js','utf8');
const header=JSON.parse(worker.match(/const HEADER_PLANET_RIBBON_HTML = ("(?:[^"\\]|\\.)*")/)[1]);
const hdrStyle=JSON.parse(worker.match(/const HEADER_PLANET_RIBBON_STYLE = ("(?:[^"\\]|\\.)*")/)[1]);
const motionStyle=worker.match(/<style id="av-hero-offscreen-motion">[^<]+<\/style>/)[0];
const engine=await fs.readFile('assets/vendor/astronomy-engine-2.1.19.min.js','utf8');
const versions={baseline:await fs.readFile(process.env.AV_BASELINE_ORBIT || '/tmp/av-orbit-baseline.js','utf8'),candidate:await fs.readFile('assets/home-planetary-strip-live.js','utf8')};
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
try {
for(const [device,viewport] of Object.entries({mobile:{width:390,height:844},desktop:{width:1366,height:900}})){
 const result={};
 for(const [which,script] of Object.entries(versions)){
  const page=await browser.newPage({viewport,deviceScaleFactor:device==='mobile'?2:1,hasTouch:device==='mobile',isMobile:device==='mobile',reducedMotion:'no-preference'});
  const cdp=await page.context().newCDPSession(page);await cdp.send('Emulation.setCPUThrottlingRate',{rate:device==='mobile'?4:1});
  await page.route('**/*',async r=>{
    const url=new URL(r.request().url());if(url.hostname!=='fixture.local')return r.abort();
    if(url.pathname==='/')return r.fulfill({contentType:'text/html',body:'<!doctype html><html class="av-ultra-home-production" lang="ro"><head><meta name="viewport" content="width=device-width, initial-scale=1"><style>body{margin:0;background:#071528}#astrovip-hero{max-width:1280px;margin:auto}</style>'+hdrStyle+ORBIT_HERO_STYLE+(which==='candidate'?motionStyle:'')+'</head><body>'+header+'<section id="astrovip-hero" data-av-orbit="safir-2300-v1">'+ORBIT_HERO_HTML+'</section><div style="height:1800px"></div><script src="/engine.js"></script><script src="/orbit.js"></script></body></html>'});
    if(url.pathname==='/engine.js')return r.fulfill({contentType:'application/javascript',body:engine});
    if(url.pathname==='/orbit.js')return r.fulfill({contentType:'application/javascript',body:script});
    if(url.pathname.startsWith('/assets/astrovip-hero-orbit-')){try{return r.fulfill({contentType:'image/webp',body:await fs.readFile('assets/'+url.pathname.split('/').pop())})}catch{}}
    return r.fulfill({status:204,body:''});
  });
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>{const Real=Date,fixed=Date.parse('2026-12-31T19:00:00Z');class FixtureDate extends Real {constructor(...a){super(...(a.length?a:[fixed]))}static now(){return fixed}}window.Date=FixtureDate;window.__long=[];new PerformanceObserver(list=>{for(const t of list.getEntries())window.__long.push(t.duration)}).observe({type:'longtask',buffered:true})});
  await page.goto('http://fixture.local/',{waitUntil:'load'});
  await page.waitForFunction(()=>document.querySelectorAll('[data-portrait-planets] button[data-position]').length===10,undefined,{timeout:15000});
  await page.waitForFunction(()=>document.getAnimations().some(a=>a.effect?.target?.classList?.contains('av-planet-node')&&a.effect.getKeyframes().length>=19),undefined,{timeout:15000});
  const data=await page.evaluate(()=>({positions:[...document.querySelectorAll('[data-portrait-planets] button')].map(b=>b.dataset.position),keys:document.getAnimations().find(a=>a.effect?.target?.classList?.contains('av-planet-node')&&a.effect.getKeyframes().length>=19)?.effect.getKeyframes().length,longTasks:window.__long,totalBlocking:Math.round(window.__long.reduce((s,d)=>s+Math.max(0,d-50),0)),width:innerWidth,scrollWidth:document.documentElement.scrollWidth}));
  const pause=page.locator('[data-portrait-pause]');
  const before=await pause.getAttribute('aria-label');
  await pause.press('Enter');
  await page.waitForFunction(previous=>document.querySelector('[data-portrait-pause]').getAttribute('aria-label')!==previous,before,{timeout:5000});
  await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));if(which==='candidate')await page.waitForFunction(()=>document.querySelector('#av-orbit-hero').getAttribute('data-av-motion-suspended')==='true',undefined,{timeout:5000});
  result[which]={...data,errors,pause:true,offscreen:which==='candidate'};await page.close();
 }
 if(JSON.stringify(result.baseline.positions)!==JSON.stringify(result.candidate.positions))throw Error(device+' planets changed');
 if(device==='mobile' && !(result.candidate.keys<result.baseline.keys))throw Error('Mobile orbit keyframes were not reduced');
 if(result.candidate.errors.length)throw Error(result.candidate.errors.join('; '));
 console.log(JSON.stringify({device,baseline:{...result.baseline,positions:undefined},candidate:{...result.candidate,positions:undefined},samePositions:10}));
}
} finally { await browser.close(); }
