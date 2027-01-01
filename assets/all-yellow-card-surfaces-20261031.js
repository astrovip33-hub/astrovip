/* AstroVip — approved gold→cyan gradient + mobile contact menu. Bounded, low-cost runtime. */
(() => {
  'use strict';

  const CARD_HINT = /(card|cta|tile|panel|offer|service|interest|booking|payment|paybar|actions|feature|benefit|case|review|testimonial|consult|price|premium)/i;
  const ROOT_SELECTORS = ['#av-mobile-approved-home', 'main', '#astrovip-footer'];

  const rgbToHsl = (r, g, b) => {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        default: h = (r - g) / d + 4;
      }
      h *= 60;
    }
    return [h, s * 100, l * 100];
  };

  const isGoldRgb = (r, g, b, a = 1) => {
    if (a <= 0.05) return false;
    const [h, s, l] = rgbToHsl(r, g, b);
    return h >= 32 && h <= 66 && s >= 28 && l >= 28 && l <= 92;
  };

  const extractRgb = value => {
    const out = [];
    const re = /rgba?\(\s*(\d{1,3})\s*[, ]\s*(\d{1,3})\s*[, ]\s*(\d{1,3})(?:\s*[,\/]\s*([\d.]+))?\s*\)/gi;
    let m;
    while ((m = re.exec(value || ''))) out.push([+m[1], +m[2], +m[3], m[4] == null ? 1 : +m[4]]);
    return out;
  };

  const hasCardContext = (el, root) => {
    for (let node = el; node && node !== root.parentElement; node = node.parentElement) {
      const key = `${node.id || ''} ${typeof node.className === 'string' ? node.className : ''}`;
      if (CARD_HINT.test(key)) return true;
      if (node === root) break;
    }
    return false;
  };

  const isYellowSurface = style => {
    // A clipped gradient colors glyphs, not the element's surface.
    if (String(style.backgroundClip || style.webkitBackgroundClip || '').split(',').some(value => value.trim() === 'text')) return false;
    if (extractRgb(style.backgroundColor).some(c => isGoldRgb(...c))) return true;
    if (style.backgroundImage && style.backgroundImage !== 'none') {
      const stops = extractRgb(style.backgroundImage);
      if (stops.length && stops.every(c => isGoldRgb(...c))) return true;
    }
    return false;
  };

  // Process a bounded number of nodes per idle slice to avoid long main-thread tasks.
  let gradientScanActive = false;
  let gradientRescanRequested = false;
  const scheduleIdle = callback => {
    if ('requestIdleCallback' in window) window.requestIdleCallback(callback, {timeout: 4500});
    else setTimeout(callback, 32);
  };
  const applyGoldGradient = () => {
    if (gradientScanActive) { gradientRescanRequested = true; return; }
    gradientScanActive = true;
    const roots = ROOT_SELECTORS.flatMap(selector => [...document.querySelectorAll(selector)]).filter((root, i, all) => !all.some((other, j) => i !== j && other.contains(root)));
    let rootIndex = 0;
    let nodes = null;
    let nodeIndex = 0;
    const step = deadline => {
      let processed = 0;
      const matches = [];
      const started = performance.now();
      const mobile = window.innerWidth <= 820;
      const maxNodes = mobile ? 20 : 32;
      const timeBudget = mobile ? 6 : 9;
      const canContinue = () => processed < maxNodes &&
        (processed < 4 || (performance.now() - started < timeBudget &&
          (!deadline || deadline.didTimeout || deadline.timeRemaining() > 1)));
      // Read all computed styles in this slice before changing any classes.
      // Interleaving reads and writes forces a new style recalculation per match.
      while (rootIndex < roots.length && canContinue()) {
        const root = roots[rootIndex];
        if (!nodes) { nodes = root.querySelectorAll('*'); nodeIndex = 0; }
        while (nodeIndex < nodes.length && canContinue()) {
          const el = nodes[nodeIndex++];
          processed++;
          if (!(el instanceof HTMLElement) || el.hasAttribute('data-av-no-card-gradient') || el.classList.contains('av-all-yellow-card-gradient')) continue;
          if (!hasCardContext(el, root)) continue;
          if (isYellowSurface(getComputedStyle(el))) matches.push(el);
        }
        if (nodeIndex >= nodes.length) { rootIndex++; nodes = null; }
      }
      for (const el of matches) el.classList.add('av-all-yellow-card-gradient');
      if (rootIndex < roots.length) scheduleIdle(step);
      else {
        gradientScanActive = false;
        if (gradientRescanRequested) { gradientRescanRequested = false; scheduleIdle(applyGoldGradient); }
      }
    };
    scheduleIdle(step);
  };

  const installContactMenuGroup = () => {
    const menu = document.getElementById('menu');
    if (!menu || menu.querySelector('.av-menu-contact-group')) return Boolean(menu);

    const detailsRows = [...menu.children].filter(el => el.tagName === 'DETAILS');
    if (!detailsRows.length) return false;

    const details = document.createElement('details');
    details.className = 'av-menu-group av-menu-contact-group';
    const summary = document.createElement('summary');
    summary.textContent = 'Contact';
    summary.setAttribute('aria-label', 'Contact AstroVip');

    const links = document.createElement('div');
    links.className = 'av-menu-group-links';
    [
      ['Telefon · 0722 128 220', 'tel:+40722128220'],
      ['WhatsApp · mesaj direct', 'https://wa.me/40722128220'],
      ['Email · contact@astrovip.ro', 'mailto:contact@astrovip.ro'],
      ['Adresă · Bulevardul Unirii 33', 'https://www.google.com/maps?cid=15612666586801751925']
    ].forEach(([label, href]) => {
      const a = document.createElement('a');
      a.href = href;
      a.textContent = label;
      if (/^https?:/i.test(href)) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      links.appendChild(a);
    });

    const hours = document.createElement('span');
    hours.className = 'av-menu-contact-hours';
    hours.textContent = 'Program · Luni–Vineri · 10:00–17:00';
    links.appendChild(hours);
    details.append(summary, links);

    menu.querySelector('a[href="#contact"]')?.remove();
    const more = detailsRows.find(el => /^\s*Mai multe\s*$/i.test((el.querySelector(':scope > summary')?.textContent || '').trim()));
    menu.insertBefore(details, more || null);

    details.addEventListener('toggle', () => {
      if (!details.open) return;
      [...menu.children].forEach(node => {
        if (node !== details && node.tagName === 'DETAILS' && node.open) node.open = false;
      });
    });

    if (!document.getElementById('av-menu-contact-hours-css')) {
      const style = document.createElement('style');
      style.id = 'av-menu-contact-hours-css';
      style.textContent = '#menu .av-menu-contact-group{display:block!important;visibility:visible!important;opacity:1!important}#menu .av-menu-contact-hours{display:block;padding:10px 14px 12px;color:#26384a;font:800 12px/1.35 Inter,system-ui,-apple-system,"Segoe UI",sans-serif;opacity:.82}';
      document.head.appendChild(style);
    }
    return true;
  };

  const start = () => {
    // Preserve menu interaction immediately; defer expensive computed-style scans
    // until the initial mobile render has completed.
    installContactMenuGroup();
    const scheduleGradient = () => {
      if ('requestIdleCallback' in window) {
        window.requestIdleCallback(applyGoldGradient, {timeout: 4500});
      } else {
        setTimeout(applyGoldGradient, 2500);
      }
    };
    // The homepage exposes a first-render lifecycle. Menu interactions above
    // remain immediate; decorative card detection waits for the initial paint.
    if (location.pathname === '/' && document.documentElement.getAttribute('data-av-motion-budget') === 'boot') {
      document.addEventListener('av-home-motion-ready', scheduleGradient, {once:true});
    } else scheduleGradient();
    // Recheck actual card additions rather than unrelated planetary/timer nodes.
    let lateCardsAdded = false;
    const candidateSelector = ['card','cta','tile','panel','offer','service','interest','booking','payment','paybar','actions','feature','benefit','case','review','testimonial','consult','price','premium']
      .flatMap(value => ['[class*="'+value+'" i]','[id*="'+value+'" i]']).join(',');
    const lateObserver = new MutationObserver(records => {
      if(lateCardsAdded)return;
      const roots=ROOT_SELECTORS.flatMap(selector=>[...document.querySelectorAll(selector)]);
      lateCardsAdded=records.some(record=>[...record.addedNodes].some(node=>{
        if(!(node instanceof HTMLElement))return false;
        const root=roots.find(value=>value.contains(node));
        return !!root&&(hasCardContext(node,root)||!!node.querySelector(candidateSelector));
      }));
    });
    lateObserver.observe(document.body, {childList: true, subtree: true});
    setTimeout(() => {
      lateObserver.disconnect();
      if (lateCardsAdded) scheduleGradient();
    }, 6000);
    if (!document.getElementById('menu')) {
      const observer = new MutationObserver(() => {
        if (installContactMenuGroup()) observer.disconnect();
      });
      observer.observe(document.body, {childList: true, subtree: true});
      setTimeout(() => observer.disconnect(), 3000);
    }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once: true});
  else start();
})();
