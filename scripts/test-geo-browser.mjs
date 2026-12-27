// Render the acquisition content with JavaScript disabled, as a basic crawler
// would see it. Keep the HTTP server and browser in the same test process.
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { chromium } from 'playwright';

const root = resolve('.');
const routes = ['consultatie-astrologica', 'sinastrie', 'harta-natala',
  'astrocartografie', 'relocare-geografica', 'numerologie'];
const types = { '.css': 'text/css', '.html': 'text/html', '.js': 'application/javascript', '.png': 'image/png' };
const server = createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const path = resolve(root, '.' + pathname + (pathname.endsWith('/') ? 'index.html' : ''));
    if (!path.startsWith(root + sep)) { response.writeHead(403).end(); return; }
    const body = await readFile(path);
    response.writeHead(200, { 'content-type': types[extname(path)] || 'application/octet-stream' }).end(body);
  } catch { response.writeHead(404).end(); }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;
let browser;
try {
  browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.route('**/*', route => route.request().url().startsWith(origin)
    ? route.continue() : route.abort());
  await mkdir('test-results/geo', { recursive: true });
  let checked = 0;
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      const response = await page.goto(`${origin}/${route}/`, { waitUntil: 'load' });
      assert.equal(response.status(), 200);
      const result = await page.evaluate(() => {
        const table = document.querySelector('.av-answer-table');
        const rect = table.getBoundingClientRect();
        const wrap = table.parentElement.getBoundingClientRect();
        return { h1: document.querySelectorAll('h1').length,
          visible: rect.width > 0 && rect.height > 0,
          fits: rect.left >= 0 && rect.right <= innerWidth + 1 && rect.width <= wrap.width + 1,
          cells: [...table.querySelectorAll('tbody th,td')].every(cell => cell.scrollWidth <= cell.clientWidth + 1),
          labeledCells: [...table.querySelectorAll('td')].every(cell => Boolean(cell.dataset.label)),
          readableLabelColumn: table.querySelector('tbody th').getBoundingClientRect().width >= rect.width * .29 };
      });
      assert.deepEqual(result, { h1: 1, visible: true, fits: true, cells: true, labeledCells: true, readableLabelColumn: true }, `${route} at ${width}px`);
      await page.locator('.av-answer-table').scrollIntoViewIfNeeded();
      await page.screenshot({ path: `test-results/geo/${route}-${width}.png` });
      checked++;
    }
  }
  console.log(`GEO browser checks: ${checked} page/viewport combinations passed; JavaScript disabled.`);
} finally {
  if (browser) await browser.close();
  await new Promise(resolve => server.close(resolve));
}

// Temporary live diagnostics on the approved AstroVip public homepage. No writes or clicks.
const mobileBrowser = await chromium.launch({ headless: true });
try {
  for (const target of ['https://astrovip.ro/','https://perf-mobile-lcp-cls-20261227-astrovip.astrovip33.workers.dev/']) {
    const slow = true;
    const context = await mobileBrowser.newContext({
      viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true,
      deviceScaleFactor: 2, serviceWorkers: 'block'
    });
    try {
      const probe = await context.newPage();
      await probe.addInitScript(() => {
        const nodeKey = el => {
          if (!el) return null;
          if (el.id) return '#' + el.id;
          const cls = (typeof el.className === 'string' ? el.className : el.getAttribute?.('class') || '').trim().split(/\s+/).slice(0, 3).join('.');
          return el.tagName + (cls ? '.' + cls : '');
        };
        try { localStorage.setItem('astrovip_consent_v2', JSON.stringify({v:2,analytics:false,ads:false,ts:Date.now()})); } catch {}
        const report = window.__avPerfProbe = { shifts: [], lcp: [], paints: [] };
        for (const type of ['layout-shift', 'largest-contentful-paint', 'paint']) {
          try {
            new PerformanceObserver(list => {
              for (const e of list.getEntries()) {
                if (type === 'layout-shift' && !e.hadRecentInput) {
                  report.shifts.push({ t: Math.round(e.startTime), value: e.value, nodes: (e.sources || []).map(s => ({ node: nodeKey(s.node), parent: nodeKey(s.node?.parentElement), old: [s.previousRect.x,s.previousRect.y,s.previousRect.width,s.previousRect.height], next: [s.currentRect.x,s.currentRect.y,s.currentRect.width,s.currentRect.height] })) });
                } else if (type === 'largest-contentful-paint') {
                  report.lcp.push({ t: Math.round(e.startTime), render: Math.round(e.renderTime), load: Math.round(e.loadTime), size: e.size, node: nodeKey(e.element), parent: nodeKey(e.element?.parentElement), url: e.url ? new URL(e.url).pathname : '' });
                } else if (type === 'paint') {
                  report.paints.push({ name:e.name, t:Math.round(e.startTime) });
                }
              }
            }).observe({ type, buffered: true });
          } catch {}
        }
      });
      const cdp = await context.newCDPSession(probe);
      if (slow) {
        await cdp.send('Network.enable');
        await cdp.send('Network.emulateNetworkConditions', { offline:false, latency:150, downloadThroughput:200000, uploadThroughput:100000, connectionType:'cellular4g' });
        await cdp.send('Emulation.setCPUThrottlingRate', { rate:4 });
      }
      const response = await probe.goto(target, { waitUntil: 'domcontentloaded', timeout: 60000 });
      await probe.waitForTimeout(9000);
      const measured = await probe.evaluate(() => {
        const nav = performance.getEntriesByType('navigation')[0];
        const resources = performance.getEntriesByType('resource').filter(e => new URL(e.name).origin === location.origin)
          .map(e => ({ p:new URL(e.name).pathname, type:e.initiatorType, start:Math.round(e.startTime), end:Math.round(e.responseEnd), bytes:e.transferSize }))
          .sort((a,b) => b.bytes-a.bytes).slice(0, 18);
        return {...window.__avPerfProbe, viewport:[innerWidth,innerHeight], hero:document.querySelector('#astrovip-hero .avobs-portrait img')?.currentSrc, preloads:[...document.querySelectorAll('link[rel=preload][as=image]')].map(e=>({path:e.getAttribute('href'),media:e.media})), videoPoster:document.querySelector('#av-chrono-ticker dialog video')?.getAttribute('poster'), cards:document.querySelectorAll('#av-chrono-ticker article').length, overflow:document.documentElement.scrollWidth>innerWidth+1, navigation:{redirects:nav.redirectCount, responseStart:Math.round(nav.responseStart), domInteractive:Math.round(nav.domInteractive), transfer:nav.transferSize}, resources};
      });
      console.log('ASTROVIP_MOBILE_DIAG ' + JSON.stringify({target,slow,status:response?.status(), ...measured}));
      await probe.screenshot({path:'test-results/geo/mobile-'+(target.includes('workers.dev')?'stage2-preview':'production')+'.png'});
    } catch (e) {
      console.log('ASTROVIP_MOBILE_DIAG_ERROR ' + String(e));
    } finally { await context.close(); }
  }
} finally { await mobileBrowser.close(); }
