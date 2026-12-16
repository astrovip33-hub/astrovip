import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const browser=await chromium.launch();
const base=process.argv[2];
const expected={
 obsidian:['34, 32, 37','41, 37, 41','rgb(255, 245, 224)'],
 safir:['37, 77, 145','44, 87, 134','rgb(244, 250, 255)'],
 portelan:['29, 52, 83','255, 255, 255','rgb(23, 46, 75)'],
};
try {
 for(const width of [360,390,1440]) for(const [design,colors] of Object.entries(expected)){
  const p=await browser.newPage({viewport:{width,height:width<500?760:1050},isMobile:width<500,hasTouch:width<500,reducedMotion:'reduce'});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  const res=await p.goto(base+'/?v='+process.env.GITHUB_SHA+'&design='+design+'#av-ultra-crystal');
  assert.equal(res.status(),200);
  assert.match(res.headers()['x-robots-tag'],/noindex/i);
  const reject=p.getByRole('button',{name:'Respinge opționale'});
  if(await reject.isVisible()){await reject.click();await reject.waitFor({state:'hidden'});}
  const panel=p.locator('#av-ultra-crystal');
  const metrics=await panel.evaluate(el=>{
    const cards=[...el.querySelectorAll('a.crystal')].filter(a=>a.getBoundingClientRect().width>0);
    return {selected:document.documentElement.dataset.avGallerySample, background:getComputedStyle(el).backgroundImage, cardBg:getComputedStyle(cards[0]).backgroundImage, foreground:getComputedStyle(cards[0].querySelector('strong')).color, width:document.documentElement.scrollWidth, viewport:innerWidth, links:cards.map(a=>a.getAttribute('href')), clipped:cards.filter(a=>{const x=a.querySelector('strong');return x.clientWidth+1<x.scrollWidth;}).length};
  });
  assert.equal(metrics.selected,design);
  assert.ok(metrics.background.includes(colors[0]),JSON.stringify(metrics));
  assert.ok(metrics.cardBg.includes(colors[1]),JSON.stringify(metrics));
  assert.equal(metrics.foreground,colors[2]);
  assert.equal(metrics.width,metrics.viewport);
  assert.equal(metrics.links.length,width<500?4:9);
  assert.equal(metrics.links[0],'/oferte/#analiza-natal');
  assert.equal(metrics.clipped,0);
  assert.deepEqual(errors,[]);
  await panel.scrollIntoViewIfNeeded();
  await panel.screenshot({path:'/tmp/safir-option-'+design+'-'+width+'.png'});
  await p.close();
 }
} finally { await browser.close(); }
