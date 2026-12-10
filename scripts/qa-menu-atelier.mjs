import assert from 'node:assert/strict';
import { chromium, request } from 'playwright';
import { MENU_LUX_REVISION } from '../mobile-menu-lux-cards.js';

const base = 'https://astrovip-preview-ux-compact.astrovip33.workers.dev/';
const api = await request.newContext();
let ready = false;
for (let attempt = 0; attempt < 75; attempt++) {
  const response = await api.get(base + '?menu-qa=' + process.env.GITHUB_SHA);
  const html = await response.text();
  if (response.ok() && html.includes('data-av-menu-cards="' + MENU_LUX_REVISION + '"')) { ready = true; break; }
  await new Promise(resolve => setTimeout(resolve, 2000));
}
await api.dispose();
assert(ready, 'The requested menu revision did not reach preview.');

function emitJpeg(width, state, bytes) {
  const b64 = bytes.toString('base64');
  for (let offset = 0, part = 0; offset < b64.length; offset += 4000, part++) {
    console.log('AV_MENU_JPEG_' + width + '_' + state + '_' + part + ':' + b64.slice(offset, offset + 4000));
  }
}
const browser = await chromium.launch({headless:true});
for (const width of [360,390]) {
  const context = await browser.newContext({viewport:{width,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true,locale:'ro-RO',reducedMotion:'reduce'});
  const page = await context.newPage();
  await page.goto(base + '?menu-qa=' + process.env.GITHUB_SHA, {waitUntil:'domcontentloaded'});
  await page.evaluate(() => document.fonts.ready);
  const reject = page.getByRole('button',{name:'Respinge opționale',exact:true});
  if (await reject.isVisible().catch(()=>false)) await reject.click();
  await page.locator('#hamb').click();
  const menu = page.locator('#menu');
  await menu.waitFor({state:'visible'});
  await page.waitForTimeout(250);
  const report = await page.evaluate(() => {
    const menu = document.querySelector('#menu');
    const cards = Array.from(menu.querySelectorAll(':scope>a,:scope>details>summary'));
    return {
      width:innerWidth,clientWidth:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth,
      menuWidth:menu.getBoundingClientRect().width,menuScrollWidth:menu.scrollWidth,menuClientWidth:menu.clientWidth,
      revision:menu.getAttribute('data-av-menu-cards'),
      cards:cards.map(el=>({label:el.textContent.trim(),height:el.getBoundingClientRect().height,overflow:el.scrollWidth>el.clientWidth+1,color:getComputedStyle(el).color,font:getComputedStyle(el).font})),
      plusContent:getComputedStyle(menu.querySelector('summary'),'::after').content
    };
  });
  assert(report.scrollWidth <= report.clientWidth+1,'Page overflow at '+width);
  assert(report.menuScrollWidth <= report.menuClientWidth+1,'Menu overflow at '+width);
  assert(report.cards.every(card=>card.height>=43.5&&!card.overflow),'Clipped label or small touch target at '+width);
  console.log('AV_MENU_REPORT:'+JSON.stringify(report));
  if (width===390) emitJpeg(width,'closed',await page.screenshot({type:'jpeg',quality:82}));
  const astrology = menu.locator(':scope>details>summary').filter({hasText:/^Astrologie$/});
  await astrology.click();
  assert(await astrology.evaluate(el=>el.parentElement.open),'Astrology disclosure did not open');
  const nested = await menu.locator('details[open] .av-menu-group-links a').evaluateAll(elements=>elements.map(el=>({label:el.textContent.trim(),height:el.getBoundingClientRect().height,overflow:el.scrollWidth>el.clientWidth+1})));
  assert(nested.length>0&&nested.every(el=>el.height>=43.5&&!el.overflow),'Submenu text does not fit at '+width);
  console.log('AV_MENU_NESTED:'+JSON.stringify({width,links:nested}));
  if (width===390) emitJpeg(width,'expanded',await page.screenshot({type:'jpeg',quality:82}));
  await page.keyboard.press('Escape');
  assert.equal(await menu.evaluate(el=>el.classList.contains('open')),false,'Escape did not close the menu');
  await page.locator('#hamb').click();
  await menu.locator('.av-pro-menu-close').click();
  assert.equal(await menu.evaluate(el=>el.classList.contains('open')),false,'Close button did not close the menu');
  await context.close();
}
await browser.close();
console.log('AV_MENU_QA_PASSED');
