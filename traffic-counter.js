// AstroVIP — contor public de trafic în footer (2027-01-02)
// Heartbeat anonim -> Durable Object. Fără cookies, fără IP, fără date personale.
// ID-ul de sesiune e aleator, generat în browser (sessionStorage), iar în
// Durable Object se păstrează doar un hash SHA-256 trunchiat al lui.

const ONLINE_WINDOW_MS = 75_000; // heartbeat la 30s; expiră după 75s fără semnal
const MAX_TODAY_IDS = 200_000;   // plafon de siguranță anti-abuz
const BOT_UA = /bot|crawl|spider|slurp|headless|lighthouse|pagespeed|pingdom|uptimerobot|facebookexternalhit|preview|monitor|curl|wget|python-requests|go-http/i;

const LABELS = {
  ro: { now: ['vizitator acum', 'vizitatori acum'], today: 'azi' },
  en: { now: ['visitor now', 'visitors now'], today: 'today' },
  es: { now: ['visitante ahora', 'visitantes ahora'], today: 'hoy' },
  it: { now: ['visitatore ora', 'visitatori ora'], today: 'oggi' },
  ar: { now: ['زائر الآن', 'زائر الآن'], today: 'اليوم' },
  ru: { now: ['посетитель сейчас', 'посетителей сейчас'], today: 'сегодня' },
  zh: { now: ['位访客在线', '位访客在线'], today: '今日' },
};

// Stilul stă în Worker (nu în index.html) ca să nu atingă complexity ratchet-ul.
export const TRAFFIC_COUNTER_STYLE = `<style id="av-traffic-counter-style">
#av-traffic-counter-wrap{box-sizing:border-box!important;display:flex!important;justify-content:center!important;align-items:center!important;width:100%!important;margin:12px auto 6px!important;padding:0 12px!important;background:transparent!important;border:0!important}
#av-traffic-counter{box-sizing:border-box!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:8px!important;min-height:40px!important;max-width:100%!important;margin:0!important;padding:8px 18px!important;border:1px solid rgba(223,188,108,.5)!important;border-radius:999px!important;background:radial-gradient(ellipse at 50% 0%,rgba(7,83,163,.55),transparent 65%),linear-gradient(90deg,#051530,#05234b 50%,#04142e)!important;box-shadow:inset 0 1px 0 rgba(250,247,241,.12),0 6px 18px rgba(0,0,0,.35)!important;color:#FAF7F1!important;font:500 14px/1.35 system-ui,-apple-system,"Segoe UI",sans-serif!important;letter-spacing:.01em!important;text-align:center!important;white-space:nowrap!important;opacity:0;transition:opacity .45s ease}
#av-traffic-counter.av-tc-on{opacity:1}
#av-traffic-counter .av-tc-dot{flex:0 0 auto!important;width:9px!important;height:9px!important;border-radius:50%!important;background:#3ddc84!important;box-shadow:0 0 0 0 rgba(61,220,132,.55)!important;animation:av-tc-pulse 2.2s ease-out infinite!important}
#av-traffic-counter strong{color:#ffca42!important;font-weight:750!important;font-variant-numeric:tabular-nums!important}
#av-traffic-counter .av-tc-sep{color:rgba(223,188,108,.75)!important}
@keyframes av-tc-pulse{0%{box-shadow:0 0 0 0 rgba(61,220,132,.55)}70%{box-shadow:0 0 0 8px rgba(61,220,132,0)}100%{box-shadow:0 0 0 0 rgba(61,220,132,0)}}
@media(max-width:400px){#av-traffic-counter{font-size:13px!important;padding:8px 14px!important;gap:6px!important}}
@media(prefers-reduced-motion:reduce){#av-traffic-counter{transition:none!important}#av-traffic-counter .av-tc-dot{animation:none!important}}
@media(forced-colors:active){#av-traffic-counter{border:1px solid CanvasText!important;background:Canvas!important;color:CanvasText!important}#av-traffic-counter strong{color:CanvasText!important}#av-traffic-counter .av-tc-dot{background:Highlight!important;animation:none!important}}
</style>`;

export function trafficCounterSnippet(lang = 'ro') {
  const l = LABELS[lang] || LABELS.ro;
  return TRAFFIC_COUNTER_STYLE +
    `<div id="av-traffic-counter-wrap"><div id="av-traffic-counter" role="status" ` +
    `data-av-tc-now-one="${l.now[0]}" data-av-tc-now-many="${l.now[1]}" data-av-tc-today="${l.today}">` +
    `<span class="av-tc-dot" aria-hidden="true"></span>` +
    `<span><strong data-av-tc-now>–</strong> <span data-av-tc-now-label>${l.now[1]}</span></span>` +
    `<span class="av-tc-sep" aria-hidden="true">·</span>` +
    `<span><strong data-av-tc-today-count>–</strong> ${l.today}</span>` +
    `</div></div>` +
    `<script defer src="/assets/contor-trafic.js?v=20270102"></script>`;
}

// Injectează contorul ca ultim element în footer, pe paginile HTML publice.
export function injectTrafficCounter(rewriter, lang = 'ro') {
  rewriter.on('footer#astrovip-footer', {
    element(el) { el.append(trafficCounterSnippet(lang), { html: true }); }
  });
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
  });
}

// POST /api/traffic/heartbeat — apelat din assets/contor-trafic.js
export async function handleTrafficHeartbeat(request, env) {
  if (request.method !== 'POST') return json({ error: 'method' }, 405);
  if (!env.TRAFFIC_COUNTER) return json({ error: 'unavailable' }, 503); // clientul ascunde contorul
  const url = new URL(request.url);
  const origin = request.headers.get('origin');
  if (origin) {
    try { if (new URL(origin).host !== url.host) return json({ error: 'origin' }, 403); }
    catch { return json({ error: 'origin' }, 403); }
  }
  if (BOT_UA.test(request.headers.get('user-agent') || '')) return json({ now: 0, today: 0, bot: true });
  let id = '';
  try { id = String((await request.json())?.id || ''); } catch { /* corp invalid */ }
  if (!/^[A-Za-z0-9-]{16,64}$/.test(id)) return json({ error: 'id' }, 400);
  // O instanță per hostname: preview-ul workers.dev nu poluează cifrele producției.
  const stub = env.TRAFFIC_COUNTER.get(env.TRAFFIC_COUNTER.idFromName(url.hostname));
  return stub.fetch('https://traffic-counter/heartbeat', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ id })
  });
}

async function hashId(id) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('astrovip-tc:' + id));
  return [...new Uint8Array(digest)].slice(0, 12).map(b => b.toString(16).padStart(2, '0')).join('');
}

function bucharestDay() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(new Date());
}

export class TrafficCounter {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.online = new Map(); // hash -> timestamp ultimul heartbeat
    this.day = null;
    this.today = new Set();  // hash-uri unice azi
  }

  async loadDay(day) {
    this.day = day;
    const stored = await this.ctx.storage.get('today:' + day);
    this.today = new Set(Array.isArray(stored) ? stored : []);
    // Curăță zilele vechi (păstrăm doar ziua curentă).
    const keys = await this.ctx.storage.list({ prefix: 'today:' });
    for (const key of keys.keys()) {
      if (key !== 'today:' + day) await this.ctx.storage.delete(key);
    }
  }

  async fetch(request) {
    const { id } = await request.json().catch(() => ({}));
    if (!id) return json({ error: 'id' }, 400);
    const now = Date.now();
    const day = bucharestDay();
    if (day !== this.day) await this.loadDay(day);

    const hash = await hashId(id);
    this.online.set(hash, now);
    for (const [h, t] of this.online) if (now - t > ONLINE_WINDOW_MS) this.online.delete(h);

    if (!this.today.has(hash) && this.today.size < MAX_TODAY_IDS) {
      this.today.add(hash);
      // Scriem doar la vizitator nou azi, nu la fiecare heartbeat.
      await this.ctx.storage.put('today:' + day, [...this.today]);
    }
    return json({ now: Math.max(1, this.online.size), today: Math.max(1, this.today.size) });
  }
}
