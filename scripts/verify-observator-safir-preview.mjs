import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const base=process.argv[2]; 
const browser=await chromium.launch();
try {
for (const width of [360,390,1024,1440]) {
 const p=await browser.newPage({viewport:{width,height:width<500?740:900},hasTouch:width<500,isMobile:width<500,reducedMotion:'reduce'});
 const errs=[]; p.on('pageerror', e=>errs.push(e.message));
 let res;
 for(let i=0;i<5;i++){res=await p.goto(base+'/?v='+process.env.GITHUB_SHA+'&qa='+width+'-'+i);if(res.status()===200&&(await res.text()).includes('Clear pearl edge below the sapphire hero'))break;}
 assert.equal(res.status(),200);
 const reject=p.getByRole('button',{name:'Respinge opționale'});
 if(await reject.isVisible()){ await reject.click(); await reject.waitFor({state:'hidden'}); }
 const metrics=await p.evaluate(()=>{
   const box=s=>{const r=document.querySelector(s).getBoundingClientRect();return [r.x,r.y,r.width,r.height,r.bottom,r.right].map(Math.round);};
   const selector='#av-ultra-crystal .crgrid > a';
   return {page:[innerWidth,document.documentElement.scrollWidth,innerHeight], hero:box('#av-orbit-hero'), title:box('.av-orbit-timed-title'), cta:box('.av-orbit-cta'), portrait:box('#av-orbit-hero .avobs-portrait'), fee:box('.av-hero-price-main'), priceText:box('.av-hero-price-main b'), cardTitle:document.querySelector('#av-ultra-crystal-title').textContent, headingInset:box('#av-ultra-crystal-title')[0]-box('#av-ultra-crystal')[0],gridInset:box('#av-ultra-crystal .crgrid')[0]-box('#av-ultra-crystal')[0], studyBg:getComputedStyle(document.querySelector('[data-av-gloss-study]')).backgroundImage,studyText:getComputedStyle(document.querySelector('[data-av-gloss-study] h3')).color, whiteAccents:['.av-orbit-timing','#av-home-reviews a','#av-explore-home .av-explore-grid article>a','#av-home-translations .av-langcard','#contact .av-contact-hub__inner'].map(s=>getComputedStyle(document.querySelector(s)).backgroundImage.includes('255, 255, 255')), palette:getComputedStyle(document.querySelector('#av-ultra-crystal')).backgroundImage, headingColor:getComputedStyle(document.querySelector('#av-ultra-crystal-title')).color, clipping:[...document.querySelectorAll('.av-orbit-timed-title, #av-home-hero-actions, #av-ultra-crystal .crystal strong')].filter(el=>el.clientWidth>0&&el.scrollWidth>el.clientWidth+1).map(el=>el.textContent), cards:[...document.querySelectorAll(selector)].filter(a=>a.getBoundingClientRect().width>0).map(a=>a.getAttribute('href')), lang:document.querySelectorAll('#av-home-translations .av-langs-row:not([aria-hidden]) a').length, headers:document.querySelectorAll('header.top').length, view:box('.av-orbit-view'), legacy:['.av-orbit-signature','.av-orbit-copy','#av-home-hero-actions'].map(s=>getComputedStyle(document.querySelector(s)).backgroundColor), style:getComputedStyle(document.querySelector('#av-orbit-hero')).backgroundImage};
 });
 console.log(width+': '+JSON.stringify(metrics));
 assert.equal(metrics.page[0],metrics.page[1],'page must not scroll horizontally');
 assert.ok(metrics.style.includes('52, 93, 144'),'sapphire gradient not applied');
 assert.ok(metrics.legacy.every(x=>x==='rgba(0, 0, 0, 0)'),'old title and CTA backgrounds must be transparent');
 assert.ok(metrics.hero[3]<(width<500?760:650),'polished hero should be more compact');
 assert.equal(metrics.cardTitle,'Alege analiza ta');
 assert.ok(metrics.whiteAccents.every(Boolean),JSON.stringify(metrics.whiteAccents));
 assert.ok(metrics.palette.includes('255, 255, 255'),'glossy white gallery background is active');
 assert.ok(metrics.studyBg.includes('255, 255, 255'));
 assert.equal(metrics.studyText,'rgb(18, 42, 73)');
 if(width<=820)assert.ok(metrics.headingInset>=13&&metrics.gridInset>=13,'pearl gallery needs inner spacing');
 assert.equal(metrics.headingColor,'rgb(18, 42, 73)');
 assert.deepEqual(metrics.clipping,[]);
 assert.ok(metrics.priceText[5]<width);
 if(width>=1040)assert.ok(metrics.fee[0]>metrics.cta[5],'fee must align beside booking on wide desktop');
 assert.ok(metrics.cta[4]<metrics.page[2],'book button must be visible in first screen');
 assert.ok(metrics.portrait[2]>=120,'keep portrait intact and legible');
 assert.ok(metrics.title[5]<=width+1 && metrics.title[0]>=0);
 assert.equal(metrics.cards.length,width<500?4:9);
 assert.equal(metrics.cards[0],'/oferte/#analiza-natal');
 assert.equal(metrics.lang,6);
 assert.equal(metrics.headers,1);
 assert.equal(await p.locator('.av-orbit-cta').getAttribute('href'),'/booking/');
 assert.deepEqual(errs,[]);
 await p.screenshot({path:'/tmp/safir-hero-'+width+'.png'});
 const details=p.locator('#intrebari-frecvente details').first();
 await details.locator('summary').click();
 assert.ok(await details.evaluate(x=>x.open&&getComputedStyle(x).backgroundImage.includes('255, 255, 255')));
 await p.locator('#contact .av-contact-hub__inner').screenshot({path:'/tmp/safir-contact-'+width+'.png'});
 const cards=p.locator('#av-ultra-crystal'); await cards.scrollIntoViewIfNeeded();
 await cards.screenshot({path:'/tmp/safir-cards-'+width+'.png'});
 await p.locator('#av-home-example').screenshot({path:'/tmp/safir-study-'+width+'.png'});
 await p.close();
}
}finally{await browser.close();}