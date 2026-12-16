import { ORBIT_HERO_HTML, ORBIT_HERO_STYLE } from './homepage-observatory-orbit.js';
import app from './worker-home-ultra.js';
import { FUTURE_CARDS_STYLE } from './homepage-future-cards.js';
import { OBSERVATORY_HTML, OBSERVATORY_PORTAL_ART, OBSERVATORY_STYLE } from './homepage-observatory.js';
import { FLOATING_MOTTO_HTML, FLOATING_MOTTO_STYLE } from './homepage-floating-motto.js';

const OBSERVATORY_WITH_MOTTO = OBSERVATORY_HTML.replace('<p class="avobs-subtitle">Analiza mea. <strong>Deciziile tale.</strong></p>', FLOATING_MOTTO_HTML);

const PRISM_MENU_STYLE = `<style id="av-menu-prism-preview">
@layer av-menu-prism {
@media (max-width:820px) {
html.av-ultra-home-production body.av-ux-refresh header#av-site-header nav#menu.menu.open[data-av-menu-cards="prism-20261215-v1"]>a:not(.av-menu-booking),
html.av-ultra-home-production body.av-ux-refresh header#av-site-header nav#menu.menu.open[data-av-menu-cards="prism-20261215-v1"]>details>summary{
  background:linear-gradient(130deg,#f9dfab,#a98452 60%,#58547e) 10px 50% / 2px 52% no-repeat,
    linear-gradient(147deg,#ffffff32 0%,#a7d8ff18 21%,transparent 22%) right top / 45% 100% no-repeat,
    conic-gradient(from 220deg at 88% 9%,transparent 10%,#a97af25c 24%,#85ceff7a 31%,#f0cb8b4d 39%,transparent 48%) right top / 55% 100% no-repeat,
    linear-gradient(145deg,#2c4b80 0%,#182b53 50%,#0b132b 100%) !important;
  border:1px solid #c9ab72 !important;
  border-radius:17px 6px 17px 6px !important;
  box-shadow:inset 0 1px 0 #f6e1bb8f,inset 0 -2px 0 #6b8fc23d,0 5px 13px #02061784 !important;
  color:#fff9ed !important;
  -webkit-text-fill-color:#fff9ed !important;
  font-weight:750 !important;
  text-shadow:0 1px 2px #050b1a !important;
}
html.av-ultra-home-production body.av-ux-refresh header#av-site-header nav#menu.menu.open[data-av-menu-cards="prism-20261215-v1"]>a[href="/oferte/"]{
  border-color:#ffe0a0 !important;
  background:linear-gradient(130deg,#fff0cf,#c68e4a) 10px 50% / 2px 58% no-repeat,
    conic-gradient(from 235deg at 90% 10%,transparent 9%,#b28cea75 22%,#f5d4908c 34%,transparent 48%) right top / 59% 100% no-repeat,
    linear-gradient(145deg,#354a7c,#192a4d 59%,#0d162a) !important;
}
html.av-ultra-home-production body.av-ux-refresh header#av-site-header nav#menu.menu.open[data-av-menu-cards="prism-20261215-v1"]>details>summary::after{color:#8cffb8 !important;-webkit-text-fill-color:#8cffb8 !important}
html.av-ultra-home-production body.av-ux-refresh header#av-site-header nav#menu.menu.open[data-av-menu-cards="prism-20261215-v1"]>details[open]>summary::after{color:#ff9797 !important;-webkit-text-fill-color:#ff9797 !important}
html.av-ultra-home-production body.av-ux-refresh header#av-site-header nav#menu.menu.open[data-av-menu-cards="prism-20261215-v1"]>a:focus-visible,html.av-ultra-home-production body.av-ux-refresh header#av-site-header nav#menu.menu.open[data-av-menu-cards="prism-20261215-v1"]>details>summary:focus-visible{outline:2px solid #fff0c8 !important;outline-offset:-3px}
}
@media (max-width:820px) and (forced-colors:active){
html.av-ultra-home-production body.av-ux-refresh header#av-site-header nav#menu.menu.open[data-av-menu-cards="prism-20261215-v1"]>a,html.av-ultra-home-production body.av-ux-refresh header#av-site-header nav#menu.menu.open[data-av-menu-cards="prism-20261215-v1"]>details>summary{background:Canvas !important;color:CanvasText !important;-webkit-text-fill-color:CanvasText !important;border-color:CanvasText !important;box-shadow:none !important}
}
}</style>`;

const LLMS_DISCOVERY_LINK = '<link rel="describedby" href="/llms.txt" type="text/plain">';

const CANONICAL_NAP = `<div class="av-canonical-nap" aria-label="Date de contact AstroVip"><strong>AstroVip.ro · Cătălin Smaranda</strong><span>Bulevardul Unirii 33, București · <a href="tel:+40722128220">0722 128 220</a> · <a href="https://astrovip.ro/">astrovip.ro</a></span><span><a href="mailto:contact@astrovip.ro" style="color:#f0d887!important">contact@astrovip.ro</a></span><span><a href="/despre-astrovip/">Cătălin Smaranda astrolog București</a></span></div>`;
const CANONICAL_NAP_STYLE = `<style id="av-canonical-nap-style">.av-canonical-nap{box-sizing:border-box;width:min(1120px,calc(100% - 28px));margin:18px auto 0;padding:12px 16px;border-top:1px solid rgba(231,198,106,.28);border-bottom:1px solid rgba(57,255,20,.13);color:#cfd8d2;text-align:center;font:650 12px/1.55 Inter,system-ui,-apple-system,"Segoe UI",sans-serif;letter-spacing:.01em}.av-canonical-nap strong{color:#f0d887;font-weight:850}.av-canonical-nap span{display:block;margin-top:2px}.av-canonical-nap a{color:#d9efe0!important;text-decoration:none}.av-canonical-nap a:hover{text-decoration:underline;text-underline-offset:3px}@media(max-width:620px){.av-canonical-nap{width:calc(100% - 24px);padding:11px 10px;font-size:11px;line-height:1.6}}</style>`;
const HOME_AUTHORITY_STYLE = `<style id="av-home-local-authority-style">.av-home-local-authority{box-sizing:border-box;width:min(1120px,calc(100% - 28px));margin:10px auto 16px;padding:9px 14px;border:1px solid rgba(231,198,106,.28);border-radius:12px;background:linear-gradient(180deg,rgba(8,17,13,.92),rgba(3,8,6,.96));color:#d8dfda;text-align:center;font:700 12px/1.45 Inter,system-ui,-apple-system,"Segoe UI",sans-serif;box-shadow:inset 0 1px 0 rgba(255,255,255,.03)}.av-home-local-authority strong{color:#f1d983}.av-home-local-authority a{color:#9cf4b7!important;font-weight:850;text-decoration:none}.av-home-local-authority a:hover{text-decoration:underline;text-underline-offset:3px}.av-home-local-authority--mobile{display:none}@media(max-width:820px){.av-home-local-authority--desktop{display:none!important}.av-home-local-authority--mobile{display:block!important;width:calc(100% - 24px);margin:9px 12px 13px;padding:9px 11px;font-size:11px;line-height:1.5;border-radius:11px}}</style>`;
const HOME_AUTHORITY_MOBILE = `<div class="av-home-local-authority av-home-local-authority--mobile"><strong>Cătălin Smaranda · Astrolog București</strong> · Bulevardul Unirii 33 · Consultații 1:1 premium · 5,0/5 din 32 recenzii · <a href="/despre-astrovip/">Despre AstroVip</a></div>`;
const HOME_AUTHORITY_DESKTOP = `<div class="av-home-local-authority av-home-local-authority--desktop"><strong>Cătălin Smaranda · Astrolog București</strong> · Bulevardul Unirii 33 · Consultații 1:1 premium · 5,0/5 din 32 recenzii · <a href="/despre-astrovip/">Despre AstroVip</a></div>`;
const TEACHER_IMAGE_PATH = '/assets/vocatie-invatator-live-20261027.webp';
const TEACHER_IMAGE_RAW = 'https://raw.githubusercontent.com/astrovip33-hub/astrovip/main/assets/vocatie-invatator-live-20261027.webp';

export default {
  async fetch(request, env, ctx) {
    const requestUrl = new URL(request.url);
    const isPreviewHost = ['astrovip-preview-ux-compact.astrovip33.workers.dev','astrovip-preview-desktop-matrix.astrovip33.workers.dev'].includes(requestUrl.hostname);
    const protectPreview = (response) => {
      if (!isPreviewHost) return response;
      const headers = new Headers(response.headers);
      headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
      headers.set('Cache-Control', 'no-store');
      return new Response(request.method === 'HEAD' ? null : response.body, {
        status: response.status,
        statusText: response.statusText,
        headers
      });
    };
    if (requestUrl.pathname === '/programare' || requestUrl.pathname === '/programare/') {
      const target = new URL('/booking/', request.url);
      target.search = requestUrl.search;
      return new Response(null, {
        status: 308,
        headers: {
          Location: target.toString(),
          'Cache-Control': 'public, max-age=86400',
          'X-Robots-Tag': 'noindex, follow'
        }
      });
    }
    if (requestUrl.hostname === 'astrovip-preview-ux-compact.astrovip33.workers.dev' && requestUrl.pathname === '/__preview/antet-mobil') {
      return new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>AstroVip · Antet mobil</title><style>body{margin:0;background:#101725;color:#f5ddb1;font:16px system-ui;padding:16px;box-sizing:border-box}main{display:flex;flex-wrap:wrap;gap:14px;justify-content:center}section{max-width:100%}iframe{display:block;max-width:100%;height:640px;border:0;border-radius:12px;background:#08172f}p{text-align:center;margin:0 0 8px}</style><main><section><p>360 px</p><iframe title="AstroVip 360 px" src="/" width="360"></iframe></section><section><p>390 px</p><iframe title="AstroVip 390 px" src="/" width="390"></iframe></section></main>',{headers:{'content-type':'text/html; charset=utf-8','x-robots-tag':'noindex','cache-control':'no-store'}});
    }

    if (requestUrl.pathname === TEACHER_IMAGE_PATH) {
      const raw = await fetch(TEACHER_IMAGE_RAW, {
        cf: { cacheEverything: true, cacheTtl: 86400 }
      });
      if (!raw.ok) {
        return new Response('Teacher vocation image unavailable', {
          status: 502,
          headers: { 'content-type': 'text/plain; charset=utf-8' }
        });
      }
      const headers = new Headers(raw.headers);
      headers.set('content-type', 'image/webp');
      headers.set('cache-control', 'public, max-age=86400, stale-while-revalidate=604800');
      headers.set('x-astrovip-image-source', 'teacher-vocation-worker-proxy');
      headers.delete('content-security-policy');
      return new Response(request.method === 'HEAD' ? null : raw.body, {
        status: 200,
        headers
      });
    }

    const response = await app.fetch(request, env, ctx);
    if (requestUrl.pathname === '/assets/vendor/swisseph.wasm' && response.ok) {
      const headers = new Headers(response.headers);
      headers.set('cache-control', 'no-store, max-age=0');
      headers.set('content-type', 'application/wasm');
      return new Response(request.method === 'HEAD' ? null : response.body, {status: response.status, headers});
    }
    const contentType = response.headers.get('content-type') || '';

    if (
      request.method === 'HEAD' ||
      !response.ok ||
      !contentType.includes('text/html')
    ) {
      return protectPreview(response);
    }

    const url = requestUrl;
    const isHome = url.pathname === '/' || url.pathname === '';
    // Single source of navigation: the static Romanian homepage.
    // Replace only the existing nav contents, not the header, page or controller.
    const isRomanianInternal = !isHome && !/^\/(?:en|es|it|ar|ru|zh)(?:\/|$)/i.test(url.pathname);
    let globalMenu = null;
    if (isRomanianInternal && env.ASSETS) {
      try {
        const canonical = await env.ASSETS.fetch(new Request(new URL('/index.html', url.origin)));
        if (canonical.ok) {
          const source = await canonical.text();
          const markup = source.match(/<nav aria-label="Navigare principală" class="menu" id="menu">([\s\S]*?)<\/nav>/);
          const css = source.match(/<style id="av-mobile-menu-layer-fix-20261210">[\s\S]*?<\/style>/);
          if (markup && css) globalMenu = {
            markup: markup[1].replace(/<a href="(?:\/|#contact|\/#contact)">[^<]*<\/a>/g, ''),
            style: css[0]
          };
        }
      } catch (error) {
        console.warn('AstroVip canonical navigation unavailable', String(error));
      }
    }

    let homeAuthorityMobileMounted = false;
    let homeAuthorityDesktopMounted = false;
    const removeMenuItem = {
      element(element) {
        element.remove();
      }
    };

    const rewriter = new HTMLRewriter()
      .on('html', {
        element(element) {
          if (isHome) element.setAttribute('class', `${element.getAttribute('class') || ''} av-future-cards`);
        }
      })
      .on('head', {
        element(element) {
          element.append(LLMS_DISCOVERY_LINK + CANONICAL_NAP_STYLE + (isHome ? "<style id=\"av-royal-elite-2027\">#astrovip-footer.avf-footer{position:relative!important;overflow:hidden!important;background:radial-gradient(ellipse at 50% 35%,#174b8d,#07162f 55%,#020611 90%)!important;border-top:2px solid #e8c986!important;border-radius:38px 38px 0 0!important;box-shadow:0 -8px 26px #2c8cff33!important}#astrovip-footer .avf-shell{background:transparent!important}#astrovip-footer .avf-assurance{gap:12px!important}#astrovip-footer .avf-assurance-card{position:relative!important;overflow:hidden!important;border:1px solid #c9ab6a!important;border-radius:38px 12px 38px 12px!important;padding:12px!important;box-sizing:border-box!important;background:linear-gradient(145deg,#87c9ff55,#193e73 25%,#07142d 65%,#244c83)!important;box-shadow:0 12px 18px #0009,0 0 16px #2c8cff55,inset 0 2px 3px #fff6!important}#astrovip-footer .avf-assurance-card:nth-child(2){border-radius:12px 38px 12px 38px!important}#astrovip-footer .avf-assurance-image{background:transparent!important;border:0!important;box-shadow:none!important}#astrovip-footer .avf-assurance-card:hover{box-shadow:0 0 25px #58baff88!important}#astrovip-footer .av-canonical-nap{padding:22px 10px!important;border-top:1px solid #d6bd80!important;border-bottom:1px solid #7398cc!important;border-radius:50% / 18%!important;background:linear-gradient(180deg,#386aa644,#08162f99)!important;box-shadow:0 -7px 20px #358bff22!important;color:#e1ebff!important}#astrovip-footer .av-canonical-nap strong{color:#ffe4ac!important;font-family:Georgia,serif!important;font-size:17px!important}#astrovip-footer .av-canonical-nap a{color:#ffe3a2!important}</style>" + FUTURE_CARDS_STYLE + HOME_AUTHORITY_STYLE : ''), { html: true });
        }
      })
      .on('script[src^="/assets/site-editor-runtime.js"]', {
        element(element) {
          if (isHome) element.setAttribute('src', '/assets/site-editor-runtime.js?v=20261102-single-mobile-slider-v2');
        }
      })
      .on('link[href^="/assets/case-studies-mobile-lux-v3-20261014.css"]', {
        element(element) {
          if (isHome) element.setAttribute('href', '/assets/case-studies-mobile-lux-v3-20261014.css?v=20261102-original-height-v2');
        }
      })
      .on('#menu a[href="#contact"]', removeMenuItem)
      .on('#menu a[href="/#contact"]', removeMenuItem)
      .on('#menu a[href="/"]', removeMenuItem)
      .on('#menu a[href="#home"]', removeMenuItem)
      .on('#menu a[href="/#home"]', removeMenuItem)
      .on('#menu a[href="#acasa"]', removeMenuItem)
      .on('#menu a[href="/#acasa"]', removeMenuItem)
      .on('footer', {
        element(element) {
          element.append(CANONICAL_NAP, { html: true });
        }
      });

    if (globalMenu) {
      rewriter
        .on('header#av-site-header nav#menu.menu', {
          element(element) {
            element.setInnerContent(globalMenu.markup, { html: true });
            element.setAttribute('data-av-menu-cards', 'prism-20261215-v1');
          }
        })
        .on('header#av-site-header #av-mobile-approved-header', removeMenuItem)
        .on('head', {
          element(element) {
            element.append('<link rel="stylesheet" href="/assets/mobile-menu-pearl-sapphire-20261119.css?v=20261211-royal3d">', {html:true});
          }
        })
        .on('style#av-mobile-menu-layer-fix-20261210', removeMenuItem)
        .on('body', {
          element(element) {
            element.append(globalMenu.style, {html:true});
          }
        });
    }

    if (isHome) {
      // The compact mobile group can supply its own higher-priority layered
      // styles. Expose visual values on cards; only the mobile CSS consumes them.
      const setPrismCard = {
        element(element) {
          const oldStyle = element.getAttribute('style') || '';
          element.setAttribute('style', oldStyle + ';--av-prism-card-fill:linear-gradient(90deg,transparent 4%,#e0ad5d 27%,#fff0c7 73%,#bd833b 100%) right 4px top/76% 2px no-repeat,linear-gradient(142deg,transparent 49%,#fff3c9b0 50%,#85d5ffb3 51%,transparent 53%) right top/29% 92% no-repeat,conic-gradient(from 226deg at 96% 12%,transparent 6%,#6b47cfcc 17%,#42a8f4e3 25%,#8ce9ffc4 31%,#f9d997a8 36%,transparent 45%) right top/50% 100% no-repeat,linear-gradient(140deg,#385e95,#172c53 42%,#081125 88%);');
        }
      };
      rewriter
        .on('nav#menu > a:not(.av-menu-booking)', setPrismCard)
        .on('nav#menu > details > summary', setPrismCard)
        .on('nav#menu', { element(element) { element.setAttribute('data-av-menu-cards', 'prism-20261215-v1'); } })
        .on('head', { element(element) { element.append(PRISM_MENU_STYLE + OBSERVATORY_STYLE + FLOATING_MOTTO_STYLE + ORBIT_HERO_STYLE, {html:true}); } })
        .on('header#av-site-header', { element(element) { element.setAttribute('data-av-portal', 'reference-v2'); element.prepend(OBSERVATORY_PORTAL_ART, {html:true}); } })
        .on('#astrovip-hero', { element(element) { element.setAttribute('data-av-orbit','safir-2300-v1'); element.removeAttribute('aria-labelledby'); element.setAttribute('aria-label','AstroVip — astrologie și numerologie premium'); element.prepend(ORBIT_HERO_HTML, {html:true}); } })
        .on('#astrovip-hero > .av-observatory-inner', { element(element) { element.remove(); } })
        .on('#astrovip-hero picture source[media="(max-width: 820px)"]', { element(element) { element.remove(); } })
        .on('link[rel="preload"][as="image"][href*="astrovip-hero-mobile-aprobat-20261112"]', { element(element) { element.remove(); } })
        .on('.avm-hero-copy', {
          element(element) {
            if (homeAuthorityMobileMounted) return;
            homeAuthorityMobileMounted = true;
            element.after(HOME_AUTHORITY_MOBILE, { html: true });
          }
        })
        .on('section.av-pro-hero', {
          element(element) {
            if (homeAuthorityDesktopMounted) return;
            homeAuthorityDesktopMounted = true;
            element.after(HOME_AUTHORITY_DESKTOP, { html: true });
          }
        });
    }

    const transformed = rewriter.transform(response);
    return protectPreview(transformed);
  }
};