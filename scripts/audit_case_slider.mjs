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
      count: cards.length, links, validDates: cards.every(card => /^\d{4}-\d{2}-\d{2}$/.test(card.querySelector('time')?.dateTime || '')),
      videos: cards.filter(card => card.querySelector('button[data-video-src]')).length,
      progress: root.querySelector('.avtv-progress')?.textContent.trim(),
      stopped: root.querySelector('.avtv-pause')?.getAttribute('aria-pressed'),
      display: css.display, overflowX: css.overflowX,
      trackWidth: track.clientWidth, scrollWidth: track.scrollWidth, scroll: track.scrollLeft,
      cardWidth: first?.width || 0, cardHeight: first?.height || 0,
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
  assert.equal(before.stopped, 'true', 'Carousel should be paused by default');
  assert.equal(before.progress, `01 / ${before.count}`, 'Initial carousel counter invalid');
  if (beforePath) await (await page.$(selector)).screenshot({ path: beforePath });

  const previous = selector + ' .avtv-prev';
  const next = selector + ' .avtv-next';
  await page.click(next);
  await page.waitForFunction((initial, total) => {
    const root = document.querySelector('#av-chrono-ticker');
    return root.querySelector('.avtv-track').scrollLeft > initial + 20 &&
      root.querySelector('.avtv-progress').textContent.trim() === `02 / ${total}`;
  }, { timeout: 10000 }, before.scroll, before.count);
  const after = await read();
  assert(after.scroll > before.scroll, 'Next must advance the carousel');
  if (afterPath) await (await page.$(selector)).screenshot({ path: afterPath });
  await page.click(previous);
  await page.waitForFunction((initial, total) => {
    const root = document.querySelector('#av-chrono-ticker');
    return Math.abs(root.querySelector('.avtv-track').scrollLeft - initial) <= 5 &&
      root.querySelector('.avtv-progress').textContent.trim() === `01 / ${total}`;
  }, { timeout: 10000 }, before.scroll, before.count);
  // From the start, Previous wraps to the end. Multiple cards may fit on
  // screen, so the counter represents the leading card, not the last card.
  await page.click(previous);
  await page.waitForFunction(() => {
    const track = document.querySelector('#av-chrono-ticker .avtv-track');
    const last = track.lastElementChild.getBoundingClientRect();
    const bounds = track.getBoundingClientRect();
    return track.scrollWidth - track.clientWidth - track.scrollLeft <= 5 &&
      last.left >= bounds.left - 4 && last.right <= bounds.right + 4;
  }, { timeout: 10000 });
  const end = await read();
  assert(end.lastVisible, 'The final study is unreachable');
  return { count: before.count, videos: before.videos, width: before.trackWidth, cardWidth: before.cardWidth, start: before.progress, next: after.progress, end: end.progress };
}

async function main() {
  const executablePath = ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(existsSync);
  assert(executablePath, 'Chrome executable missing');
  const browser = await puppeteer.launch({ executablePath, headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await page.setUserAgent('Mozilla/5.0 (Linux; Android 16; Mobile) AppleWebKit/537.36 Chrome/141.0 Mobile Safari/537.36 AstroVipSliderHealth/3.0');
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(`https://astrovip.ro/?case-slider-health=${Date.now()}`, { waitUntil: 'domcontentloaded', timeout: 90000 });
    await page.evaluate(() => document.getElementById('av-consent-reject')?.click());
    const report = await auditCaseSlider(page, { beforePath: '/tmp/case-slider-mobile-before.png', afterPath: '/tmp/case-slider-mobile-after-next.png' });
    assert.deepEqual(errors, [], 'Uncaught browser errors');
    console.log('LIVE CHRONOLOGICAL SLIDER OK', JSON.stringify(report));
  } finally { await browser.close(); }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await main();
}
