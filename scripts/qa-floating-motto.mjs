import assert from 'node:assert/strict';
import {chromium,request} from 'playwright';
import {FLOATING_MOTTO_REVISION} from '../homepage-floating-motto.js';
const base='https://astrovip-preview-ux-compact.astrovip33.workers.dev/';
console.log('AV_MOTTO_BASE:'+base);
const api=await request.newContext();
let ready=false;
for(let attempt=0;attempt<75;attempt++){
  const r=await api.get(base+'?motto-qa='+process.env.GITHUB_SHA);
  const html=await r.text();
  if(r.ok()&&html.includes('data-av-floating-motto="'+FLOATING_MOTTO_REVISION+'"')){ready=true;break;}
  await new Promise(resolve=>setTimeout(resolve,2000));
}
await api.dispose();assert(ready,'Floating motto did not reach the requested host.');
const browser=await chromium.launch({headless:true});
for(const width of [320,360,390]){
  const context=await browser.newContext({viewport:{width,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true,locale:'ro-RO',reducedMotion:'no-preference'});
  const page=await context.newPage();
  await page.goto(base+'?motto-qa='+process.env.GITHUB_SHA,{waitUntil:'domcontentloaded'});
  await page.evaluate(()=>document.fonts.ready);
  const reject=page.getByRole('button',{name:'Respinge opționale',exact:true});
  if(await reject.isVisible().catch(()=>false))await reject.click();
  const motto=page.locator('[data-av-floating-motto]');
  await motto.waitFor({state:'visible'});
  const report=await page.evaluate(()=>{
    const m=document.querySelector('[data-av-floating-motto]'),t=document.querySelector('.avobs-title'),c=document.querySelector('.avobs-cta');
    const box=el=>{const r=el.getBoundingClientRect();return{left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height};};
    return{width:innerWidth,clientWidth:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth,text:m.textContent.replace(/\s+/g,' ').trim(),motto:box(m),title:box(t),cta:box(c),textOverflow:m.scrollWidth>m.clientWidth+1,visibleOpacity:getComputedStyle(m).opacity};
  });
  assert.equal(report.text,'Analiza mea. Deciziile tale.','Brand wording changed');
  assert(report.scrollWidth<=report.clientWidth+1,'Page overflow at '+width);
  assert(!report.textOverflow&&report.motto.left>=-1&&report.motto.right<=report.width+1,'Motto clipping at '+width);
  assert(report.motto.top>=report.title.bottom+2,'Motto overlaps heading at '+width);
  assert(report.cta.top>=report.motto.bottom+4&&report.cta.height>=43.5,'Motto overlaps primary action at '+width);
  const positions=[];
  for(let n=0;n<3;n++){
    positions.push(await motto.evaluate(el=>{const t=getComputedStyle(el).transform;return t==='none'?0:new DOMMatrixReadOnly(t).m42;}));
    if(n<2)await page.waitForTimeout(1100);
  }
  assert(Math.max(...positions)-Math.min(...positions)>.15,'Floating motion is absent at '+width);
  await page.emulateMedia({reducedMotion:'reduce'});
  const reduced=await motto.evaluate(el=>({animation:getComputedStyle(el).animationName,transform:getComputedStyle(el).transform}));
  assert.equal(reduced.animation,'none','Reduced-motion preference is ignored');
  console.log('AV_MOTTO_REPORT:'+JSON.stringify({...report,positions,reduced}));
  if(width===390){
    const bytes=await page.screenshot({type:'jpeg',quality:82});
    const b64=bytes.toString('base64');
    for(let offset=0,part=0;offset<b64.length;offset+=4000,part++)console.log('AV_MOTTO_JPEG_390_'+part+':'+b64.slice(offset,offset+4000));
  }
  await context.close();
}
const desktop=await browser.newPage({viewport:{width:1365,height:900}});
await desktop.goto(base,{waitUntil:'domcontentloaded'});
assert.equal(await desktop.locator('[data-av-floating-motto]').isVisible(),false,'Mobile statement appears twice on desktop');
await desktop.close();await browser.close();
console.log('AV_MOTTO_QA_PASSED');
