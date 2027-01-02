/* AstroVIP — contor public de trafic (footer).
   Heartbeat anonim la 30s. Fără cookies: ID aleator per tab, în sessionStorage.
   Dacă endpointul pică, contorul se ascunde și pagina rămâne neatinsă. */
(function () {
  'use strict';
  var el = document.getElementById('av-traffic-counter');
  if (!el || !window.fetch) return;
  if (/bot|crawl|spider|headless|lighthouse/i.test(navigator.userAgent || '')) return;

  var id = null;
  try {
    id = sessionStorage.getItem('av-tc-id');
    if (!id) {
      id = (window.crypto && crypto.randomUUID)
        ? crypto.randomUUID()
        : 'tc-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 14);
      sessionStorage.setItem('av-tc-id', id);
    }
  } catch (e) {
    id = 'tc-' + Math.random().toString(36).slice(2, 18);
  }

  var nowEl = el.querySelector('[data-av-tc-now]');
  var labelEl = el.querySelector('[data-av-tc-now-label]');
  var todayEl = el.querySelector('[data-av-tc-today-count]');
  var failures = 0;
  var timer = null;

  function hide() {
    var wrap = document.getElementById('av-traffic-counter-wrap');
    if (wrap) wrap.style.display = 'none';
    if (timer) clearInterval(timer);
  }

  function beat() {
    if (document.hidden) return; // nu numărăm taburile ascunse
    fetch('/api/traffic/heartbeat', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ id: id }),
      keepalive: true,
      credentials: 'omit'
    }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    }).then(function (d) {
      if (!d || d.bot || !(d.now >= 1)) { hide(); return; }
      failures = 0;
      nowEl.textContent = d.now;
      labelEl.textContent = d.now === 1 ? el.getAttribute('data-av-tc-now-one')
                                        : el.getAttribute('data-av-tc-now-many');
      todayEl.textContent = d.today;
      el.classList.add('av-tc-on');
    }).catch(function () {
      failures += 1;
      if (failures >= 2 && !el.classList.contains('av-tc-on')) hide();
    });
  }

  beat();
  timer = setInterval(beat, 30000);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) beat();
  });
})();
