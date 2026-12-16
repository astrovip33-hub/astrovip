import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const base=process.argv[2]; 
const routes=['/en/','/es/','/zh/','/it/','/ar/','/ru/'];
const browser=await chromium.launch();
const railSelector='#av-langs-window';
try {
for (const width of [360,390,1440]) {
 const p=await browser.newPage({viewport:{width,height:820},hasTouch:width<500,isMobile:width<500});
 const errs=[]; p.on('pageerror', e=>errs.push(e.message));
 assert.equal((await p.goto(base+'/?v='+process.env.GITHUB_SHA)).status(),200);
 const section=p.locator('#av-home-translations'); await section.scrollIntoViewIfNeeded();
 assert.equal(await section.count(),1);
 assert.equal(await section.locator('.av-langs-row').count(),2);
 const links=section.locator('.av-langs-row:not([aria-hidden]) a');
 assert.deepEqual(await links.evaluateAll(a=>a.map(x=>x.getAttribute('href'))),routes);
 assert.equal(await section.locator('.av-langs-row[aria-hidden] a:not([tabindex="-1"])').count(),0);
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 const x=()=>p.locator(railSelector).evaluate(r=>r.scrollLeft);
 let before=await x();
 await p.waitForFunction(([s,b])=>document.querySelector(s).scrollLeft!==b,[railSelector,before]);
 const button=section.getByRole('button',{name:'Pune pe pauză derularea limbilor'});
 await button.click(); await p.waitForTimeout(100);
 before=await x(); await p.waitForTimeout(380); assert.equal(await x(),before);
 await section.screenshot({path:'/tmp/astrovip-language-'+width+'.png'});
 await links.last().focus();
 assert.equal(await p.evaluate(()=>document.activeElement.getAttribute('href')),'/ru/');
 await section.getByRole('button',{name:'Reia derularea limbilor'}).click();
 before=await x(); await p.waitForFunction(([s,b])=>document.querySelector(s).scrollLeft!==b,[railSelector,before]);
 if(width===360) {
   for(const route of routes) {
     const response=await p.request.get(base+route);
     assert.equal(response.status(),200,route);
     const html=await response.text();
     assert.ok(html.includes('hreflang')&&html.includes('AstroVip'),route);
   }
 }
 assert.deepEqual(errs,[]);
 console.log(width+': six links, motion, pause, keyboard focus, no page overflow/errors');
 await p.close();
}
const p=await browser.newPage({viewport:{width:390,height:820},reducedMotion:'reduce'});
await p.goto(base+'/?v='+process.env.GITHUB_SHA);
await p.locator('#av-home-translations').scrollIntoViewIfNeeded();
assert.equal(await p.locator('#av-home-translations .av-langs-row').count(),1);
assert.equal(await p.locator('#av-home-translations .av-langs-pause').isVisible(),false);
const move=await p.locator(railSelector).evaluate(r=>{const before=r.scrollLeft; r.scrollLeft=150; return r.scrollLeft>before;});
assert.ok(move);
console.log('Reduced motion: static, manually scrollable.');
} finally { await browser.close(); }