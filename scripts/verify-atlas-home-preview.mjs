import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const browser=await chromium.launch();
const base=process.argv[2];
try{
 for(const width of [360,390,820,1024,1440]){
  const p=await browser.newPage({viewport:{width,height:width<500?760:1000},isMobile:width<500,hasTouch:width<500,reducedMotion:'reduce'});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  const res=await p.goto(base+'/?v='+process.env.GITHUB_SHA+'&qa='+width);
  assert.equal(res.status(),200);
  assert.match(res.headers()['x-robots-tag'],/noindex/i);
  const reject=p.getByRole('button',{name:'Respinge opționale'});
  if(await reject.isVisible()){ await reject.click(); await reject.waitFor({state:'hidden'}); }
  const metrics=await p.evaluate(()=>{
   const box=(s)=>document.querySelector(s).getBoundingClientRect();
   const links=[...document.querySelectorAll('.av-atlas-services>a')].filter(el=>el.clientHeight>0);
   const img=document.querySelector('#av-home-example img');
   const hero=document.querySelector('#av-orbit-hero');
   return {scroll:document.documentElement.scrollWidth,width:innerWidth,heading:box('.av-orbit-timed-title').right,hero:box('#av-orbit-hero').width,heroBg:getComputedStyle(hero).backgroundImage,cta:box('.av-orbit-cta').bottom,portrait:box('.avobs-portrait').width,viewIsLeft:box('.av-orbit-view').left<box('.av-orbit-copy').left,links:links.map(el=>el.getAttribute('href')),lang:document.querySelectorAll('#av-home-translations .av-langs-row:not([aria-hidden]) a').length,social:document.querySelectorAll('#avf-social-ticker a').length,header:document.querySelectorAll('header.top').length,contact:document.querySelectorAll('#contact .av-contact-hub__actions a').length,cover:img.getAttribute('src')};
  });
  assert.equal(metrics.scroll,metrics.width,JSON.stringify(metrics));
  assert.ok(metrics.heroBg.includes('35, 70, 109'),JSON.stringify(metrics));
  assert.ok(metrics.heading<=width+1&&metrics.cta<(width<500?760:1000));
  assert.ok(metrics.portrait>=120&&metrics.hero>=width-2);
  if(width>820)assert.ok(metrics.viewIsLeft);
  assert.equal(metrics.links.length,width<=820?4:9);
  assert.equal(metrics.links[0],'/oferte/#analiza-natal');
  assert.equal(metrics.lang,6);
  assert.ok(metrics.social>=10);
  assert.equal(metrics.header,1);
  assert.equal(metrics.contact,4);
  assert.ok(metrics.cover.includes('infiintare-firma-2016'));
  assert.equal(await p.locator('.av-orbit-cta').getAttribute('href'),'/booking/');
  assert.ok(await p.locator('.av-atlas-booking a[href="/booking/"]').isVisible());
  assert.ok(await p.locator('.av-atlas-booking .av-atlas-direct-pay').isVisible());
  assert.match(await p.locator('.av-atlas-direct-pay').getAttribute('href'),/^https:\/\/buy\.stripe\.com\//);
  assert.ok(await p.locator('#av-home-reviews a').isVisible());
  assert.ok(!(await p.locator('#av-home-payment-cta').isVisible()));
  assert.equal(await p.locator('#bookingForm').count(),1);
  await p.locator('#av-home-reviews').scrollIntoViewIfNeeded();
  await p.locator('#contact').scrollIntoViewIfNeeded();
  await p.evaluate(()=>scrollTo(0,0));
  await p.screenshot({path:'/tmp/safir-atlas-full-'+width+'.png',fullPage:true});
  await p.screenshot({path:'/tmp/safir-atlas-hero-'+width+'.png'});
  const details=p.locator('#intrebari-frecvente details').first();
  assert.ok(await details.isVisible(),'FAQ must be visible on all widths');
  await details.locator('summary').click({timeout:5000});assert.ok(await details.evaluate(x=>x.open));
  assert.deepEqual(errors,[]);
  console.log(width+': '+JSON.stringify(metrics));
  await p.close();
 }
}finally{await browser.close();}
