import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import puppeteer from 'puppeteer-core';
import { auditCaseSlider } from './audit_case_slider.mjs';

const base = 'https://astrovip.ro';
const headers = { 'user-agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36 AstroVipAudit/1.0' };
const output = '/tmp/astrovip-production-audit';
await mkdir(output, { recursive: true });
const stamp = process.env.GITHUB_SHA || Date.now();
const report = { pages: [], browsers: [], errors: [] };
const workerSource = await readFile(new URL('../worker-home-ultra.js', import.meta.url), 'utf8');
const expectedRender = workerSource.match(/meta name="astrovip-home-render" content="([^"]+)"/)?.[1];
assert(expectedRender, 'Current Worker render marker missing from source');
const heroSource = await readFile(new URL('../homepage-observatory.js', import.meta.url), 'utf8');
const desktopHero = heroSource.match(/const picture\s*=\s*['"]([^'"]+)['"]/)?.[1];
const mobileHero = heroSource.match(/<source media="\(max-width: 820px\)" srcset="([^"]+)"/)?.[1];
assert(desktopHero && mobileHero && desktopHero !== mobileHero, 'Responsive Hero sources missing');
const get = async path => {
  const url = new URL(path, base);
  url.searchParams.set('audit', stamp);
  const response = await fetch(url, { headers, signal: AbortSignal.timeout(30000) });
  assert.equal(response.status, 200, `${path}: HTTP ${response.status}`);
  return response;
};

// Traverse the submitted sitemap, including all its curated public pages.
const pending = ['/sitemap.xml'];
const seen = new Set();
const pages = new Set();
while (pending.length) {
  const path = pending.pop();
  if (seen.has(path)) continue;
  seen.add(path);
  const xml = await (await get(path)).text();
  assert(/<(?:sitemapindex|urlset)\b[^>]*xmlns=["']http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9["']/.test(xml), `${path}: invalid sitemap document`);
  const locs = [...xml.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/g)];
  assert(locs.length > 0, `${path}: sitemap contains no URLs`);
  for (const match of locs) {
    const url = new URL(match[1].trim());
    assert.equal(url.origin, base, 'Foreign URL in production sitemap');
    if (url.pathname.endsWith('.xml')) pending.push(url.pathname);
    else pages.add(url.href);
  }
}
const localIndex = await readFile(new URL('../sitemap.xml', import.meta.url), 'utf8');
const expectedSitemaps = [...localIndex.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/g)].map(m => new URL(m[1].trim()).pathname);
assert(expectedSitemaps.length > 0 && expectedSitemaps.every(path => seen.has(path)), 'Submitted sitemap index is missing a checked-in component');
assert(pages.size > 0, 'No indexable pages in production sitemap');
console.log('LIVE_SITEMAP', JSON.stringify({ documents: seen.size, urls: pages.size }));
const queue = [...pages];
await Promise.all(Array.from({ length: 4 }, async () => {
  while (queue.length) {
    const url = queue.shift();
    try {
      const response = await get(url);
      const html = await response.text();
      const canonical = [...html.matchAll(/<link\b[^>]*>/gi)].find(m => /rel=["']canonical["']/i.test(m[0]))?.[0].match(/href=["']([^"']+)/i)?.[1];
      assert.equal(canonical, url, `${url}: incorrect canonical`);
      const robots = [...html.matchAll(/<meta\b[^>]*>/gi)].find(m => /name=["']robots["']/i.test(m[0]))?.[0] || '';
      assert(!/noindex/i.test(robots), `${url}: noindex in submitted sitemap`);
      assert(!/noindex/i.test(response.headers.get('x-robots-tag') || ''), `${url}: HTTP noindex`);
      report.pages.push({ url, status: response.status, canonical });
    } catch (error) { report.errors.push(String(error.message)); }
  }
}));
for (const path of ['/robots.txt', '/llms.txt', '/assets/ux-refresh-20261008.css', '/assets/premium-v9/main.js', '/assets/premium-v11/main.js', '/assets/premium-v11/astro-worker.js', '/assets/vendor/swisseph.wasm', '/command-center/editor/', '/command-center/site-builder/']) {
  await get(path);
}
for (const path of ['/api/command/ping', '/api/command/connections']) {
  const response = await fetch(base + path, { headers });
  assert.equal(response.status, 401, `${path}: administrative API must require authentication`);
}
for (const path of ['/package.json', '/worker-home-ultra.js', '/scripts/audit_site_assets.py']) {
  const response = await fetch(base + path, { headers });
  assert.equal(response.status, 404, `${path}: internal source must not be served`);
}

const executablePath = ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(existsSync);
assert(executablePath, 'Chrome executable missing');
const browser = await puppeteer.launch({ executablePath, headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
try {
  for (const width of [1366, 360, 390, 820]) {
    const page = await browser.newPage();
    await page.setUserAgent(headers['user-agent']);
    await page.setViewport({ width, height: 900 });
    await page.evaluateOnNewDocument(() => {
      window.__auditCLS = 0;
      window.__auditShifts = [];
      new PerformanceObserver(list => {
        for (const entry of list.getEntries()) if (!entry.hadRecentInput) {
          window.__auditCLS += entry.value;
          window.__auditShifts.push({ value: entry.value, time: entry.startTime, nodes: entry.sources.map(s => ({node: s.node?.id || String(s.node?.className || '').slice(0, 80), before: s.previousRect, after: s.currentRect})) });
        }
      }).observe({ type: 'layout-shift', buffered: true });
    });
    const errors = [];
    const failedResources = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => {
      if (response.url().startsWith(base + '/assets/') && response.status() >= 400) failedResources.push({ url: response.url(), status: response.status() });
    });
    await page.goto(`${base}/?audit_browser=${stamp}`, { waitUntil: 'networkidle2', timeout: 90000 });
    await new Promise(resolve => setTimeout(resolve, 1500));
    const state = await page.evaluate(() => {
      const hero = document.querySelector('#astrovip-hero');
      const image = hero?.querySelector('#av-orbit-hero img');
      const bar = document.getElementById('av-home-payment-cta');
      const cards = document.querySelectorAll('#av-chrono-ticker .avtv-card');
      return {
        width: innerWidth, overflow: document.documentElement.scrollWidth > innerWidth + 1,
        heroVisible: !!hero && hero.getBoundingClientRect().height > 100,
        imageLoaded: !!image && image.complete && image.naturalWidth > 1,
        heroImage: image?.currentSrc,
        paymentVisible: !!bar && bar.getBoundingClientRect().height > 40,
        paymentLink: bar?.querySelector('a')?.href,
        bookingLink: hero?.querySelector('#av-home-hero-actions .av-orbit-cta')?.href,
        cards: cards.length,
        count: document.querySelector('#av-chrono-ticker .avtv-progress')?.textContent,
        cls: window.__auditCLS, shifts: window.__auditShifts,
        render: document.querySelector('meta[name="astrovip-home-render"]')?.content
      };
    });
    console.log('BROWSER_STATE', JSON.stringify(state));
    report.browsers.push({ ...state, errors, failedResources });
    assert.equal(state.render, expectedRender, 'Stale production Worker');
    assert(!state.overflow, `${width}: horizontal overflow`);
    assert(state.heroVisible && state.imageLoaded, `${width}: hero missing`);
    assert.equal(new URL(state.heroImage).pathname, width <= 820 ? mobileHero : desktopHero, `${width}: incorrect responsive Hero asset`);
    assert(state.paymentVisible && state.paymentLink?.startsWith('https://buy.stripe.com/'), `${width}: payment missing`);
    assert.equal(state.bookingLink, base + '/booking/', `${width}: Hero booking link missing`);
    assert(state.cards >= 37, `${width}: Chronological case studies missing`);
    assert.deepEqual(errors, [], 'Uncaught browser exceptions');
    assert.deepEqual(failedResources, [], 'Broken first-party resources');
    // Close the consent panel before testing navigation; no optional tracking is enabled.
    await page.evaluate(() => document.getElementById('av-consent-reject')?.click());
    await page.click('#hamb');
    assert(await page.$eval('#menu', menu => menu.getBoundingClientRect().height > 0 && !menu.inert), `${width}: menu did not open`);
    await page.keyboard.press('Escape');
    assert(await page.$eval('#menu', menu => !menu.classList.contains('open') && menu.getBoundingClientRect().height === 0), `${width}: menu did not close visually`);
    const carousel = await auditCaseSlider(page, { beforePath: `${output}/carousel-${width}-before.png`, afterPath: `${output}/carousel-${width}-next.png` });
    report.browsers.at(-1).carousel = carousel;
    assert.deepEqual(errors, [], 'Uncaught browser exceptions during interactions');
    assert.deepEqual(failedResources, [], 'Broken first-party resources during interactions');
    await page.screenshot({ path: `${output}/production-${width}.png`, fullPage: false });
    await page.close();
  }
} finally {
  await browser.close();
  await writeFile(`${output}/report.json`, JSON.stringify(report, null, 2));
}
console.log('PRODUCTION_AUDIT', JSON.stringify({ pages: report.pages.length, browserWidths: report.browsers.map(r => r.width), errors: report.errors }));
assert.equal(report.errors.length, 0, 'Production page audit found errors');