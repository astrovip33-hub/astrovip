import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const script = html.match(/<script id="avtv-slider-script">([\s\S]*?)<\/script>/)?.[1];
assert(script, 'The chronological slider script must exist');

function simulate(width, cardWidth, gap) {
  const count = 37, stride = cardWidth + gap;
  const callbacks = [], events = {}, controls = {};
  const label = { textContent: '01 / 37' };
  const button = () => ({ setAttribute() {}, addEventListener() {} });
  const pause = button();
  const track = {
    clientWidth: width,
    scrollWidth: count * stride - gap,
    scrollLeft: 0,
    addEventListener(name, fn) { events[name] = fn; },
    scrollTo({ left, behavior }) {
      assert.equal(behavior, 'instant', 'Paused carousel must move without animation');
      this.scrollLeft = Math.min(this.scrollWidth - this.clientWidth, Math.max(0, left));
      events.scroll?.();
    }
  };
  let layoutReads = 0;
  const cards = Array.from({ length: count }, (_, i) => ({
    getBoundingClientRect() { layoutReads++; return { left: 17 + stride * i - track.scrollLeft, width: cardWidth }; }
  }));
  const dialog = { open: false, addEventListener() {}, querySelector: () => ({}) };
  const root = {
    dataset: {},
    querySelector(selector) {
      if (selector === '.avtv-track') return track;
      if (selector === 'dialog') return dialog;
      if (selector === '.avtv-progress') return label;
      if (selector === '.avtv-pause') return pause;
      return controls[selector] ||= button();
    },
    querySelectorAll(selector) { return selector === '.avtv-card' ? cards : []; },
    addEventListener() {}
  };
  const context = {
    document: { querySelector: () => root },
    window: { addEventListener() {} },
    matchMedia: () => ({ matches: false }),
    IntersectionObserver: class { observe() {} },
    requestAnimationFrame(fn) { callbacks.push(fn); return callbacks.length; },
    setInterval() {}
  };
  runInNewContext(script, context);
  assert.equal(layoutReads, 0, 'Carousel must not force layout during parsing');
  const click = selector => {
    controls[selector].onclick();
    while (callbacks.length) callbacks.shift()();
  };
  return { track, label, click, count, stride };
}

for (const [width, cardWidth, gap] of [[332, 78, 4], [362, 87.5, 4], [780, 190, 8], [1274, 119, 10]]) {
  test(`Chronological carousel navigation and both boundaries at track width ${width}`, () => {
    const { track, label, click, count, stride } = simulate(width, cardWidth, gap);
    click('.avtv-next');
    assert.equal(track.scrollLeft, stride);
    assert.equal(label.textContent, `02 / ${count}`);
    click('.avtv-prev');
    assert.equal(track.scrollLeft, 0);
    assert.equal(label.textContent, `01 / ${count}`);
    click('.avtv-prev');
    assert.equal(track.scrollLeft, track.scrollWidth - track.clientWidth);
    click('.avtv-next');
    assert.equal(track.scrollLeft, 0);
    assert.equal(label.textContent, `01 / ${count}`);
  });
}
