import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

export async function auditCaseSlider(page, { beforePath, afterPath } = {}) {
  const selector = '#av-chrono-ticker[data-avtv-slider]';
  await page.waitForSelector(selector, { visible: true, timeout: 30000 });
  const read = () => page.$eval(selector, root => {
    const track = root.querySelector('.avtv-track');
    const cards = [...track.querySelectorAll('.avtv-card')];
    const first = cards[0]?.getBoundingClientRect();
    const last = cards.at(-1)?.getBoundingClientRect();
    const bounds = track.getBoundingClientRect();
    const css = getComputedStyle(track);
    const links = cards.map(card => card.querySelector('a.avtv-event-card')?.href || '');
    return {
      count: cards.length, viewport: innerWidth, bounds: { left: bounds.left, right: bounds.right }, links, validDates: cards.every(card => /^\d{4}-\d{2}-\d{2}$/.test(card.querySelector('time')?.dateTime || '')),
      videos: cards.filter(card => card.querySelector('button[data-video-src]')).length,
      progress: root.querySelector('.avtv-progress')?.textContent.trim(),
      stopped: root.querySelector('.avtv-pause')?.getAttribute('aria-pressed'),
      display: css.display, overflowX: css.overflowX,
      trackWidth: track.clientWidth, scrollWidth: track.scrollWidth, scroll: track.scrollLeft,
      cardWidth: first?.width || 0, cardHeight: first?.height || 0,
      geometry: cards.every(card => { const r = card.getBoundingClientRect(), art = card.querySelector('.avtv-art')?.getBoundingClientRect(), copy = card.querySelector('.avtv-copy')?.getBoundingClientRect(); return r.width > 0 && r.height > 0 && art?.height > 0 && copy?.height > 0 && art.width <= r.width + 2 && copy.width <= r.width + 2; }),
      lastVisible: !!last && last.left >= bounds.left - 4 && last.right <= bounds.right + 4,
      nav: ['.avtv-prev','.avtv-next','.avtv-pause'].every(s => {
        const button = root.querySelector(s);
        return button && button.getBoundingClientRect().width > 0 && !button.disabled;
      }),
      legacyVisible: !!document.querySelector('#studii-de-caz-home .av-case-showcase-grid')?.getBoundingClientRect().height
    };
  });
  const before = await read();
  assert(before.count >= 37, 'Chronological studies missing');
  assert.equal(new Set(before.links).size, before.count, 'Duplicated study links');
  assert(before.links.every(link => link.startsWith('https://astrovip.ro/studii-de-caz/')), 'Broken case-study link');
  assert(before.validDates && before.videos >= 9, 'Study dates or published video controls missing');
  assert(before.nav && !before.legacyVisible, 'Carousel navigation missing or duplicate legacy slider visible');
  assert.equal(before.display, 'flex', 'Carousel layout must remain horizontal');
  assert(['auto', 'scroll'].includes(before.overflowX), 'Carousel must remain scrollable');
  assert(before.scrollWidth > before.trackWidth && before.cardWidth > 0 && before.cardHeight > 0, 'Carousel geometry invalid');
  assert(before.bounds.left >= -2 && before.bounds.right <= before.viewport + 2, 'Carousel extends beyond viewport');
  assert(before.geometry, 'Case-study card image or text footprint is invalid');
  assert.equal(before.stopped, 'true', 'Carousel should be paused by default');
  assert.equal(before.progress, `01 / ${before.count}`, 'Initial carousel counter invalid');
  if (beforePath) await (await page.$(selector)).screenshot({ path: beforePath });

  const previous = selector + ' .avtv-prev';
  const next = selector + ' .avtv-next';
  // Center the real control before clicking; the sticky header must not
  // intercept clicks in an emulated narrow viewport.
  const clickNav = async button => {
    await page.$eval(button, el => el.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' }));
    await page.waitForFunction(sel => {
      const el = document.querySelector(sel);
      const r = el.getBoundingClientRect();
      const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return hit && (hit === el || el.contains(hit));
    }, { timeout: 10000 }, button);
    await page.click(button);
  };
  const wait = async (label, condition, ...args) => {
    try { await page.waitForFunction(condition, { timeout: 10000 }, ...args); }
    catch (error) {
      console.error('SLIDER_FAILURE', label, JSON.stringify(await read()));
      throw error;
    }
  };
  const atFirst = (initial, total) => {
    const root = document.querySelector('#av-chrono-ticker');
    return Math.abs(root.querySelector('.avtv-track').scrollLeft - initial) <= 5 &&
      root.querySelector('.avtv-progress').textContent.trim() === `01 / ${total}`;
  };
  await clickNav(next);
  await wait('next', (initial, total) => {
    const root = document.querySelector('#av-chrono-ticker');
    return root.querySelector('.avtv-track').scrollLeft > initial + 20 &&
      root.querySelector('.avtv-progress').textContent.trim() === `02 / ${total}`;
  }, before.scroll, before.count);
  const after = await read();
  assert(after.scroll > before.scroll, 'Next must advance the carousel');
  if (afterPath) await (await page.$(selector)).screenshot({ path: afterPath });
  await clickNav(previous);
  await wait('previous', atFirst, before.scroll, before.count);
  // From the start, Previous wraps to the end. Multiple cards may fit on
  // screen, so the counter represents the leading card, not the last card.
  await clickNav(previous);
  await wait('wrap to last', () => {
    const track = document.querySelector('#av-chrono-ticker .avtv-track');
    const last = track.lastElementChild.getBoundingClientRect();
    const bounds = track.getBoundingClientRect();
    return track.scrollWidth - track.clientWidth - track.scrollLeft <= 5 &&
      last.left >= bounds.left - 4 && last.right <= bounds.right + 4;
  });
  const end = await read();
  assert(end.lastVisible, 'The final study is unreachable');
  await clickNav(next);
  await wait('wrap to first', atFirst, before.scroll, before.count);
  return { count: before.count, videos: before.videos, width: before.trackWidth, cardWidth: before.cardWidth, start: before.progress, next: after.progress, end: end.progress, wrap: (await read()).progress };
}

async function main() {
  const executablePath = ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(existsSync);
  assert(executablePath, 'Chrome executable missing');
  const browser = await puppeteer.launch({ executablePath, headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
  try {
    const widths = (process.env.ASTROVIP_SLIDER_WIDTHS || '390').split(',').map(Number);
    assert(widths.length && widths.every(width => Number.isInteger(width) && width >= 320 && width <= 820), 'Invalid mobile viewport');
    const prefix = process.env.ASTROVIP_SLIDER_SCREENSHOT_PREFIX;
    for (const width of widths) {
      const page = await browser.newPage();
      try {
        await page.setViewport({ width, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
        await page.setUserAgent('Mozilla/5.0 (Linux; Android 16; Mobile) AppleWebKit/537.36 Chrome/141.0 Mobile Safari/537.36 AstroVipSliderHealth/3.0');
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        await page.goto(`https://astrovip.ro/?case-slider-health=${Date.now()}-${width}`, { waitUntil: 'domcontentloaded', timeout: 90000 });
        await page.evaluate(() => document.getElementById('av-consent-reject')?.click());
        const report = await auditCaseSlider(page, {
          beforePath: prefix ? `${prefix}-${width}-before.png` : '/tmp/case-slider-mobile-before.png',
          afterPath: prefix ? `${prefix}-${width}-after-next.png` : '/tmp/case-slider-mobile-after-next.png'
        });
        assert.deepEqual(errors, [], 'Uncaught browser errors');
        console.log('LIVE CHRONOLOGICAL SLIDER OK', JSON.stringify({ viewport: width, ...report }));
      } finally { await page.close(); }
    }
  } finally { await browser.close(); }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await main();
}
