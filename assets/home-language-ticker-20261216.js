(() => {
  const section = document.getElementById('av-home-translations');
  if (!section) return;
  const rail = section.querySelector('.av-langs-window');
  const track = rail.querySelector('.av-langs-track');
  const main = track.querySelector('.av-langs-row');
  const button = section.querySelector('.av-langs-pause');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const copy = main.cloneNode(true);
  copy.setAttribute('aria-hidden', 'true');
  copy.querySelectorAll('a').forEach(node => { node.tabIndex = -1; });
  let active = false, size = 0, onScreen = false, paused = false, hovering = false, touching = false;
  let holdUntil = 0, frame = 0, previous = 0, fraction = 0;

  function canRun(time) {
    return active && size && onScreen && !document.hidden && !paused && !hovering && !touching &&
      !rail.contains(document.activeElement) && time >= holdUntil;
  }
  function updateButton() {
    button.textContent = paused ? 'Reia' : 'Pauză';
    button.setAttribute('aria-label', paused ? 'Reia derularea limbilor' : 'Pune pe pauză derularea limbilor');
  }
  function loop(time) {
    frame = 0;
    if (!active || !onScreen || document.hidden) { previous = 0; return; }
    if (canRun(time)) {
      if (previous) {
        fraction += Math.min(time - previous, 40) * 0.031;
        const pixels = Math.floor(fraction);
        fraction -= pixels;
        if (pixels) rail.scrollLeft = (rail.scrollLeft + pixels) % size;
      }
      previous = time;
    } else {
      previous = 0;
    }
    wake();
  }
  function wake() {
    if (!frame && active && onScreen && !document.hidden) frame = requestAnimationFrame(loop);
  }
  function motion() {
    active = !reduced.matches;
    if (active) {
      track.append(copy);
      section.dataset.ticker = '';
    } else {
      if (size) rail.scrollLeft %= size;
      copy.remove();
      delete section.dataset.ticker;
    }
    button.hidden = !active;
    wake();
  }

  updateButton();
  button.addEventListener('click', () => { paused = !paused; updateButton(); wake(); });
  rail.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') hovering = true; });
  rail.addEventListener('pointerleave', event => { if (event.pointerType === 'mouse') hovering = false; });
  rail.addEventListener('touchstart', () => { touching = true; }, { passive: true });
  function touchDone() { touching = false; holdUntil = performance.now() + 2400; }
  rail.addEventListener('touchend', touchDone, { passive: true });
  rail.addEventListener('touchcancel', touchDone, { passive: true });
  rail.addEventListener('wheel', () => { holdUntil = performance.now() + 1800; }, { passive: true });
  reduced.addEventListener('change', motion);
  document.addEventListener('visibilitychange', wake);
  new ResizeObserver(() => { size = main.offsetWidth; wake(); }).observe(main);
  new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; wake(); }).observe(rail);
  motion();
})();