import { normalizeGold, normalizeGoldAttribute, GOLD_RELEASE } from './sapphire-gold-palette.js';
import { ORBIT_HERO_HTML, ORBIT_HERO_STYLE } from './homepage-observatory-orbit.js';
import app from './worker-home-ultra.js';
import { FUTURE_CARDS_STYLE } from './homepage-future-cards.js';
import { OBSERVATORY_ACTIVE_STYLE } from './homepage-observatory-active.js';
import { FLOATING_MOTTO_STYLE } from './homepage-floating-motto.js';
import { HOME_MOTION_BUDGET } from './homepage-motion-budget.js';
import { getCanonicalMenu } from './homepage-menu-cache.js';

const ROYAL_BRAND_ART = '<span class="av-unified-sapphire-logo" role="img" aria-label="AstroVip">AstroVip</span>';
const SAPPHIRE_HEADER_ART = ROYAL_BRAND_ART;
const ROYAL_BRAND_STYLE = `<style id="av-royal-brand-global">
/* Clean, frameless header branding; keep the header background, layout and menu cards. */
html body header#av-site-header#av-site-header :is(a.brand.av-brand-premium,.av-header-lockup,.av-header-wordmark,.av-header-descriptor),
html body header a[data-av-royal-brand]{
 border:0!important;border-radius:0!important;background:transparent!important;background-image:none!important;box-shadow:none!important;
}
html body header#av-site-header#av-site-header .av-header-descriptor{text-shadow:none!important;filter:none!important}
html body header#av-site-header#av-site-header :is(button#hamb.hamb,button#av-intl-hamb.hamb),
html body header .av-shared-menu>button{
 border:0!important;border-radius:0!important;background:transparent!important;background-image:none!important;box-shadow:none!important;
}
html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] button#hamb.hamb::before,
html body header#av-site-header#av-site-header button#av-intl-hamb.hamb::before{
 border:0!important;background:transparent!important;box-shadow:none!important;
}
html body header#av-site-header#av-site-header a.brand.av-brand-premium:focus-visible,
html body header a[data-av-royal-brand]:focus-visible,
html body header .av-shared-menu>button:focus-visible,
html body header#av-site-header#av-site-header :is(button#hamb.hamb,button#av-intl-hamb.hamb):focus-visible{
 outline:2px solid #f5d992!important;outline-offset:3px!important;
}
/* Same cropped artwork used in the approved home header, with no rectangular tile. */
html body .av-unified-sapphire-logo{box-sizing:border-box!important;display:inline-block!important;position:relative!important;flex:0 0 auto!important;width:clamp(130px,13vw,165px)!important;max-width:100%!important;height:auto!important;aspect-ratio:130/42!important;margin:0!important;padding:0!important;border:0!important;border-radius:0!important;box-shadow:none!important;line-height:1!important;font-size:0!important;color:transparent!important;background:url('/assets/astrovip-sapphire-minimal-20261219.webp') 7.407% 25.18%/307.692% auto no-repeat!important;clip-path:polygon(13% 5%,100% 5%,100% 98%,1% 98%,1% 55%,6% 31%);mask-image:linear-gradient(90deg,transparent 0%,#000 7%,#000 87%,transparent 100%),linear-gradient(180deg,transparent 0%,#000 19%,#000 79%,transparent 100%);mask-composite:intersect;mix-blend-mode:lighten;opacity:1!important;visibility:visible!important;transform:none!important;filter:none!important;vertical-align:middle!important}
html body header .av-header-wordmark[data-av-royal-brand]{display:block!important;max-width:100%!important;line-height:1!important;letter-spacing:normal!important;transform:none!important;background:transparent!important}
html body header a[data-av-royal-brand]{display:flex!important;align-items:center!important;min-width:0!important;flex-shrink:1!important}
html body header a[data-av-royal-brand]::before,html body header a[data-av-royal-brand]::after{content:none!important;display:none!important}
html body .av-royal-footer-brand{display:flex!important;justify-content:center!important;align-items:center!important;margin:0 auto 10px!important;width:fit-content!important;max-width:100%!important}
html body .av-royal-footer-brand .av-unified-sapphire-logo{width:156px!important}
html body .av-royal-booking-brand{display:inline-flex!important;align-items:center!important;gap:8px;flex-wrap:wrap;font-size:12px!important}
@media(max-width:820px){html body .av-unified-sapphire-logo{width:130px!important}html body .av-royal-footer-brand .av-unified-sapphire-logo{width:144px!important}}

@media(forced-colors:active){html body .av-unified-sapphire-logo{background:none!important;color:LinkText!important;font:bold 24px/1.1 Georgia,serif!important;clip-path:none!important;mask-image:none!important;mix-blend-mode:normal!important;width:auto!important;aspect-ratio:auto!important}}
/* Mobile header: a ~15% smaller signature, vertically centered on the menu control. */
@media(max-width:820px){
 html body header#av-site-header#av-site-header .av-header-row{align-items:center!important}
 html body header#av-site-header#av-site-header a.brand.av-brand-premium,
 html body header a[data-av-royal-brand],
 html body header .av-shared-menu{align-self:center!important;margin-block:0!important}
 html body header#av-site-header#av-site-header a.brand.av-brand-premium .av-header-lockup{justify-content:center!important;gap:0!important}
 html body header#av-site-header#av-site-header :is(button#hamb.hamb,button#av-intl-hamb.hamb){align-self:center!important;margin-block:0!important}
}

/* Sapphire / gold: header only, footer, Hero and open menu unchanged. */
html body header#av-site-header#av-site-header.top,
html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"],
html body header:has(a[data-av-royal-brand]):not(#astrovip-footer){
 background:linear-gradient(90deg,#76c6ff,#e9bf62 50%,#76c6ff) bottom/100% 1px no-repeat,radial-gradient(ellipse at 48% 0%,#075baf 0%,transparent 67%),linear-gradient(108deg,#020f27,#082c58 43%,#03142f)!important;
 border-bottom:0!important;box-shadow:none!important;
}
html body header#av-site-header#av-site-header>.avobs-portal-vector{display:none!important}
html body header#av-site-header#av-site-header>.wrap.nav.av-header-row{background:transparent!important;box-shadow:none!important}
html body header#av-site-header#av-site-header .av-header-descriptor{
 color:#fff!important;-webkit-text-fill-color:#fff!important;font-family:system-ui,-apple-system,"Segoe UI",sans-serif!important;font-weight:500!important;letter-spacing:.085em!important;text-transform:uppercase!important;text-shadow:none!important;
}
@media(min-width:821px){
 html body header#av-site-header#av-site-header .av-header-row>.av-header-descriptor{font-size:clamp(12px,1.35vw,23px)!important;letter-spacing:.09em!important;max-width:56vw!important}
}
html body header#av-site-header#av-site-header :is(button#hamb.hamb,button#av-intl-hamb.hamb) .hamb-lines .hamb-line,
html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] button#hamb.hamb .hamb-lines .hamb-line{
 background:#f7f5ff!important;box-shadow:none!important;
}
html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] button#hamb.hamb[aria-expanded="false"] .hamb-lines .hamb-line{
 width:27px!important;max-width:27px!important;left:0!important;
}
html body header .av-shared-menu>button{color:#f7f5ff!important}
@media(max-width:820px){
 html body header#av-site-header#av-site-header .av-header-descriptor{display:none!important;visibility:hidden!important}
}
@media(forced-colors:active){
 html body header#av-site-header#av-site-header.top,
 html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"],
 html body header:has(a[data-av-royal-brand]):not(#astrovip-footer){background:Canvas!important;border-bottom:1px solid CanvasText!important}
 html body header#av-site-header#av-site-header .av-header-descriptor{color:CanvasText!important;-webkit-text-fill-color:CanvasText!important}
 html body header#av-site-header#av-site-header :is(button#hamb.hamb,button#av-intl-hamb.hamb) .hamb-lines .hamb-line{background:ButtonText!important}
}

</style>`;


const SAPPHIRE_PREVIEW_STYLE = `<style id="av-sapphire-minimal-20261219">
html body header#av-site-header#av-site-header .av-header-descriptor{display:none!important;visibility:hidden!important}
html body header .av-sapphire-wordmark{display:inline-block!important;font:italic 700 clamp(26px,4vw,36px)/1.08 Georgia,serif!important;letter-spacing:-.025em!important;color:#ffe0a2!important;-webkit-text-fill-color:transparent!important;background:linear-gradient(180deg,#fff8d8 7%,#f8d78a 36%,#b8781c 70%,#ffe39a 95%)!important;background-clip:text!important;-webkit-background-clip:text!important;text-shadow:none!important;white-space:nowrap!important}
html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"]{--av-banner-height:74px;isolation:isolate!important;height:auto!important;min-height:var(--av-banner-height)!important;background:linear-gradient(90deg,#e1bc6c,#7edfff 25%,#ffe6a0 50%,#74d6ff 78%,#ebbf66) bottom/100% 2px no-repeat,radial-gradient(ellipse at 50% 0%,#0753a3,transparent 58%),linear-gradient(90deg,#051530,#05234b 50%,#04142e)!important}
html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"]>.avobs-portal-vector{display:none!important}
html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"]>.wrap.nav.av-header-row{position:relative!important;display:flex!important;align-items:center!important;justify-content:space-between!important;box-sizing:border-box!important;width:100%!important;max-width:none!important;margin:0!important;padding:0!important;height:var(--av-banner-height)!important;min-height:var(--av-banner-height)!important;background:transparent!important;isolation:isolate!important}
html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"]>.av-header-row::after{content:""!important;display:block!important;position:absolute!important;inset:0 0 0 auto!important;width:175px!important;height:100%!important;z-index:-1!important;pointer-events:none!important;background:url('/assets/astrovip-sapphire-minimal-20261219.webp') right -14px/516px 172px no-repeat!important;mask-image:linear-gradient(90deg,transparent,#000 40%),radial-gradient(ellipse 31px 29px at calc(100% - 32px) 57%,transparent 80%,#000 100%)!important;mask-composite:intersect!important;opacity:1!important;transform:none!important;border:0!important;box-shadow:none!important}
html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"]>.av-header-row>a.brand.av-brand-premium{display:flex!important;visibility:visible!important;position:absolute!important;left:22px!important;top:50%!important;transform:translateY(-50%)!important;width:180px!important;min-width:0!important;height:54px!important;max-height:none!important;margin:0!important;padding:0!important;z-index:2!important}
html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"]>.av-header-row>a.brand .av-header-lockup{opacity:0!important}
html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] button#hamb.hamb::before,
html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] button#hamb.hamb::after{content:none!important;display:none!important}
@media(max-width:650px){
 html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"]{--av-banner-height:clamp(57px,14.8vw,82px)}
}

/* Single functional menu control. The artwork contains no visible duplicate icon. */
html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"]>.av-header-row>.nav-actions{position:absolute!important;display:flex!important;align-items:center!important;justify-content:center!important;right:5px!important;top:56%!important;transform:translateY(-50%)!important;height:54px!important;width:54px!important;margin:0!important;padding:0!important;z-index:3!important}
html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] button#hamb.hamb{display:flex!important;align-items:center!important;justify-content:center!important;position:relative!important;box-sizing:border-box!important;width:54px!important;height:54px!important;min-width:54px!important;min-height:54px!important;margin:0!important;padding:0!important;transform:none!important;border:0!important;border-radius:0!important;background:transparent!important;background-image:none!important;box-shadow:none!important;filter:none!important}
html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] button#hamb.hamb .hamb-lines{display:flex!important;position:relative!important;inset:auto!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:5px!important;width:31px!important;min-width:31px!important;height:auto!important;min-height:0!important;flex:0 0 auto!important;transform:none!important;margin:0!important;padding:0!important;opacity:1!important;overflow:visible!important}
html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] button#hamb.hamb .hamb-lines .hamb-line,
html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] button#hamb.hamb[aria-expanded="false"] .hamb-lines .hamb-line:nth-child(n){display:block!important;position:relative!important;inset:auto!important;width:31px!important;max-width:none!important;height:4.5px!important;min-height:4.5px!important;flex:0 0 4.5px!important;margin:0!important;padding:0!important;border-radius:4px!important;border:0!important;transform:none!important;opacity:1!important;background:linear-gradient(180deg,#fff5c3 0%,#ffe48e 25%,#edbb4b 52%,#b77214 80%,#ffdc76 100%)!important;box-shadow:0 1px 4px #dca64254!important}
html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] button#hamb.hamb:focus-visible{outline:2px solid #ffdfa0!important;outline-offset:2px!important}
@media(max-width:650px){
 html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"]>.av-header-row>.nav-actions{width:49px!important;height:49px!important;right:max(3px,calc(6.2% - 24.5px))!important;top:56%!important}
 html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] button#hamb.hamb{width:49px!important;height:49px!important;min-width:49px!important;min-height:49px!important}
 html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] button#hamb.hamb .hamb-lines{width:29px!important;min-width:29px!important;gap:4.5px!important}
 html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] button#hamb.hamb .hamb-lines .hamb-line,
 html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] button#hamb.hamb[aria-expanded="false"] .hamb-lines .hamb-line:nth-child(n){width:29px!important}
}

/* Mirror the existing lower-right banner sweep at the lower-left logo edge. */
@media(max-width:650px){
 html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"]>.av-header-row::after{display:block!important;inset:0 0 0 auto!important;width:106px!important;background-size:400px 133.33px!important;background-position:right -10px!important;mask-image:linear-gradient(90deg,transparent,#000 48%),radial-gradient(ellipse 27px 26px at calc(100% - 25px) 57%,transparent 80%,#000 100%)!important;mask-composite:intersect!important}
 html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"]>.av-header-row>a.brand.av-brand-premium{left:5%!important;top:50%!important;width:37%!important;height:44px!important}
}
html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"]>.av-sapphire-center-ribbon{position:absolute!important;inset:0 auto 0 0!important;transform:scaleX(-1)!important;width:175px!important;height:100%!important;display:block!important;pointer-events:none!important;z-index:1!important;background:url('/assets/astrovip-sapphire-minimal-20261219.webp') right -14px/516px 172px no-repeat!important;clip-path:inset(72% 0 0 0)!important;mask-image:linear-gradient(90deg,transparent,#000 40%),radial-gradient(ellipse 31px 29px at calc(100% - 32px) 57%,transparent 80%,#000 100%)!important;mask-composite:intersect!important;opacity:1!important;overflow:hidden!important}
html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"]>.av-sapphire-center-ribbon::before,html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"]>.av-sapphire-center-ribbon::after{content:none!important;display:none!important}
@media(max-width:650px){html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"]>.av-sapphire-center-ribbon{width:106px!important;background-size:400px 133.33px!important;background-position:right -10px!important;mask-image:linear-gradient(90deg,transparent,#000 48%),radial-gradient(ellipse 27px 26px at calc(100% - 25px) 57%,transparent 80%,#000 100%)!important;mask-composite:intersect!important}}

/* The original wordmark is painted once without a rectangular tile. */
html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"]>.av-header-row::before{display:none!important}
html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"]>.av-sapphire-logo-art{position:absolute!important;inset:0 auto 0 0!important;display:block!important;width:220px!important;height:100%!important;z-index:1!important;pointer-events:none!important;background:url('/assets/astrovip-sapphire-minimal-20261219.webp') left -14px/516px 172px no-repeat!important;clip-path:polygon(48px 19px,195px 19px,195px 67px,27px 67px,27px 46px,36px 34px)!important;mask-image:linear-gradient(90deg,transparent 23px,#000 38px,#000 172px,transparent 195px),linear-gradient(180deg,transparent 17px,#000 27px,#000 57px,transparent 68px)!important;mask-composite:intersect!important;mix-blend-mode:lighten!important;border:0!important;box-shadow:none!important}
@media(max-width:650px){
 html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"]>.av-sapphire-logo-art{width:174px!important;background-size:400px 133.33px!important;background-position:left -10px!important;clip-path:polygon(37px 15px,150px 15px,150px 54px,21px 54px,21px 36px,28px 26px)!important;mask-image:linear-gradient(90deg,transparent 18px,#000 29px,#000 133px,transparent 150px),linear-gradient(180deg,transparent 13px,#000 21px,#000 45px,transparent 55px)!important}
}
@media(forced-colors:active){html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"]>.av-sapphire-logo-art{display:none!important}}
@media(forced-colors:active){html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"]>.av-sapphire-center-ribbon{display:none!important}}
@media(forced-colors:active){
 html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"]>.av-header-row::after{display:none!important}
 html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] button#hamb.hamb .hamb-lines .hamb-line,html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] button#hamb.hamb[aria-expanded="false"] .hamb-lines .hamb-line:nth-child(n){background:ButtonText!important;box-shadow:none!important}
 html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"]>.av-header-row>a.brand .av-header-lockup,
 html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] button#hamb.hamb :is(.hamb-lines,.hamb-line){opacity:1!important}
 html body header .av-sapphire-wordmark{background:none!important;color:LinkText!important;-webkit-text-fill-color:LinkText!important}
}
</style>`;

const HOLOGRAPHIC_EXPLORE_STYLE = `<style id="av-royal-holographic-explore-5000">
html body #astrovip-footer#astrovip-footer section[aria-labelledby="avf-explore-title"]{box-sizing:border-box!important;container-type:inline-size!important;position:relative!important;min-width:0!important;padding:13px!important;border-radius:20px!important;background:radial-gradient(ellipse at 50% 0%,#21437b 0%,#080e20 65%)!important;border:1px solid #6f839b!important;box-shadow:inset 0 1px 5px #c6e7ff40!important}
html body #astrovip-footer#astrovip-footer #avf-explore-title{display:flex!important;align-items:center!important;gap:10px!important;margin:0!important;padding:2px 6px 13px!important;color:#fff!important;font:650 clamp(16px,4.2vw,19px)/1.2 system-ui,sans-serif!important;letter-spacing:-.4px!important}
html body #astrovip-footer#astrovip-footer #avf-explore-title span{display:inline!important;color:#ffe4a3!important;font-size:27px!important;text-shadow:0 0 15px #ffd176!important;background:none!important;border:0!important;box-shadow:none!important}
html body #astrovip-footer#astrovip-footer section[aria-labelledby="avf-explore-title"]>nav.avf-links{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:9px!important;margin:0!important;padding:0!important}
html body #astrovip-footer#astrovip-footer section[aria-labelledby="avf-explore-title"]>nav.avf-links>a{position:relative!important;isolation:isolate!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:9px!important;min-height:100px!important;height:auto!important;min-width:0!important;padding:10px 5px 12px!important;margin:0!important;text-align:center!important;text-decoration:none!important;color:#f5f8ff!important;font:650 13px/1.2 system-ui,sans-serif!important;letter-spacing:0!important;border:1px solid color-mix(in srgb,var(--av-holo-tone) 45%,#344053)!important;border-radius:15px!important;background:radial-gradient(ellipse at 50% 12%,color-mix(in srgb,var(--av-holo-tone) 23%,#13203e),transparent 80%),linear-gradient(150deg,#233750,#060c1c 60%)!important;box-shadow:inset 0 1px 1px #fff3,inset 0 -2px 7px color-mix(in srgb,var(--av-holo-tone) 20%,transparent),0 6px 10px #0006!important;overflow:hidden!important;transform:none!important}
html body #astrovip-footer#astrovip-footer section[aria-labelledby="avf-explore-title"]>nav.avf-links>a::before{content:none!important;display:none!important}
html body #astrovip-footer#astrovip-footer section[aria-labelledby="avf-explore-title"]>nav.avf-links>a::after{content:""!important;display:block!important;position:absolute!important;width:55%!important;height:2px!important;bottom:0!important;left:22%!important;top:auto!important;right:auto!important;transform:none!important;background:linear-gradient(90deg,transparent,var(--av-holo-tone),transparent)!important;box-shadow:0 -1px 10px var(--av-holo-tone)!important;border:0!important;pointer-events:none!important}
html body #astrovip-footer#astrovip-footer .av-holo-orb{display:grid!important;place-items:center!important;width:43px!important;height:43px!important;flex:0 0 43px!important;margin:0!important;padding:0!important;border-radius:50%!important;font:400 29px/1 "Segoe UI Symbol","Noto Sans Symbols 2",system-ui,sans-serif!important;color:var(--av-holo-tone)!important;background:radial-gradient(circle at 30% 20%,#8294bb55,#172137 45%,#020817 75%)!important;border:1px solid color-mix(in srgb,var(--av-holo-tone) 75%,transparent)!important;box-shadow:0 0 11px color-mix(in srgb,var(--av-holo-tone) 42%,transparent),inset 0 0 8px #0008,0 5px 12px #0008!important;text-shadow:0 0 8px var(--av-holo-tone)!important;outline:1px solid #ffffff20!important;outline-offset:3px!important}
html body #astrovip-footer#astrovip-footer .av-holo-name{display:block!important;max-width:100%!important;font:inherit!important;color:#f4f8ff!important;background:none!important;border:0!important;box-shadow:none!important;margin:0!important;padding:0!important}
html body #astrovip-footer#astrovip-footer .av-holo-name small{display:block!important;color:#a8e7fa!important;font:500 10px/1.2 system-ui,sans-serif!important;margin-top:3px!important}
html body #astrovip-footer#astrovip-footer .av-holo-arrow{position:absolute!important;right:9px!important;top:7px!important;display:inline!important;width:auto!important;height:auto!important;font:400 11px/1 system-ui,sans-serif!important;color:var(--av-holo-tone)!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important}
html body #astrovip-footer#astrovip-footer section[aria-labelledby="avf-explore-title"]>.avf-more{margin-top:11px!important;padding:0!important;border:0!important;background:none!important;box-shadow:none!important}
html body #astrovip-footer#astrovip-footer section[aria-labelledby="avf-explore-title"]>.avf-more>summary{display:flex!important;align-items:center!important;justify-content:center!important;padding:12px 9px!important;border:1px solid #d5b77b!important;border-radius:11px!important;background:linear-gradient(100deg,#15283d,#2e3549,#102945)!important;color:#ffe6ad!important;font:700 13px/1.2 system-ui,sans-serif!important;box-shadow:inset 0 1px 2px #f7d88e50,0 0 12px #f4ca6f20!important;cursor:pointer!important}
@container (min-width:500px){html body #astrovip-footer#astrovip-footer section[aria-labelledby="avf-explore-title"]>nav.avf-links{grid-template-columns:repeat(3,minmax(0,1fr))!important}}
@media(max-width:390px){html body #astrovip-footer#astrovip-footer section[aria-labelledby="avf-explore-title"]>nav.avf-links>a{font-size:12px!important;min-height:92px!important;gap:7px!important}html body #astrovip-footer#astrovip-footer .av-holo-orb{width:39px!important;height:39px!important;flex-basis:39px!important;font-size:26px!important}}

/* Reset old card absolute positioning; center icon and label in a common layout. */
html body #astrovip-footer#astrovip-footer section[aria-labelledby="avf-explore-title"]>nav.avf-links>a{display:grid!important;grid-template-columns:minmax(0,1fr)!important;grid-template-rows:43px 29px!important;align-content:center!important;justify-content:center!important;justify-items:center!important;align-items:center!important;padding:8px 6px!important;gap:7px!important;text-align:center!important}
html body #astrovip-footer#astrovip-footer section[aria-labelledby="avf-explore-title"]>nav.avf-links>a>:is(.av-holo-orb,.av-holo-name){position:static!important;inset:auto!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;transform:none!important;align-self:center!important;justify-self:center!important;margin:0!important;float:none!important}
html body #astrovip-footer#astrovip-footer section[aria-labelledby="avf-explore-title"]>nav.avf-links>a>.av-holo-name{display:flex!important;flex-direction:column!important;justify-content:center!important;align-items:center!important;width:100%!important;min-height:29px!important;text-align:center!important;line-height:1.15!important;white-space:normal!important}
html body #astrovip-footer#astrovip-footer section[aria-labelledby="avf-explore-title"]>nav.avf-links>a>.av-holo-arrow{display:none!important}
@media(max-width:390px){html body #astrovip-footer#astrovip-footer section[aria-labelledby="avf-explore-title"]>nav.avf-links>a{grid-template-rows:39px 27px!important;gap:6px!important;padding:8px 5px!important}html body #astrovip-footer#astrovip-footer section[aria-labelledby="avf-explore-title"]>nav.avf-links>a>.av-holo-name{min-height:27px!important}}
</style>`;
const UPRIGHT_LOGO_STYLE = `<style id="av-upright-logo">
html body .av-unified-sapphire-logo{transform:skewX(10deg)!important;transform-origin:center center!important}
html.av-ultra-home-production body:not(.guide-page) header#av-site-header#av-site-header.top[data-av-portal="reference-v2"]>.av-sapphire-logo-art{transform:skewX(10deg)!important;transform-origin:center center!important}
html body header a[data-av-royal-brand],html body header .av-header-wordmark[data-av-royal-brand]{font-style:normal!important}
@media(forced-colors:active){html body .av-unified-sapphire-logo{transform:none!important}}
</style>`;

const HEADER_PLANET_RIBBON_STYLE = "<style id=\"av-planet-ribbon-header-style\">\n#av-planet-ribbon-header{box-sizing:border-box;display:flex;align-items:center;width:100%;height:24px!important;min-height:24px!important;max-height:24px!important;margin:0!important;padding:0 4px 0 0!important;flex-shrink:0;background:linear-gradient(100deg,#071324,#10273e,#071324);border-bottom:1px solid #6394af;box-shadow:0 1px 5px #63c9ff12;color:#d7e6f4;overflow:hidden;font:600 12px/1 system-ui,sans-serif;position:relative;isolation:isolate}\n#av-planet-ribbon-header .av-ribbon-window{min-width:0;flex:1;overflow:hidden;height:23px!important;min-height:23px!important;max-height:23px!important;margin:0!important;padding:0!important;display:flex;align-items:center;mask-image:linear-gradient(90deg,transparent,#000 10px,#000 calc(100% - 10px),transparent)}\n#av-planet-ribbon-header .av-hps-track{display:flex;align-items:center;width:max-content;flex:none;animation:avHeaderPlanetGlide var(--av-hps-duration,42s) linear infinite}\n#av-planet-ribbon-header .av-hps-sequence{display:flex;align-items:center;flex:none;gap:9px;padding-right:9px}\n#av-planet-ribbon-header .av-hps-item{display:flex;align-items:center;flex:none;gap:4px;white-space:nowrap;font-size:11px;padding-right:9px;border-right:1px solid #627b9155;--planet-tint:#ffd36c}\n#av-planet-ribbon-header .av-hps-glyph{font:500 17px/1 \"Segoe UI Symbol\",\"Noto Sans Symbols 2\",sans-serif;color:var(--planet-tint);text-shadow:0 0 5px var(--planet-tint)}\n#av-planet-ribbon-header .av-hps-item:nth-child(2){--planet-tint:#e4ecff}#av-planet-ribbon-header .av-hps-item:nth-child(3){--planet-tint:#70dfff}#av-planet-ribbon-header .av-hps-item:nth-child(4){--planet-tint:#7bf5c6}#av-planet-ribbon-header .av-hps-item:nth-child(5){--planet-tint:#ff8585}#av-planet-ribbon-header .av-hps-item:nth-child(6){--planet-tint:#dec3ff}#av-planet-ribbon-header .av-hps-item:nth-child(7){--planet-tint:#96cbff}#av-planet-ribbon-header .av-hps-item:nth-child(8){--planet-tint:#8edced}#av-planet-ribbon-header .av-hps-item:nth-child(9){--planet-tint:#81b4ff}#av-planet-ribbon-header .av-hps-item:nth-child(10){--planet-tint:#efadce}\n#av-planet-ribbon-header .av-hps-item strong{font-weight:750;color:#e5edf8}#av-planet-ribbon-header .av-hps-value,#av-planet-ribbon-header .av-hps-sign{color:#f3d996;font-size:11px;font-variant-numeric:tabular-nums}#av-planet-ribbon-header .av-hps-sign-name{display:none}#av-planet-ribbon-header .av-hps-item em{font-style:normal;color:#ffadad;font-size:11px}\n#av-planet-ribbon-header .av-hps-value{order:4}#av-planet-ribbon-header .av-hps-sign{order:3}#av-planet-ribbon-header .av-hps-item em{order:5}\n#av-planet-ribbon-header .av-ribbon-pause{position:absolute;width:1px;height:1px;opacity:0;overflow:hidden}#av-planet-ribbon-header .av-ribbon-control{flex:0 0 24px;height:23px;display:grid;place-items:center;cursor:pointer;color:#dcecff;font-size:14px;border:0;border-radius:6px}#av-planet-ribbon-header .av-ribbon-control::after{content:\"Ⅱ\"}#av-planet-ribbon-header .av-ribbon-pause:checked~.av-ribbon-control::after{content:\"▶\"}#av-planet-ribbon-header .av-ribbon-pause:focus-visible~.av-ribbon-control{outline:2px solid #f3d996;outline-offset:-2px}#av-planet-ribbon-header .av-ribbon-pause:checked~.av-ribbon-window .av-hps-track{animation-play-state:paused}#av-planet-ribbon-header .av-ribbon-window:hover .av-hps-track{animation-play-state:paused}\n@keyframes avHeaderPlanetGlide{from{transform:translateX(-50%)}to{transform:translateX(0)}}\n@media(prefers-reduced-motion:reduce){#av-planet-ribbon-header .av-hps-track{animation:none;transform:none}#av-planet-ribbon-header .av-ribbon-window{overflow-x:auto;mask-image:none}#av-planet-ribbon-header .av-hps-sequence[aria-hidden=\"true\"],#av-planet-ribbon-header .av-ribbon-control,#av-planet-ribbon-header .av-ribbon-pause{display:none}}\n</style>";
const HEADER_PLANET_RIBBON_HTML = "<div role=\"region\" id=\"av-planet-ribbon-header\" aria-label=\"Pozițiile planetelor calculate la deschiderea paginii\"><input type=\"checkbox\" class=\"av-ribbon-pause\" id=\"av-header-planets-pause\" aria-label=\"Oprește derularea pozițiilor planetare\"><div class=\"av-ribbon-window\" data-av-home-planets data-orbit-planets><span style=\"padding-left:12px\">Se calculează pozițiile planetelor…</span></div><label class=\"av-ribbon-control\" for=\"av-header-planets-pause\" title=\"Pauză / redare\"></label></div>";

const PRIMARY_INTERNAL_NAV = ["header#av-site-header nav#menu.menu","header.top nav[aria-label=\"Navigare\"]","header.head nav[aria-label=\"Navigare\"]","header.guide-header nav.guide-menu","header.kb-head nav","header.work-forum-header nav.main-nav","header.avx-head nav.avx-links","header.av-top nav.av-mini-nav"];
const SHARED_MENU_STYLE = "<style id=\"av-shared-menu-style\">\n  .av-shared-menu{display:inline-flex!important;align-items:center;position:relative;flex:0 0 auto;margin-inline-start:auto}\n  .av-shared-menu>button,.av-shared-menu .av-pro-menu-close{display:grid!important;place-items:center;box-sizing:border-box;min-width:44px;min-height:44px;margin:0;padding:4px 11px;border:1px solid #638db9;border-radius:10px;background:#0b1c35;color:#fff4d8;font:750 13px/1.1 system-ui,sans-serif;cursor:pointer}\n  .av-shared-menu>button span{font-size:20px;line-height:1}\n  .av-shared-menu dialog:not([open]){display:none!important}\n  .av-shared-menu dialog[open]{display:block!important;box-sizing:border-box;position:fixed;inset:auto;top:max(10px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);width:min(580px,calc(100% - 20px));max-width:none;max-height:calc(100dvh - 20px);height:auto;margin:0;padding:10px;border:1px solid #8a9fc3;border-radius:17px;background:linear-gradient(145deg,#142c4a,#081527 75%);box-shadow:0 12px 45px #000b;color:#fff4dd;overflow:auto;overscroll-behavior:contain}\n  .av-shared-menu dialog::backdrop{background:#050e1d}\n  .av-shared-menu .av-shared-menu-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin:0;padding:0;align-items:stretch}\n  .av-shared-menu .av-pro-menu-head{display:flex!important;grid-column:1/-1;align-items:center;justify-content:space-between;gap:6px;margin:0;padding:0 2px 6px;border:0}\n  .av-shared-menu .av-imperial-brand{display:flex!important;align-items:center;gap:7px;color:#ffe9b7;font:normal 700 25px/1 Georgia,serif}\n  .av-shared-menu .av-imperial-edition{display:none!important}\n  .av-shared-menu .av-pro-menu-close{font-size:20px;line-height:1}\n  .av-shared-menu .av-shared-menu-grid>details{display:block!important;margin:0;min-width:0}\n  .av-shared-menu .av-shared-menu-grid>details[open]{grid-column:1/-1}\n  .av-shared-menu .av-shared-menu-grid>a,.av-shared-menu summary,.av-shared-menu details div>a{box-sizing:border-box;position:relative;isolation:isolate;display:flex!important;align-items:center;min-height:46px;min-width:0;margin:0;padding:7px 9px;border:1px solid #4d719a;border-left:2px solid #8cc8ef;border-radius:7px 13px 7px 13px;background:linear-gradient(140deg,#1d3657,#101e35 73%);color:#fff7e6!important;-webkit-text-fill-color:#fff7e6!important;font:750 clamp(11px,3.2vw,13px)/1.18 system-ui,sans-serif;text-align:left;text-decoration:none!important;overflow-wrap:anywhere;overflow:hidden}\n  .av-shared-menu .av-shared-menu-grid>:nth-child(4n+2),.av-shared-menu .av-shared-menu-grid>:nth-child(4n+3)>summary{border-left-color:#e4c283}\n  .av-shared-menu .av-shared-menu-grid>:nth-child(4n+4),.av-shared-menu .av-shared-menu-grid>:nth-child(4n+5)>summary{border-left-color:#c3a5f2}\n  .av-shared-menu summary{cursor:pointer;justify-content:space-between;gap:6px;list-style:none}\n  .av-shared-menu summary::-webkit-details-marker{display:none}\n  .av-shared-menu summary::after{content:\"+\";color:#86e7c7;font-weight:800;font-size:16px}\n  .av-shared-menu details[open]>summary::after{content:\"−\";color:#ffb4a1}\n  .av-shared-menu details:not([open])>div{display:none!important}\n  .av-shared-menu details[open]>div{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;padding-top:6px}\n  .av-shared-menu .av-menu-method-art{position:absolute!important;inset:0 0 0 auto;width:54%;height:100%;object-fit:cover;opacity:.5;mask-image:linear-gradient(90deg,transparent 0%,#000 55%);z-index:-1;pointer-events:none}\n  .av-shared-menu :is(a,button,summary):focus-visible{outline:2px solid #fff0ba;outline-offset:1px}\n  .av-shared-menu [aria-current=\"page\"]{border-color:#f0d39a!important}\n  html:has(.av-shared-menu dialog[open]){overflow:hidden}\n@media(max-width:820px){\n.av-shared-menu dialog[open]{border-color:#d4be80;background:radial-gradient(ellipse at 75% 0%,#1b528655,transparent 58%),linear-gradient(118deg,#020917,#071b37 38%,#0b2b50 68%,#06152b);box-shadow:0 12px 40px #000b,0 0 18px #65caff38}\n.av-shared-menu .av-imperial-word{background:linear-gradient(145deg,#fff1bc 0%,#d1a64f 26%,#6fbfe6 67%,#d4f4ff 100%);-webkit-background-clip:text;background-clip:text;color:#f5dc8e;-webkit-text-fill-color:transparent}\n.av-shared-menu dialog[open]:not(:has(details[open])){height:calc(100dvh - 20px)}\n.av-shared-menu dialog[open]:not(:has(details[open])) .av-shared-menu-grid{min-height:100%;grid-template-rows:44px;grid-auto-rows:minmax(52px,1fr);align-content:stretch}\n.av-shared-menu dialog[open]:not(:has(details[open])) .av-shared-menu-grid>details>summary{height:100%}\n.av-shared-menu .av-shared-menu-grid>a:has(>.av-menu-method-art),.av-shared-menu .av-shared-menu-grid>details>summary:has(>.av-menu-method-art){display:grid!important;grid-template-columns:clamp(34px,10vw,43px) minmax(0,1fr);align-items:center;gap:9px;min-height:52px;padding:7px 8px;border-radius:12px;border:1px solid transparent;background:linear-gradient(145deg,#183958 0%,#0c2543 42%,#071529 100%) padding-box,linear-gradient(135deg,#f6df99 0%,#ac8a4c 23%,#407ab2 63%,#a7e6ff 100%) border-box}\n.av-shared-menu .av-shared-menu-grid>details>summary:has(>.av-menu-method-art){grid-template-columns:clamp(34px,10vw,43px) minmax(0,1fr) 15px;gap:8px}\n.av-shared-menu .av-menu-method-card>.av-menu-method-art{display:block!important;position:static!important;inset:auto;width:100%;height:34px;max-width:100%;box-sizing:border-box;object-fit:contain;opacity:1;mask-image:none;z-index:auto;grid-column:1;grid-row:1;margin:0;padding:2px;border:1px solid #6f9bc1;border-radius:8px;background:#07162e}\n.av-shared-menu .av-menu-method-card>span{grid-column:2;grid-row:1;min-width:0;max-width:none;position:static;font-size:clamp(11.5px,3.35vw,13.5px);line-height:1.24;overflow-wrap:anywhere;white-space:normal;text-align:left}\n.av-shared-menu summary.av-menu-method-card::after{grid-column:3;grid-row:1;justify-self:center}\n}\n  @media(min-width:821px){.av-shared-menu dialog[open]{top:16px;padding:13px}.av-shared-menu .av-shared-menu-grid>a,.av-shared-menu summary,.av-shared-menu details div>a{font-size:13px}}\n  @media(forced-colors:active){.av-shared-menu .av-shared-menu-grid>a,.av-shared-menu summary,.av-shared-menu details div>a,.av-shared-menu button{background:Canvas!important;color:CanvasText!important;-webkit-text-fill-color:CanvasText!important;border-color:ButtonText!important}}\n</style>";

function renderInternalMenu(markup) {
  markup = markup.replace('<details class="av-menu-more">', "<details class=\"av-menu-group\"><summary>Contact</summary><div class=\"av-menu-group-links\"><a href=\"tel:+40722128220\">Telefon · 0722 128 220</a><a href=\"https://wa.me/40722128220\">WhatsApp · mesaj direct</a><a href=\"mailto:contact@astrovip.ro\">Email · contact@astrovip.ro</a><a href=\"https://www.google.com/maps?cid=15612666586801751925\">Adresă · Bulevardul Unirii 33</a></div></details>" + '<details class="av-menu-more">');
  return `<div class="av-shared-menu" data-av-menu-version="current"><button type="button" aria-controls="av-shared-menu-panel" aria-expanded="false" aria-label="Deschide meniul AstroVip"><span aria-hidden="true">☰</span></button><dialog id="av-shared-menu-panel" aria-label="Meniul AstroVip"><nav class="av-shared-menu-grid" data-av-menu-cards="shared" aria-label="Navigare principală AstroVip">${markup}</nav></dialog><script>(()=>{const wrapper=document.currentScript.parentElement;const button=wrapper.querySelector("button");const panel=wrapper.querySelector("dialog");const close=panel.querySelector(".av-pro-menu-close");button.addEventListener("click",()=>{if(!panel.open){panel.showModal();button.setAttribute("aria-expanded","true");close?.focus()}});panel.addEventListener("close",()=>{button.setAttribute("aria-expanded","false");button.focus({preventScroll:true})});close?.addEventListener("click",()=>panel.close());panel.addEventListener("click",event=>{if(event.target===panel){const b=panel.getBoundingClientRect();if(event.clientX<b.left||event.clientX>b.right||event.clientY<b.top||event.clientY>b.bottom)panel.close();return}if(event.target.closest("a[href]"))panel.close()});for(const link of panel.querySelectorAll("a[href]")){const u=new URL(link.href,location.href);if(u.origin===location.origin&&u.pathname===location.pathname&&!u.hash)link.setAttribute("aria-current","page")}})();</script></div>`;
}

const SPECTACULAR_MOBILE_MENU_STYLE = `<style id="av-mobile-royal-crystal-menu" data-av-theme="royal-sapphire-cosmic-responsive-20261230">
@layer astrovip-menu-fit {
@media (forced-colors:none) {
  /* Royal Sapphire Cosmic: one responsive surface for home, shared and translated menus. */
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open) {
    box-sizing:border-box!important;display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;
    align-content:start!important;align-items:stretch!important;gap:8px!important;overflow-x:hidden!important;
    padding:12px!important;border:2px solid #e8ba42!important;border-radius:22px!important;
    background:radial-gradient(ellipse at 50% 0%,#fff5b9 0%,#e0f6ff 20%,#2c79c3 58%,#103575 100%)!important;
    color:#0a2258!important;box-shadow:0 12px 40px #020e397a,inset 0 0 25px #e1fbff,0 0 12px #dfb64155!important;
  }
  html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,header#av-site-header nav#av-intl-menu.open {
    position:fixed!important;inset:72px clamp(10px,2vw,24px) auto auto!important;width:min(560px,calc(100vw - 20px))!important;
    max-width:none!important;height:auto!important;max-height:calc(100dvh - 82px)!important;
    overflow-y:auto!important;overscroll-behavior:contain!important;scrollbar-width:thin!important;scrollbar-color:#b58a25 #eaf5ff!important;
  }
  .av-shared-menu dialog[open]{background:#e5f5ff!important;border:2px solid #e8ba42!important;padding:0!important;border-radius:22px!important;max-height:calc(100dvh - 20px)!important}
  .av-shared-menu dialog[open] .av-shared-menu-grid{padding:12px!important;border:0!important;border-radius:20px!important}
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>.av-pro-menu-head{
    position:relative!important;top:auto!important;display:flex!important;grid-column:1/-1!important;
    align-items:center!important;justify-content:center!important;gap:8px!important;margin:0 0 3px!important;padding:10px 49px 12px 4px!important;
    min-height:72px!important;border:0!important;border-radius:14px!important;
    background:radial-gradient(ellipse at 50% 0%,#fffef2,#e0f5ff 46%,#6ab6f1 90%)!important;
    box-shadow:inset 0 -2px 0 #f6cf58,0 2px 8px #17518a32!important;backdrop-filter:none!important;
  }
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>.av-pro-menu-head>.av-imperial-brand{
    display:flex!important;align-items:center!important;justify-content:center!important;gap:6px!important;
    color:#0b307c!important;-webkit-text-fill-color:#0b307c!important;white-space:nowrap!important;
    font:normal 800 clamp(27px,6.6vw,43px)/1 Georgia,serif!important;letter-spacing:-.03em!important;
    text-shadow:0 1px 0 #fff,0 2px 1px #cf941d,0 0 10px #fff!important;
  }
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>.av-pro-menu-head .av-imperial-crown{display:inline!important;color:#af720a!important;-webkit-text-fill-color:#af720a!important;font:normal 800 .85em/1 Georgia,serif!important;text-shadow:0 1px #fff9d1!important}
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>.av-pro-menu-head .av-imperial-word{color:inherit!important;-webkit-text-fill-color:currentColor!important;font:inherit!important;letter-spacing:inherit!important}
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>.av-pro-menu-head .av-imperial-edition{display:none!important}
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open) .av-pro-menu-close{
    position:absolute!important;right:4px!important;top:50%!important;transform:translateY(-50%)!important;display:grid!important;place-items:center!important;
    width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important;padding:0!important;margin:0!important;
    border:2px solid #f8d971!important;border-radius:50%!important;background:linear-gradient(145deg,#175dbc,#08255b)!important;
    color:#fff9db!important;-webkit-text-fill-color:#fff9db!important;font:800 28px/1 system-ui,sans-serif!important;box-shadow:0 2px 6px #19377666!important;
  }
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>:is(a,details){box-sizing:border-box!important;min-width:0!important;width:100%!important;max-width:none!important;margin:0!important;align-self:stretch!important}
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>details{display:block!important;padding:0!important;border:0!important;background:none!important}
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>details[open]{grid-column:1/-1!important;min-width:0!important;max-width:none!important;width:100%!important}
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>:is(a),:is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>details>summary{
    box-sizing:border-box!important;position:relative!important;isolation:isolate!important;display:flex!important;
    align-items:center!important;justify-content:space-between!important;gap:7px!important;min-width:0!important;min-height:62px!important;
    height:100%!important;margin:0!important;padding:8px!important;text-align:left!important;white-space:normal!important;overflow-wrap:anywhere!important;
    background:radial-gradient(ellipse at 10% 12%,#85d5ff 0%,transparent 38%) padding-box,
      linear-gradient(160deg,#fff 8%,#f3f8ff 46%,#c9e6ff 88%,#faffff) padding-box,
      linear-gradient(145deg,#fff5bc,#dda925 36%,#fff0a4 62%,#9f6b08) border-box!important;
    border:2px solid transparent!important;border-radius:16px!important;
    box-shadow:inset 0 1px 2px #fff,inset 0 -2px 5px #8ec7ed,0 2px 4px #355d8c50!important;
    color:#0b2659!important;-webkit-text-fill-color:#0b2659!important;
    font:800 clamp(12px,3vw,16px)/1.22 system-ui,sans-serif!important;text-shadow:none!important;text-decoration:none!important;
    cursor:pointer!important;overflow:hidden!important;
  }
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>details[open]>summary{height:auto!important;min-height:62px!important;border-color:#a66b08!important}
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>:is(a),:is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>details>summary{list-style:none!important}
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>details>summary::-webkit-details-marker{display:none!important}
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>:is(a)::before,:is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>details>summary::before{display:none!important;content:none!important}
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>:is(a)::after,:is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>details>summary::after{
    content:"›"!important;display:grid!important;position:static!important;inset:auto!important;transform:none!important;place-items:center!important;
    flex:0 0 14px!important;min-width:14px!important;width:14px!important;height:24px!important;padding:0!important;margin:0!important;
    color:#865800!important;-webkit-text-fill-color:#865800!important;background:none!important;border:0!important;box-shadow:none!important;font:800 22px/1 system-ui,sans-serif!important;
  }
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>details>summary::after{content:"+"!important}
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>details[open]>summary::after{content:"−"!important}
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>:is(a).av-menu-method-card,:is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>details>summary.av-menu-method-card,:is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>a.av-intl-sapphire-card:has(>img){
    display:grid!important;grid-template-columns:clamp(28px,8vw,44px) minmax(0,1fr) 14px!important;
    gap:6px!important;align-items:center!important;justify-items:stretch!important;
  }
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open) :is(a,summary)>:is(img.av-menu-method-art,img):first-child{
    display:block!important;position:static!important;inset:auto!important;transform:none!important;opacity:1!important;mask-image:none!important;z-index:auto!important;
    grid-column:1!important;grid-row:1!important;align-self:center!important;justify-self:center!important;
    width:100%!important;height:clamp(32px,8vw,44px)!important;max-width:44px!important;margin:0!important;padding:2px!important;box-sizing:border-box!important;
    object-fit:contain!important;object-position:center!important;border:1px solid #e9bd42!important;border-radius:10px!important;
    background:radial-gradient(ellipse at 50% 30%,#195dab,#082756)!important;box-shadow:0 1px 3px #14528e55,inset 0 1px 1px #eaf9ff!important;
  }
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open) :is(a,summary).av-menu-method-card>span,:is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>a.av-intl-sapphire-card:has(>img)>span{
    position:static!important;inset:auto!important;transform:none!important;grid-column:2!important;grid-row:1!important;
    min-width:0!important;max-width:none!important;padding:0!important;margin:0!important;text-align:left!important;
    white-space:normal!important;overflow-wrap:anywhere!important;color:inherit!important;-webkit-text-fill-color:currentColor!important;font:inherit!important;
  }
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>:is(a).av-menu-method-card::after,:is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>details>summary.av-menu-method-card::after{grid-column:3!important;grid-row:1!important}
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>details[open]>div{
    display:grid!important;grid-template-columns:minmax(0,1fr)!important;grid-auto-rows:auto!important;gap:6px!important;
    box-sizing:border-box!important;width:100%!important;height:auto!important;min-height:0!important;max-width:none!important;
    padding:8px!important;margin:6px 0 0!important;border:1px solid #d5ab45!important;border-radius:12px!important;background:#d9ebff!important;
  }
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>details[open]>div>a{
    box-sizing:border-box!important;display:flex!important;align-items:center!important;justify-content:space-between!important;
    width:100%!important;min-width:0!important;min-height:46px!important;height:auto!important;margin:0!important;padding:9px 10px!important;
    border:1px solid #afc8e3!important;border-radius:9px!important;background:linear-gradient(145deg,#fff,#eaf5ff)!important;
    color:#112b55!important;-webkit-text-fill-color:#112b55!important;font:650 14px/1.3 system-ui,sans-serif!important;text-decoration:none!important;text-shadow:none!important;white-space:normal!important;
  }
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>details:not([open])>div{display:none!important}
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open) :is(a,summary,button):focus-visible{outline:3px solid #1259a0!important;outline-offset:-3px!important}
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>:is(a):hover,:is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>details>summary:hover{box-shadow:inset 0 0 0 2px #f4d369,0 3px 8px #0f46785c!important}
  html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open::after,.av-shared-menu dialog[open] .av-shared-menu-grid::after{
    content:"TIMING-UL CONTEAZĂ"!important;display:block!important;grid-column:1/-1!important;position:static!important;
    width:auto!important;height:auto!important;padding:13px 6px!important;margin:4px 0 0!important;text-align:center!important;
    color:#fff0a5!important;-webkit-text-fill-color:#fff0a5!important;font:normal 800 clamp(16px,4.4vw,25px)/1.1 Georgia,serif!important;
    background:linear-gradient(135deg,#2165b5,#061b5a 65%,#0a3b8c)!important;border:2px solid #e8ba42!important;border-radius:18px!important;box-shadow:inset 0 0 10px #66d0ff!important;
  }
}
@media (max-width:820px) and (forced-colors:none), (max-width:1100px) and (max-height:600px) and (orientation:landscape) and (forced-colors:none) {
  /* Fluid full-screen menu: document order stays unchanged at every breakpoint. */
  html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,header#av-site-header nav#av-intl-menu.open{
    inset:0!important;width:100%!important;max-width:none!important;height:100dvh!important;max-height:100dvh!important;
    margin:0!important;overflow-y:auto!important;overscroll-behavior:contain!important;
  }
  .av-shared-menu dialog[open]{
    inset:0!important;transform:none!important;width:100%!important;max-width:none!important;
    height:100dvh!important;max-height:100dvh!important;margin:0!important;padding:0!important;border:0!important;
    border-radius:0!important;overflow-y:auto!important;overscroll-behavior:contain!important;
  }
  .av-shared-menu dialog[open] .av-shared-menu-grid{min-height:100%!important}
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open){
    --av-menu-gap:clamp(5px,1.8vw,9px);
    --av-menu-head-height:clamp(58px,9dvh,68px);
    --av-menu-cell-height:clamp(58px,7.2dvh,68px);
    --av-menu-columns:2;
    box-sizing:border-box!important;grid-template-columns:repeat(var(--av-menu-columns),minmax(0,1fr))!important;
    padding:max(8px,env(safe-area-inset-top,0px)) max(8px,env(safe-area-inset-right,0px)) max(8px,env(safe-area-inset-bottom,0px)) max(8px,env(safe-area-inset-left,0px))!important;
    gap:var(--av-menu-gap)!important;border-radius:0!important;align-content:stretch!important;
    grid-template-rows:var(--av-menu-head-height)!important;grid-auto-rows:minmax(var(--av-menu-cell-height),auto)!important;
  }
  /* The Romanian menu has exactly fourteen cards and one motto. Keep its header and footer
     independent of the flexible card rows; alternate language menus can have other counts. */
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid):not(:has(>details[open])):has(>:nth-child(15):last-child){
    grid-template-rows:var(--av-menu-head-height) repeat(7,minmax(var(--av-menu-cell-height),1fr)) minmax(44px,auto)!important;
  }
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>.av-pro-menu-head{
    position:sticky!important;top:env(safe-area-inset-top,0px)!important;z-index:5!important;
    box-sizing:border-box!important;min-height:var(--av-menu-head-height)!important;height:var(--av-menu-head-height)!important;
    max-height:var(--av-menu-head-height)!important;margin:0!important;padding:6px 50px 6px 8px!important;
  }
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>a,:is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>details>summary{
    min-height:var(--av-menu-cell-height)!important;padding:clamp(5px,1.65vw,9px)!important;gap:5px!important;
    border-radius:13px!important;font-size:clamp(12px,3.35vw,15px)!important;line-height:1.2!important;
    overflow-wrap:anywhere!important;word-break:normal!important;
  }
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>a.av-menu-method-card,:is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>details>summary.av-menu-method-card,:is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>a.av-intl-sapphire-card:has(>img){
    gap:clamp(4px,1.25vw,8px)!important;grid-template-columns:clamp(25px,7.4vw,40px) minmax(0,1fr) 12px!important;
  }
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open) :is(a,summary)>:is(img.av-menu-method-art,img):first-child{
    height:clamp(29px,8.5vw,42px)!important;max-width:40px!important;
  }
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open):has(>details[open]){grid-template-columns:1fr!important;grid-template-rows:var(--av-menu-head-height) auto!important;grid-auto-rows:auto!important;align-content:start!important}
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open):has(>details[open])>:is(a,details:not([open])){display:none!important}
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open):has(>details[open])::after{display:none!important;content:none!important}
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>details[open]>summary{
    position:sticky!important;top:calc(var(--av-menu-head-height) + env(safe-area-inset-top,0px) + var(--av-menu-gap))!important;z-index:4!important;
    min-height:48px!important;height:auto!important;overflow:visible!important;
  }
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>details[open]>div{grid-template-columns:minmax(0,1fr)!important;grid-auto-rows:auto!important;align-content:start!important}
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>details[open]>div>a{min-height:46px!important;font-size:clamp(13px,3.5vw,15px)!important;text-align:left!important}
}
@media (min-width:650px) and (max-width:1100px) and (max-height:600px) and (orientation:landscape) and (forced-colors:none) {
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open){--av-menu-columns:4;--av-menu-head-height:54px;--av-menu-cell-height:56px;--av-menu-gap:6px}
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid):not(:has(>details[open])):has(>:nth-child(15):last-child){
    grid-template-rows:var(--av-menu-head-height) repeat(4,minmax(var(--av-menu-cell-height),1fr)) minmax(42px,auto)!important;
  }
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid):not(:has(>details[open])):has(>:nth-child(15):last-child)>:nth-child(14),
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid):not(:has(>details[open])):has(>:nth-child(15):last-child)>:nth-child(15){grid-column:span 2!important}
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>a,:is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>details>summary{font-size:clamp(11.5px,1.8vw,14px)!important;padding:5px!important;gap:4px!important}
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>a.av-menu-method-card,:is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>details>summary.av-menu-method-card,:is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>a.av-intl-sapphire-card:has(>img){grid-template-columns:clamp(25px,4vw,36px) minmax(0,1fr) 12px!important;gap:4px!important}
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open) :is(a,summary)>:is(img.av-menu-method-art,img):first-child{height:30px!important;max-width:36px!important}
}
@media (max-width:340px) and (forced-colors:none) {
  /* Very narrow phones retain readable labels and touch targets; scroll rather than clip. */
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open){grid-template-columns:1fr!important;grid-template-rows:var(--av-menu-head-height)!important;grid-auto-rows:minmax(54px,auto)!important;align-content:start!important}
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid):not(:has(>details[open])):has(>:nth-child(15):last-child){grid-template-rows:var(--av-menu-head-height)!important;grid-auto-rows:minmax(54px,auto)!important}
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>a,:is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>details>summary{font-size:14px!important}
  :is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>a.av-menu-method-card,:is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>details>summary.av-menu-method-card,:is(html.av-ultra-home-production body.av-ux-refresh header#av-site-header#av-site-header.top[data-av-portal="reference-v2"] #menu#menu#menu#menu.menu.open,.av-shared-menu dialog[open] .av-shared-menu-grid,header#av-site-header nav#av-intl-menu.open)>a.av-intl-sapphire-card:has(>img){grid-template-columns:34px minmax(0,1fr) 14px!important}
}
}
</style>`;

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
const CANONICAL_NAP_STYLE = `<style id="av-canonical-nap-style">.av-canonical-nap{box-sizing:border-box;width:min(1120px,calc(100% - 28px));margin:18px auto 0;padding:12px 16px;border-top:1px solid rgba(231,198,106,.28);border-bottom:1px solid rgba(57,255,20,.13);color:#cfd8d2;text-align:center;font:650 12px/1.55 Inter,system-ui,-apple-system,"Segoe UI",sans-serif;letter-spacing:.01em}.av-canonical-nap strong{color:#f0d887;font-weight:850}.av-canonical-nap span{display:block;margin-top:2px}footer .av-canonical-nap a{display:inline-flex!important;align-items:center!important;min-height:28px!important;padding:0 2px;color:#d9efe0!important;text-decoration:underline!important;text-underline-offset:3px!important}footer .av-canonical-nap a:focus-visible{outline:2px solid #ffdc65;outline-offset:2px}@media(max-width:620px){.av-canonical-nap{width:calc(100% - 24px);padding:11px 10px;font-size:11px;line-height:1.6}}</style>`;
const HOME_AUTHORITY_STYLE = `<style id="av-home-local-authority-style">.av-home-local-authority{box-sizing:border-box;width:min(1120px,calc(100% - 28px));margin:10px auto 16px;padding:9px 14px;border:1px solid rgba(231,198,106,.28);border-radius:12px;background:linear-gradient(180deg,rgba(8,17,13,.92),rgba(3,8,6,.96));color:#d8dfda;text-align:center;font:700 12px/1.45 Inter,system-ui,-apple-system,"Segoe UI",sans-serif;box-shadow:inset 0 1px 0 rgba(255,255,255,.03)}.av-home-local-authority strong{color:#f1d983}.av-home-local-authority a{color:#9cf4b7!important;font-weight:850;text-decoration:none}.av-home-local-authority a:hover{text-decoration:underline;text-underline-offset:3px}.av-home-local-authority--mobile{display:none}@media(max-width:820px){.av-home-local-authority--desktop{display:none!important}.av-home-local-authority--mobile{display:block!important;width:calc(100% - 24px);margin:9px 12px 13px;padding:9px 11px;font-size:11px;line-height:1.5;border-radius:11px}}</style>`;
const HOME_AUTHORITY_MOBILE = `<div class="av-home-local-authority av-home-local-authority--mobile"><strong>Cătălin Smaranda · Astrolog București</strong> · Bulevardul Unirii 33 · Consultații 1:1 premium · 5,0/5 din 32 recenzii · <a href="/despre-astrovip/">Despre AstroVip</a></div>`;
const HOME_AUTHORITY_DESKTOP = `<div class="av-home-local-authority av-home-local-authority--desktop"><strong>Cătălin Smaranda · Astrolog București</strong> · Bulevardul Unirii 33 · Consultații 1:1 premium · 5,0/5 din 32 recenzii · <a href="/despre-astrovip/">Despre AstroVip</a></div>`;
const DESKTOP_COMPACT_STYLE = `<style id="av-desktop-compact-20261227">\n/* AstroVip desktop density: retain content, image proportions and all touch/mobile styles. */

@media (min-width: 821px) {
  /* Shared contact, consultation and footer rhythm. */
  html body #contact, html body #av-home-translations {padding-block:26px!important}
  html body #contact .av-contact-hub__inner {padding:16px 20px!important}
  html body .av-contextual-consultation {margin-block:12px!important;padding-block:12px!important}
  html body #astrovip-footer {padding-block:14px 12px!important}
  html body #astrovip-footer .avf-shell {width:min(1280px,calc(100% - 48px))!important;max-width:1280px!important}
  html body #astrovip-footer .avf-main {gap:12px!important;margin-bottom:10px!important}
  html body #astrovip-footer .avf-column {padding-block:12px!important}
  html body #astrovip-footer .avf-social {margin-block:4px!important}
  html body #astrovip-footer .avf-tools {padding-block:10px!important}
  html body #astrovip-footer .avf-legal {margin-top:8px!important;padding-block:8px!important}
  html body #astrovip-footer .avf-assurance {margin-block:10px!important}
  html body #astrovip-footer .av-canonical-nap {padding-block:12px!important;margin-top:8px!important}
  /* Remove decorative footer artwork while preserving every link and official badge. */
  html:is(.av-ultra-home-production.av-future-cards,:root) body:not(.guide-page) footer#astrovip-footer.avf-footer .avf-column--booking::before,
  html:is(.av-ultra-home-production.av-future-cards,:root) body:not(.guide-page) footer#astrovip-footer.avf-footer .avf-column--booking::after {content:none!important;display:none!important;background:none!important}
  html:is(.av-ultra-home-production.av-future-cards,:root) body:not(.guide-page) footer#astrovip-footer.avf-footer .avf-column--booking {min-height:0!important;justify-content:flex-start!important;gap:8px!important}
  html:is(.av-ultra-home-production.av-future-cards,:root) body:not(.guide-page) footer#astrovip-footer.avf-footer .avf-column--booking .avf-actions {margin-top:8px!important}
  html:is(.av-ultra-home-production.av-future-cards,:root) body:not(.guide-page) footer#astrovip-footer.avf-footer .avf-main {align-items:start!important}
  html:is(.av-ultra-home-production.av-future-cards,:root) body:not(.guide-page) footer#astrovip-footer.avf-footer .avf-column--booking {align-self:stretch!important;justify-content:center!important}
  /* Homepage: a consistent section rhythm instead of large blank gutters. */
  html.av-ultra-home-production body #top > :is(#av-ultra-crystal,#cine-analizeaza-harta,#intrebari-frecvente,#av-explore-home,#av-home-payment-cta) {padding-block:16px!important}
  html.av-ultra-home-production body #top #av-orbit-hero {padding-block:10px 12px!important}
  html.av-ultra-home-production body #top #av-orbit-hero .av-orbit-layout {row-gap:4px!important}
  html.av-ultra-home-production body #top #av-orbit-hero .av-home-hero-actions {padding-block:8px!important;gap:8px!important}
  html.av-ultra-home-production body #top .av-trust-path,
  html.av-ultra-home-production body #top :is(#intrebari-frecvente,#av-explore-home) .av-explore-inner {width:min(1240px,calc(100% - 48px))!important;max-width:1240px!important}
  html.av-ultra-home-production body #top .av-trust-path {padding:16px!important;gap:10px!important;align-items:start}
  html.av-ultra-home-production body #top .av-trust-path .av-trust-proof {gap:8px!important}
  /* This editorial review card contains a short link, not the old full review widget.
     The old 540px intrinsic placeholder was reserving a tall empty area off-screen. */
  html.av-ultra-home-production body #top .av-trust-proof article#av-home-reviews {content-visibility:visible!important;contain-intrinsic-size:none!important;min-height:0!important;height:auto!important;padding:10px 14px!important}
  html.av-ultra-home-production body #top .av-trust-proof article#av-home-example[data-av-study-layout="editorial"] {padding:14px!important;gap:16px!important}
  html.av-ultra-home-production body #top #av-home-example[data-av-study-layout="editorial"] h3 {font-size:clamp(23px,2.4vw,32px)!important}
  html.av-ultra-home-production body #top .av-trust-path .av-conv-studies {margin-block:2px!important}
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] {padding-block:12px!important}
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-track {gap:14px!important}
  /* Shared guide templates: preserve sidebar, article text, calculators and charts. */
  html body.guide-page main .guide-hero {padding-block:34px 28px!important}
  html body.guide-page main .guide-wrap.guide-breadcrumbs {padding-block:10px 4px!important}
  html body.guide-page main .guide-wrap.guide-main {padding-block:14px 32px!important;width:min(1240px,calc(100% - 48px))!important;max-width:1240px!important}
  html body.guide-page main .guide-layout {gap:16px!important}
  html body.guide-page main .guide-content > section {padding:18px 22px!important;margin-bottom:12px!important}
  html body.guide-page main .guide-content > .guide-author {margin-top:16px!important;padding-block:16px!important}
  html body.guide-page main .guide-aside {gap:10px!important}
  html body.guide-page .guide-footer {padding-block:16px!important}
  /* Offers: retain every price, feature, and full-size booking button. */
  html body.av-offers-dedicated main #oferte {padding-block:24px!important}
  html body.av-offers-dedicated main #oferte .av-offers-head {margin-bottom:12px!important}
  html body.av-offers-dedicated main #oferte .av-offers-grid {gap:10px!important}
  html body.av-offers-dedicated main #oferte .av-offer {padding:13px!important}
  html body.av-offers-dedicated main #oferte .av-offer .av-sapphire-features {padding-top:8px!important;gap:5px!important}
  html body.av-offers-dedicated main #oferte .av-offer .av-sapphire-pay-note {padding-top:8px!important}
  html body.av-offers-dedicated main #oferte .av-offers-note {margin-block:10px!important}
  /* Beat older route-specific density declarations without touching the mobile cascade. */
  html body.av-offers-dedicated main#top section#oferte {padding-top:24px!important;padding-bottom:24px!important}
  html.av-ultra-home-production body footer#astrovip-footer.avf-footer {padding-top:14px!important;padding-bottom:12px!important}
  html body main > div.kb-wrap > div.grid:has(> a.card) {padding-bottom:20px!important;margin-bottom:18px!important}
  html body main > #studii-de-caz-home .av-case-showcase-head {margin-bottom:12px!important}
  html body main > #studii-de-caz-home .av-case-showcase-head > :is(h2,p) {margin-block:4px 8px!important;line-height:1.24!important}
  html body main > #studii-de-caz-home .av-case-showcase-copy > :is(h3,p) {margin-block:4px 8px!important;line-height:1.45!important}
  html body main > #studii-de-caz-home .av-case-showcase-copy h3 {line-height:1.25!important}
  html.av-ultra-home-production body #top .av-trust-path .av-conv-studies {grid-column:1/-1!important}
  /* Knowledge-base and case-study index: use the space available rather than large gutters. */
  html body main > .kb-hero {padding-block:18px 12px!important}
  html body main > .kb-wrap {margin-block:14px!important}
  html body main > .kb-wrap > .note {margin-block:14px!important;padding:14px!important}
  html body main > .kb-wrap > .bar {margin-block:12px!important}
  html body main > .kb-wrap > .grid {padding-bottom:20px!important;margin-bottom:18px!important;gap:12px!important}
  html body main > .kb-wrap > .grid > .card > .copy {padding:13px!important}
  html body main > .kb-wrap > section {margin-block:12px!important;padding-block:16px!important}
  html body main > #studii-de-caz-home {padding-block:16px!important}
  html body main > #studii-de-caz-home .av-case-showcase-frame {padding:14px!important}
  html body main > #studii-de-caz-home .av-case-showcase-grid {gap:12px!important}
  html body main > #studii-de-caz-home .av-case-showcase-copy {padding:12px!important}
  html body .kb-foot {padding-block:16px!important}
}
@media (min-width: 1180px) {
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card {flex:0 0 calc((100% - 40px)/6)!important}
  html.av-ultra-home-production body #top .av-trust-proof article#av-home-example[data-av-study-layout="editorial"] {grid-template-columns:minmax(0,.82fr) minmax(0,1.18fr)!important}
  html.av-ultra-home-production body #top .av-trust-path {grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important}
  html.av-ultra-home-production body #top #av-home-example .av-home-study-cover {max-width:440px!important}
  html.av-ultra-home-production body #top .av-trust-proof article#av-home-example[data-av-study-layout="editorial"] {grid-template-columns:minmax(0,440px) minmax(0,1fr)!important}
  html.av-ultra-home-production body #top #av-home-example[data-av-study-layout="editorial"] > .av-study-editorial-copy {max-width:62ch!important}
  html.av-ultra-home-production body #top .av-trust-path .av-trust-next {grid-column:1!important;display:flex!important;flex-wrap:wrap!important;gap:6px!important}
  html.av-ultra-home-production body #top .av-trust-path .av-medical-home {grid-column:2!important;width:100%!important;max-width:none!important;margin:0!important;align-self:start!important}

  html body main > .kb-wrap:has(> .grid > .card) {width:min(1280px,calc(100% - 48px))!important;max-width:1280px!important}
  html body main > .kb-wrap > .grid:has(> .card) {grid-template-columns:repeat(4,minmax(0,1fr))!important}
}
/* Clean lower homepage: no ornamental orbital lines in the language and contact sections. */
html.av-ultra-home-production.av-future-cards body:not(.guide-page) section#av-home-translations,
html.av-ultra-home-production.av-future-cards body:not(.guide-page) section#contact.av-contact-hub {
  background:#081626!important;background-image:none!important;
  position:relative!important;z-index:1!important;isolation:isolate!important;
}
html.av-ultra-home-production.av-future-cards body:not(.guide-page) section:is(#av-home-translations,#contact)::before,
html.av-ultra-home-production.av-future-cards body:not(.guide-page) section:is(#av-home-translations,#contact)::after {
  content:none!important;display:none!important;background:none!important;
}
/* Equal, compact legal cards across all shared footers. Retain the original marks and links. */
html:is(.av-ultra-home-production.av-future-cards,:root) body footer#astrovip-footer.avf-footer .avf-assurance {
  box-sizing:border-box!important;display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;
  align-items:stretch!important;justify-content:center!important;gap:10px!important;
  width:min(520px,calc(100% - 24px))!important;max-width:520px!important;padding:0!important;
  margin:12px auto!important;content-visibility:visible!important;contain-intrinsic-size:none!important;
}
html:is(.av-ultra-home-production.av-future-cards,:root) body footer#astrovip-footer.avf-footer .avf-assurance section.avf-assurance-card {
  box-sizing:border-box!important;display:block!important;min-width:0!important;width:100%!important;
  height:auto!important;min-height:0!important;padding:0!important;margin:0!important;border:0!important;
  border-radius:12px!important;background:transparent!important;box-shadow:none!important;
  content-visibility:visible!important;contain-intrinsic-size:none!important;overflow:visible!important;
}
html:is(.av-ultra-home-production.av-future-cards,:root) body footer#astrovip-footer.avf-footer .avf-assurance section.avf-assurance-card::before,
html:is(.av-ultra-home-production.av-future-cards,:root) body footer#astrovip-footer.avf-footer .avf-assurance section.avf-assurance-card::after {
  content:none!important;display:none!important;
}
html:is(.av-ultra-home-production.av-future-cards,:root) body footer#astrovip-footer.avf-footer .avf-assurance-card a.avf-assurance-image {
  box-sizing:border-box!important;display:grid!important;grid-template-rows:40px 32px!important;
  place-items:center!important;gap:5px!important;width:100%!important;height:94px!important;aspect-ratio:auto!important;
  min-height:94px!important;max-height:none!important;margin:0!important;padding:8px 10px!important;
  border:1px solid rgba(255,202,66,.5)!important;border-radius:12px!important;
  background:linear-gradient(145deg,#142c47,#091728)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.07)!important;
  text-decoration:none!important;overflow:hidden!important;opacity:1!important;visibility:visible!important;
}
html:is(.av-ultra-home-production.av-future-cards,:root) body footer#astrovip-footer.avf-footer .avf-assurance-card a.avf-assurance-image:is(:hover,:focus-visible) {
  border-color:#FFCA42!important;outline:2px solid #FFCA42;outline-offset:2px;
}
html:is(.av-ultra-home-production.av-future-cards,:root) body footer#astrovip-footer.avf-footer .avf-assurance-image img {
  display:block!important;width:100%!important;height:40px!important;max-width:176px!important;max-height:40px!important;
  object-fit:contain!important;object-position:center!important;margin:0!important;padding:0!important;
  border:0!important;border-radius:4px!important;box-shadow:none!important;transform:none!important;opacity:1!important;visibility:visible!important;
}
html:is(.av-ultra-home-production.av-future-cards,:root) body footer#astrovip-footer.avf-footer .avf-assurance-image .avf-assurance-desktop-label {
  display:grid!important;place-items:center!important;text-align:center!important;min-width:0!important;width:100%!important;
  color:#FFCA42!important;font:750 13px/1.2 Inter,system-ui,sans-serif!important;white-space:normal!important;text-decoration:none!important;
}
@media(max-width:600px){
  html:is(.av-ultra-home-production.av-future-cards,:root) body footer#astrovip-footer.avf-footer .avf-assurance {gap:8px!important;width:calc(100% - 16px)!important}
  html:is(.av-ultra-home-production.av-future-cards,:root) body footer#astrovip-footer.avf-footer .avf-assurance-card a.avf-assurance-image {padding:8px 7px!important}
  html:is(.av-ultra-home-production.av-future-cards,:root) body footer#astrovip-footer.avf-footer .avf-assurance-image .avf-assurance-desktop-label {font-size:11.5px!important}
}
/* Desktop badges: uniform visible image plates, fixed baseline and equal card dimensions. */
@media(min-width:821px){
  html:is(.av-ultra-home-production.av-future-cards,:root) body footer#astrovip-footer.avf-footer .avf-assurance {
    width:min(520px,calc(100% - 24px))!important;max-width:520px!important;
  }
  html:is(.av-ultra-home-production.av-future-cards,:root) body footer#astrovip-footer.avf-footer .avf-assurance-card a.avf-assurance-image {
    grid-template-rows:68px 22px!important;height:112px!important;min-height:112px!important;
    padding:8px 10px!important;gap:4px!important;
  }
  html:is(.av-ultra-home-production.av-future-cards,:root) body footer#astrovip-footer.avf-footer .avf-assurance-image img {
    box-sizing:border-box!important;width:204px!important;height:68px!important;max-width:100%!important;max-height:68px!important;
    object-fit:contain!important;background:#081626!important;border:1px solid rgba(255,202,66,.28)!important;border-radius:6px!important;
  }
}
/* AstroVip TV: compact video cards, generous visual separation; preserve all visual treatments and controls. */
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-track {
  gap:14px!important;
}
/* Only the video episodes are reduced; the remaining chronology cards keep their existing sizes. */
@media(min-width:1180px){
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card.avtv-feature {
    flex:0 0 calc((100% - 88px)/7)!important;
  }
}
@media(min-width:821px) and (max-width:1050px){
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card.avtv-feature {
    flex:0 0 calc((100% - 64px)/5)!important;
  }
}
@media(min-width:1051px) and (max-width:1179px){
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card.avtv-feature {
    flex:0 0 calc((100% - 74px)/6)!important;
  }
}
@media(min-width:541px) and (max-width:820px){
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card.avtv-feature {
    flex:0 0 calc((100% - 46px)/3.45)!important;
  }
}
@media(max-width:540px){
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-track {
    gap:12px!important;
  }
}
/* Mobile micro-episodes: half the previous width, full portrait with accessible controls. */
@media(max-width:540px){
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card.avtv-feature {
    flex:0 0 max(66px,calc((100% - 50px)/4))!important;
  }
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-feature .avtv-copy {
    padding:4px 3px!important;gap:3px!important;
  }
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-feature .avtv-feature-meta {
    display:grid!important;grid-template-columns:1fr 1fr!important;gap:1px!important;
    font-size:9px!important;line-height:1.15!important;padding:0 0 3px!important;
  }
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-feature-meta time {
    grid-row:2!important;grid-column:1/-1!important;text-align:center!important;
  }
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-feature-meta span:last-child {
    text-align:right!important;grid-row:1!important;grid-column:2!important;
  }
}
/* Mobile micro-episodes: unclutter card footer, preserve study link in playback dialog. */
@media(max-width:540px){
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-feature .avtv-actions .avtv-secondary {
    display:none!important;
  }
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-feature .avtv-actions {
    display:grid!important;grid-template-columns:minmax(0,1fr)!important;place-items:center!important;gap:0!important;
  }
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-feature .avtv-actions > button.avtv-play.avtv-watch {
    width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important;
    background:transparent!important;border:0!important;box-shadow:none!important;
    border-radius:9px!important;
  }
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-feature .avtv-actions > button.avtv-play.avtv-watch span {
    display:grid!important;place-items:center!important;width:32px!important;height:30px!important;
    background:#FF0000!important;border:1px solid #ff4141!important;border-radius:8px!important;
    box-shadow:0 2px 6px #0006!important;font-size:15px!important;transform:none!important;
  }
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-feature .avtv-actions > button.avtv-play.avtv-watch:hover span {
    background:#e60000!important;
  }
}
/* Red Ferrari rings on the episode and study sequence numbers, not on the dates. */
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-feature-meta > span:first-child,
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card .avtv-index {
  box-sizing:border-box!important;display:inline-grid!important;place-items:center!important;
  width:20px!important;height:20px!important;min-width:20px!important;min-height:20px!important;
  padding:0!important;border:1.5px solid #FF0000!important;border-radius:50%!important;
  color:#FFFF00!important;-webkit-text-fill-color:#FFFF00!important;
  background:#0b1c32!important;font-weight:850!important;line-height:1!important;
}
@media(max-width:540px){
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-feature-meta > span:first-child {
    width:17px!important;height:17px!important;min-width:17px!important;min-height:17px!important;
    justify-self:start!important;align-self:center!important;
  }
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-feature-meta > span:last-child {
    align-self:center!important;
  }
}
/* Square episode tiles; captions below rather than tall portrait cards. */
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card.avtv-feature {
  border:0!important;background:transparent!important;box-shadow:none!important;
  border-radius:11px!important;overflow:visible!important;
}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-feature .avtv-art {
  box-sizing:border-box!important;width:100%!important;height:auto!important;aspect-ratio:1/1!important;
  border:1px solid #FFCA42!important;border-radius:11px!important;background:#0b1c32!important;
}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-feature .avtv-art img {
  object-fit:cover!important;object-position:center 19%!important;transform:none!important;
}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-feature .avtv-copy {
  background:transparent!important;border:0!important;box-shadow:none!important;padding:4px 2px!important;
}
@media(min-width:541px){
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-feature .avtv-copy {
    padding:5px 3px!important;
  }
}
@media(max-width:540px){
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-feature .avtv-copy {
    padding:4px 1px 0!important;height:27px!important;min-height:27px!important;gap:0!important;
  }
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-feature .avtv-feature-meta {
    display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;
    padding:0!important;margin:0!important;border:0!important;gap:1px!important;
    font-size:9px!important;line-height:1.15!important;
  }
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-feature-meta > span:first-child {
    position:absolute!important;z-index:3!important;left:4px!important;top:4px!important;
    width:17px!important;height:17px!important;
  }
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-feature .avtv-actions {
    display:block!important;width:0!important;height:0!important;padding:0!important;margin:0!important;
  }
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-feature .avtv-actions > button.avtv-play.avtv-watch {
    position:absolute!important;z-index:4!important;inset:auto 0 27px auto!important;
    width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important;
    display:grid!important;place-items:end!important;padding:3px!important;
    background:transparent!important;border:0!important;box-shadow:none!important;
  }
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-feature .avtv-actions > button.avtv-play.avtv-watch span {
    width:25px!important;height:22px!important;font-size:12px!important;border-radius:6px!important;
    box-shadow:0 2px 6px #0009!important;
  }
}
/* The rest of the same scroll track must fit the height of the square video tiles,
   otherwise offscreen editorial cards reserve a large empty area under the videos. */
@media(max-width:540px){
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:not(.avtv-feature) {
    display:grid!important;grid-template-columns:68px minmax(0,1fr)!important;align-items:stretch!important;
    min-height:94px!important;height:100px!important;flex:0 0 max(155px,calc((100% - 12px)/2))!important;
  }
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:not(.avtv-feature) .avtv-art {
    width:68px!important;height:68px!important;align-self:start!important;border-bottom:0!important;
    border-radius:9px!important;aspect-ratio:1/1!important;
  }
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:not(.avtv-feature) .avtv-copy {
    min-height:0!important;padding:4px 5px!important;gap:3px!important;justify-content:space-between!important;
  }
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:not(.avtv-feature) .avtv-category {
    display:none!important;
  }
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:not(.avtv-feature) .avtv-copy h3 {
    font-size:11px!important;line-height:1.15!important;min-height:0!important;margin:0!important;
    display:-webkit-box!important;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden!important;
  }
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:not(.avtv-feature) .avtv-read {
    font-size:10px!important;min-height:44px!important;width:100%!important;padding:3px!important;
  }
}
/* Editorial title: retain the existing slider controls, with a tighter responsive header. */
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-head {
  margin-bottom:8px!important;gap:6px!important;
}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-kicker {
  letter-spacing:.10em!important;font-weight:800!important;
}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-title h2 {
  margin:2px 0 3px!important;font-size:clamp(23px,2.1vw,30px)!important;
}
@media(max-width:540px){
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-head {
    display:grid!important;grid-template-columns:minmax(0,1fr) auto!important;align-items:center!important;
    gap:2px 7px!important;margin-bottom:6px!important;
  }
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-title {display:contents!important}
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-kicker,
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-title h2 {grid-column:1/-1!important}
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-title p {
    grid-column:1!important;line-height:1.3!important;font-size:10.5px!important;
  }
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-nav {
    grid-column:2!important;gap:3px!important;margin:0!important;
  }
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-nav button {
    width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important;
  }
}
/* A miniature cinema clapperboard beside the editorial series title. */
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-title h2 {
  display:flex!important;align-items:center!important;gap:7px!important;
}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-title .avtv-clapper {
  width:30px!important;height:30px!important;flex:0 0 30px!important;
  display:block!important;overflow:visible!important;filter:drop-shadow(0 1px 3px #ffca4233);
}
@media(max-width:540px){
  html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-title .avtv-clapper {
    width:25px!important;height:25px!important;flex-basis:25px!important;
  }
}
/* Uniform AstroVip TV event plaques, modelled on the ANPC / ethical-code badges. */
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)) {
 display:flex!important;flex-direction:column!important;align-self:flex-start!important;justify-content:flex-start!important;gap:6px!important;
 height:auto!important;min-height:0!important;overflow:visible!important;border:0!important;background:transparent!important;box-shadow:none!important;
}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)) .avtv-art {
 box-sizing:border-box!important;width:100%!important;height:auto!important;aspect-ratio:1/1!important;flex:none!important;
 border:1px solid #FFCA42!important;border-radius:11px!important;align-self:stretch!important;background:#081626!important;
}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)) .avtv-copy {
 display:block!important;box-sizing:border-box!important;width:100%!important;height:auto!important;min-height:0!important;flex:none!important;
 padding:0!important;margin:0!important;border:0!important;background:transparent!important;box-shadow:none!important;
}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card .avtv-copy a.avtv-event-card:is(.avtv-secondary,.avtv-read) {
 box-sizing:border-box!important;display:grid!important;grid-template-rows:auto minmax(0,1fr)!important;align-items:center!important;justify-items:center!important;
 width:100%!important;height:76px!important;min-height:76px!important;max-height:none!important;margin:0!important;padding:7px 5px!important;gap:4px!important;
 border:1px solid rgba(255,202,66,.5)!important;border-radius:10px!important;
 background:linear-gradient(145deg,#142c47,#091728)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.07)!important;
 text-align:center!important;text-decoration:none!important;letter-spacing:0!important;overflow:hidden!important;
}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-event-card:is(.avtv-secondary,.avtv-read):is(:hover,:focus-visible) {
 border-color:#FFCA42!important;outline:2px solid #FFCA42;outline-offset:1px;
}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-event-card .avtv-event-date {
 display:block!important;white-space:nowrap!important;color:#FFFF00!important;-webkit-text-fill-color:#FFFF00!important;
 font:750 11px/1.2 system-ui,sans-serif!important;font-variant-numeric:tabular-nums!important;
 width:100%!important;border-bottom:1px solid #FFCA4240;padding:0 0 4px!important;margin:0!important;
}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-event-card .avtv-event-name {
 display:block!important;min-width:0!important;width:100%!important;color:#fff4db!important;-webkit-text-fill-color:#fff4db!important;
 font:750 13px/1.15 system-ui,sans-serif!important;overflow-wrap:normal!important;hyphens:auto!important;white-space:normal!important;
 margin:0!important;padding:0!important;align-self:center!important;
}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card .avtv-index {
 position:absolute!important;z-index:3!important;left:5px!important;top:5px!important;
}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-art > button.avtv-play.avtv-watch {
 position:absolute!important;z-index:4!important;inset:auto 0 0 auto!important;transform:none!important;
 width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important;
 display:grid!important;place-items:end!important;padding:3px!important;margin:0!important;border:0!important;background:transparent!important;box-shadow:none!important;
}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-art > button.avtv-play.avtv-watch span {
 display:grid!important;place-items:center!important;width:30px!important;height:26px!important;border-radius:6px!important;
 background:#FF0000!important;border:1px solid #ff4141!important;color:#fff!important;-webkit-text-fill-color:#fff!important;
 font-size:12px!important;line-height:1!important;box-shadow:0 2px 6px #0009!important;
}
@media(min-width:1180px){
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)){flex:0 0 calc((100% - 88px)/7)!important}
}
@media(min-width:1051px) and (max-width:1179px){
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)){flex:0 0 calc((100% - 74px)/6)!important}
}
@media(min-width:821px) and (max-width:1050px){
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)){flex:0 0 calc((100% - 64px)/5)!important}
}
@media(min-width:541px) and (max-width:820px){
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)){flex:0 0 calc((100% - 46px)/3.45)!important}
}
@media(max-width:540px){
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)){
  flex:0 0 max(66px,calc((100% - 50px)/4))!important;gap:5px!important;
 }
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card .avtv-copy a.avtv-event-card:is(.avtv-secondary,.avtv-read){
  height:79px!important;min-height:79px!important;padding:5px 3px!important;gap:3px!important;border-radius:8px!important;
 }
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-event-card .avtv-event-date{
  font-size:9px!important;padding-bottom:3px!important;
 }
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-event-card .avtv-event-name{
  font-size:10px!important;line-height:1.13!important;overflow-wrap:anywhere!important;
 }
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card .avtv-index{
  width:17px!important;height:17px!important;min-width:17px!important;min-height:17px!important;left:4px!important;top:4px!important;
 }
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-art > button.avtv-play.avtv-watch span{width:25px!important;height:22px!important}
}
@media(max-width:375px){
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card .avtv-copy a.avtv-event-card:is(.avtv-secondary,.avtv-read){padding-inline:1px!important}
}

/* AstroVip TV — Sapphire Cinema floating holographic deck (visual only). */
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider]{box-sizing:border-box!important;position:relative!important;isolation:isolate;overflow:hidden!important;padding:clamp(5px,.75vw,10px)!important;margin:0 auto!important;border:0!important;border-radius:0!important;background:radial-gradient(ellipse at 50% 10%,#123b64 0%,transparent 53%),radial-gradient(ellipse at 50% 80%,#0074b64d 0%,transparent 62%),linear-gradient(180deg,#06101f 0%,#091d35 64%,#03101c 100%)!important;box-shadow:none!important}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider]::before{content:'';position:absolute;z-index:-1;inset:0 2% auto;height:2px;background:linear-gradient(90deg,transparent 0%,#28c4ff 17%,#ffe39a 50%,#28c4ff 83%,transparent);box-shadow:0 0 18px #42c7ff99;pointer-events:none}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider]::after{content:'';position:absolute;z-index:-1;inset:auto 0 0;height:35%;background:repeating-linear-gradient(90deg,transparent 0 8.25%,#47c7ff12 8.3% 8.45%,transparent 8.5% 16.65%),linear-gradient(0deg,#020b15,transparent);mask-image:linear-gradient(to top,#000,transparent);pointer-events:none}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-head{position:relative;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:7px!important;margin:0!important;padding:1px 3px 3px!important;border:0!important}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-title{display:block!important;min-width:0!important}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-title h2{color:#ffdc76!important;-webkit-text-fill-color:#ffdc76!important;font:800 clamp(23px,2.7vw,39px)/1.06 Georgia,serif!important;letter-spacing:-.035em!important;margin:0!important;padding:0!important;background:none!important;text-shadow:0 -1px 0 #fff8cc,0 1px 0 #c18b26,0 2px 0 #8b5a16,0 4px 3px #000b,0 0 23px #ffc44355!important;filter:none!important}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-nav{display:flex!important;align-items:center!important;justify-content:center!important;gap:3px!important;margin:0!important;padding:2px!important;border:1px solid #6cc9fbcc!important;border-radius:999px!important;background:linear-gradient(180deg,#204f7b,#071325 64%)!important;box-shadow:0 0 15px #1a9ee64d,inset 0 1px 0 #d9f6fc66!important}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-nav button{width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important;border:1px solid #e8ca76b3!important;border-radius:50%!important;background:radial-gradient(circle at 30% 20%,#3f698f,#08182b 75%)!important;color:#ffdc70!important;box-shadow:inset 0 1px 0 #fef0ac44,0 2px 7px #020711aa!important;font-size:23px!important}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-nav .avtv-pause{background:radial-gradient(circle at 35% 20%,#ffe497,#b87812 90%)!important;color:#071727!important;-webkit-text-fill-color:#071727!important;box-shadow:0 0 12px #ffcc4966,inset 0 1px 0 #fff5c3!important}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-progress{background:#031321!important;border:1px solid #65bfe969!important;border-radius:8px!important;padding:7px 8px!important;color:#b9f1ff!important;font:850 13px/1.1 ui-monospace,Consolas,monospace!important;letter-spacing:.025em!important;text-shadow:0 0 8px #2bcfff77!important}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-track{position:relative;gap:9px!important;padding:8px 3px 14px!important;align-items:stretch!important;scrollbar-color:#43c9f8 #081b30!important;background:radial-gradient(ellipse at 50% 91%,#36baff33 0%,transparent 63%),linear-gradient(0deg,transparent 3%,#76cbff38 4%,transparent 5%,transparent 12%,#254b68 12.5%,transparent 13%)!important}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)){box-sizing:border-box!important;position:relative!important;display:grid!important;grid-template-columns:minmax(0,1fr) 44px!important;grid-template-rows:auto minmax(44px,1fr)!important;align-self:stretch!important;align-items:stretch!important;gap:0!important;height:auto!important;min-height:0!important;margin:0!important;padding:2px!important;border:1px solid transparent!important;border-radius:11px!important;background:linear-gradient(155deg,#173e62,#061525 58%,#0b2340) padding-box,linear-gradient(130deg,#d9faff 0%,#30caff 18%,#e0b461 38%,#142e4e 53%,#30caff 77%,#fff0ad 100%) border-box!important;box-shadow:0 2px 0 #0c4665,0 4px 0 -2px #29d8ffbb,0 7px 8px -3px #000e,0 9px 13px -5px #29caffbb,inset 0 1px 0 #effaff55!important;overflow:visible!important;translate:0 -3px;transition:translate .22s ease,box-shadow .22s ease!important}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)):nth-child(even){translate:0 2px}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature))::after{content:'';position:absolute;z-index:-1;left:8%;right:8%;bottom:-9px;height:5px;border-radius:50%;background:radial-gradient(ellipse,#4dd3ff70 0%,#08a3e62b 38%,transparent 73%);pointer-events:none}
@media(hover:hover) and (pointer:fine){html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)):hover,html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)):focus-within{translate:0 -8px;box-shadow:0 2px 0 #0c4665,0 8px 0 -3px #29caff,0 13px 17px -5px #000e,0 15px 20px -8px #25c9ffcc,inset 0 1px 0 #fff1b555!important}}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)) .avtv-art{grid-column:1/-1!important;grid-row:1!important;box-sizing:border-box!important;width:100%!important;height:auto!important;aspect-ratio:1/1!important;flex:none!important;border:1px solid #d6bb77aa!important;border-radius:8px!important;overflow:hidden!important;background:#051424!important;box-shadow:0 0 0 1px #041422!important}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)) .avtv-art img{object-fit:cover!important;transform:none!important}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)) .avtv-copy{grid-column:1!important;grid-row:2!important;align-self:stretch!important;display:flex!important;flex-direction:column!important;width:100%!important;height:auto!important;min-height:0!important;padding:0!important;margin:0!important;border:0!important;background:transparent!important;box-shadow:none!important}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:not(.avtv-feature){grid-template-columns:minmax(0,1fr)!important}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card .avtv-copy a.avtv-event-card:is(.avtv-secondary,.avtv-read){display:flex!important;flex:1 1 auto!important;flex-direction:column!important;justify-content:flex-start!important;align-items:center!important;width:100%!important;height:auto!important;min-height:44px!important;max-height:none!important;margin:0!important;padding:2px 1px!important;gap:1px!important;border:0!important;border-radius:6px!important;background:transparent!important;box-shadow:none!important;overflow:visible!important}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-event-card .avtv-event-date{color:#ffff00!important;-webkit-text-fill-color:#ffff00!important;font:800 10px/1.2 system-ui,sans-serif!important;letter-spacing:0!important;white-space:nowrap!important;text-shadow:0 0 7px #e5ee4270!important;width:100%!important;padding:0 0 2px!important;border-bottom:1px solid #6fbdde4a!important;text-align:center!important}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-event-card .avtv-event-name{flex:1 1 auto!important;display:-webkit-box!important;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden!important;max-height:2.26em!important;color:#fff4db!important;-webkit-text-fill-color:#fff4db!important;font:750 10.5px/1.13 system-ui,sans-serif!important;overflow-wrap:anywhere!important;hyphens:auto!important;text-align:center!important;min-height:0!important}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card .avtv-index{border-radius:50%!important;top:5px!important;left:5px!important;box-shadow:0 0 7px #ff303080!important}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card.avtv-feature > button.avtv-play.avtv-watch{grid-column:2!important;grid-row:2!important;position:static!important;inset:auto!important;transform:none!important;align-self:center!important;justify-self:center!important;display:grid!important;place-items:center!important;width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important;border:0!important;padding:0!important;margin:0!important;background:transparent!important;box-shadow:none!important}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card.avtv-feature > button.avtv-play.avtv-watch span{display:grid!important;place-items:center!important;width:34px!important;height:24px!important;border-radius:8px!important;background:#ff0000!important;border:1px solid #ff5656!important;color:#fff!important;-webkit-text-fill-color:#fff!important;box-shadow:0 2px 10px #ff00005c!important;font-size:15px!important}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card.avtv-feature > button.avtv-play.avtv-watch:hover span{background:#e90000!important}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-footer{position:relative;margin:0!important;padding:3px 0 0!important;gap:5px!important;border-top:1px solid #4bb6fb44!important}
@media(min-width:1280px){html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)){flex:0 0 calc((100% - 54px)/10)!important}}
@media(min-width:1180px) and (max-width:1279px){html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)){flex:0 0 calc((100% - 48px)/9)!important}}
@media(min-width:1051px) and (max-width:1179px){html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)){flex:0 0 calc((100% - 42px)/8)!important}}
@media(min-width:821px) and (max-width:1050px){html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)){flex:0 0 calc((100% - 36px)/7)!important}}
@media(min-width:681px) and (max-width:820px){html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)){flex:0 0 calc((100% - 30px)/6)!important}}
@media(min-width:541px) and (max-width:680px){html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)){flex:0 0 calc((100% - 24px)/5)!important}}
@media(max-width:540px){
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider]{padding:5px!important}
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-head{flex-direction:column!important;align-items:center!important;gap:3px!important;padding:1px 0!important;margin-bottom:0!important}
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-title h2{justify-content:center!important;font-size:clamp(22px,6.4vw,30px)!important;white-space:normal!important;text-align:center!important}
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-nav{justify-content:center!important;gap:4px!important;padding:3px!important}
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-track{gap:6px!important;padding:6px 2px 12px!important}
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)){flex:0 0 calc((100% - 16px)/3)!important;grid-template-columns:minmax(0,1fr)!important;grid-template-rows:auto minmax(55px,1fr) auto!important;border-radius:10px!important;padding:3px!important}
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:not(.avtv-feature){grid-template-rows:auto minmax(55px,1fr)!important}
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card .avtv-copy a.avtv-event-card:is(.avtv-secondary,.avtv-read){min-height:55px!important;padding:3px 1px 1px!important;gap:2px!important}
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-event-card .avtv-event-date{font-size:10px!important}
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-event-card .avtv-event-name{font-size:10.5px!important;line-height:1.13!important;min-height:29px!important}
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card.avtv-feature > button.avtv-play.avtv-watch{grid-column:1!important;grid-row:3!important;justify-self:stretch!important;width:100%!important;height:44px!important}
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card.avtv-feature > button.avtv-play.avtv-watch span{width:38px!important;height:24px!important}
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-footer{font-size:10px!important}
}
@media(prefers-reduced-motion:reduce){html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)),html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)):hover,html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)):focus-within{transition:none!important;translate:none!important}}
@media(forced-colors:active){html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-title h2,html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-event-card .avtv-event-date,html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-event-card .avtv-event-name{color:CanvasText!important;-webkit-text-fill-color:CanvasText!important;text-shadow:none!important}}

/* Neon micro-deck: edge highlights and narrow layouts, without extra decorative content. */
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature))::before{content:'';position:absolute;z-index:2;left:8px;top:-1px;width:33%;height:2px;border-radius:2px;background:linear-gradient(90deg,transparent,#eaffff,#38dafa,transparent);box-shadow:0 0 6px #46e8ff;pointer-events:none}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-track{background:radial-gradient(ellipse at 50% 91%,#0074be77 0%,transparent 65%),linear-gradient(0deg,transparent 4%,#71e6ff55 5%,transparent 6%,transparent 12%,#eac97044 12.5%,transparent 13%)!important}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-nav{box-shadow:0 0 11px #1aaffc88,inset 0 1px 0 #ecfaff99,0 3px 8px #020711aa!important}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card.avtv-feature > button.avtv-play.avtv-watch span{border-radius:6px!important}
@media(min-width:541px) and (max-width:820px){html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)){grid-template-columns:minmax(0,1fr)!important;grid-template-rows:auto minmax(39px,1fr) auto!important}html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:not(.avtv-feature){grid-template-rows:auto minmax(39px,1fr)!important}html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card.avtv-feature > button.avtv-play.avtv-watch{grid-column:1!important;grid-row:3!important;justify-self:stretch!important;width:100%!important}}
@media(min-width:430px) and (max-width:540px){html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)){flex:0 0 calc((100% - 22px)/4)!important}}

/* AstroVip 3000 Holographic Cinema — scoped visual only, upright glass cards. */
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider]{background:linear-gradient(180deg,#03101f70 0%,#04182a35 48%,#03101a30 82%,#03101aac 100%),url('/assets/astrovip-tv/antigravity-deck-3000.webp') center 74%/cover no-repeat,#061728!important;border-radius:0!important}
@media(max-width:820px){html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider]{background:linear-gradient(180deg,#03101f70 0%,#04182a35 48%,#03101a30 82%,#03101aac 100%),url('/assets/astrovip-tv/antigravity-deck-800-20261231.webp') center 74%/cover no-repeat,#061728!important;}}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider]::after{height:27%;background:radial-gradient(ellipse at 50% 65%,#54e7ff26 0%,transparent 73%),linear-gradient(0deg,#020b15b0,transparent)!important;mask-image:none!important}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-track{isolation:isolate;gap:6px!important;padding:7px 3px 14px!important;background:radial-gradient(ellipse 52% 12% at 50% 94%,#43e4ff58 0%,#169cdd35 30%,transparent 78%),linear-gradient(0deg,transparent 4%,#eac97092 5%,#39dfff88 6%,transparent 8%,transparent 10%,#5edaff45 11%,transparent 12%)!important}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)){border-radius:11px!important;translate:0 0!important;transform:none!important;scale:1;transform-origin:center center;background:linear-gradient(157deg,#194766e8 0%,#061927f5 54%,#092c43e8 100%) padding-box,linear-gradient(135deg,#dffcff 0%,#29d7ff 19%,#a5efff 34%,#b3934e 52%,#24caff 75%,#c9ffff 100%) border-box!important;box-shadow:0 0 0 1px #56dfff44,0 0 9px #35d4ff70,inset 0 0 8px #8ee8ff35,0 7px 11px -4px #010811ee,0 11px 11px -8px #32dfffbb!important;transition:scale .22s ease,translate .22s ease,box-shadow .22s ease!important}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)):nth-child(even){translate:0 0!important}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature))::before{left:10%;width:80%;background:linear-gradient(90deg,transparent,#a7f9ff,#fff6c1,#75e9ff,transparent)!important;box-shadow:0 0 8px #47e8ff!important}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature))::after{bottom:-11px;height:7px;left:1%;right:1%;background:radial-gradient(ellipse,#adfbff99 0%,#16bdff80 30%,#128de62b 55%,transparent 76%)!important}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card .avtv-art{border-color:#e4c362cc!important;box-shadow:0 0 0 1px #ffffc01f,0 0 4px #f1c26030!important}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-nav{background:linear-gradient(180deg,#20678dcc,#06182af5 70%)!important;border-color:#76edff!important;box-shadow:0 0 12px #1aaffc99,inset 0 1px 0 #ecfaff99,0 3px 8px #020711aa!important}
html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-footer{background:linear-gradient(90deg,#041423b0,#10364a9c,#041423b0)!important;border-color:#73dfff77!important;border-radius:999px!important;padding:4px 8px!important}
@media(min-width:1180px){html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)):nth-child(8n+4),html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)):nth-child(8n+5){scale:1.025;translate:0 -2px!important;box-shadow:0 0 12px #39dcffad,0 11px 14px -6px #19cafa99,inset 0 0 7px #c9faff50!important}}
@media(max-width:540px){html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider]{background-position:center 73%!important}html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-track{gap:7px!important;padding:9px 3px 17px!important}html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)){flex:0 0 calc((100% - 20px)/3)!important}html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)):nth-child(3n+2){scale:1.025;translate:0 -2px!important;box-shadow:0 0 11px #39dcffaa,0 10px 12px -5px #19cafa99,inset 0 0 7px #c9faff50!important}html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-footer{padding:4px 5px!important;border-radius:8px!important}}
@media(hover:hover) and (pointer:fine){html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)):hover,html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)):focus-within{translate:0 -3px!important;scale:1.025;box-shadow:0 0 15px #8bf2ffb0,0 10px 14px -5px #19cafa99,inset 0 0 7px #c9faff50!important}}
@media(prefers-reduced-motion:reduce){html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)),html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)):nth-child(n),html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)):hover,html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)):focus-within{transition:none!important;translate:none!important;scale:1!important}}
@media(forced-colors:active){html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider]{background:Canvas!important}html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)){background:Canvas!important;border-color:CanvasText!important;box-shadow:none!important}}

/* AstroVip 3000 — compact readable four-tile deck; three on the smallest phones. */
@media(max-width:540px){
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider]{padding-inline:6px!important;background-position:center 63%!important}
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider]::after{inset:auto 2% 23px!important;height:24px!important;border-radius:50%!important;border:1px solid #e1bf72cc!important;box-sizing:border-box!important;background:radial-gradient(ellipse at 50% 46%,#c7ffffa0 0%,#39eaff78 8%,#087fa64d 25%,#07192ad9 60%,#0d4c73e6 72%,#60e8ffaf 78%,#002232 87%,#d1a950a0 97%,#122c43 100%)!important;box-shadow:0 2px 0 #e5bc6799,0 4px 0 #12263c,0 6px 0 #c6a15b88,0 8px 8px #010811cf,0 -2px 14px #2ce3ff80,inset 0 0 7px #b8fbff80!important;mask-image:none!important;pointer-events:none}
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-track{gap:4px!important;padding:6px 0 15px!important;scroll-padding-inline:0!important;background:radial-gradient(ellipse 42% 13% at 50% 87%,#49e4ff26,transparent 83%)!important;scrollbar-width:none!important}
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-track::-webkit-scrollbar{display:none!important}
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)){flex:0 0 calc((100% - 12px)/4)!important;grid-template-rows:auto minmax(39px,1fr) auto!important;padding:2px!important}
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:not(.avtv-feature){grid-template-rows:auto minmax(39px,1fr)!important}
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card .avtv-copy a.avtv-event-card:is(.avtv-secondary,.avtv-read){min-height:39px!important;padding:2px 1px 0!important;gap:1px!important}
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-event-card .avtv-event-name{font-size:10px!important;line-height:1.13!important;min-height:0!important}
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-event-card .avtv-event-date{font-size:9.5px!important}
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card .avtv-index{top:3px!important;left:3px!important;padding:2px 3px!important;font-size:9px!important}
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card.avtv-feature > button.avtv-play.avtv-watch span{width:34px!important;height:22px!important;font-size:13px!important}
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)):nth-child(4n+2){scale:1.015;translate:0 -1px!important}
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-footer{position:relative;background:linear-gradient(90deg,#041423e6,#10364ae6,#041423e6)!important;border:1px solid #73dfff77!important;border-radius:999px!important;padding:4px 7px!important}
}
@media(max-width:540px) and (prefers-reduced-motion:reduce){html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)),html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)):nth-child(n){scale:1!important;translate:none!important}}
@media(max-width:540px) and (forced-colors:active){html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider]::after{display:none!important}}
@media(max-width:359px){html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)){flex:0 0 calc((100% - 8px)/3)!important}}
/* Mobile holo-console: all layers sit in the existing lower tile only.
   Opaque portraits, original outline, dimensions and red Play stay unchanged. */
@media(max-width:820px) and (forced-colors:none){
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card:is(.avtv-feature,:not(.avtv-feature)){
  background:
   linear-gradient(135deg,transparent 0%,transparent 11%,#8aeaff55 12%,transparent 13%,transparent 86%,#ffda7550 87%,transparent 88%) bottom/100% 84px no-repeat padding-box,
   linear-gradient(0deg,#17d8ff75 0px,transparent 2px,transparent 96%,#a1edff4a 100%) bottom/100% 84px no-repeat padding-box,
   radial-gradient(ellipse at 50% 100%,#1984da83 0%,#123a6c45 45%,transparent 70%) bottom/100% 84px no-repeat padding-box,
   linear-gradient(156deg,#174981 0%,#0a1e40 37%,#071b35 63%,#124c7b 100%) bottom/100% 84px no-repeat padding-box,
   linear-gradient(157deg,#194766e8 0%,#061927f5 54%,#092c43e8 100%) padding-box,
   linear-gradient(135deg,#dffcff 0%,#29d7ff 19%,#a5efff 34%,#b3934e 52%,#24caff 75%,#c9ffff 100%) border-box!important;
 }
 html.av-ultra-home-production body #top #av-chrono-ticker[data-avtv-slider] .avtv-card .avtv-copy a.avtv-event-card:is(.avtv-secondary,.avtv-read){background:transparent!important}
}
</style>`;
const DEEP_SPACE_VIOLET_STYLE = `<style id="av-deep-space-violet-home">
/* Deep Space Violet — homepage override, injected last (after DESKTOP_COMPACT) */
html.av-future-cards.av-premium-v9 body{--av-dsv-violet:#c4b5fd;--av-dsv-magenta:#f0abfc;--av-dsv-ink:#2e1065;--av-dsv-text:#ede9fe;--av-dsv-grad:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)}
/* generic homepage links/headings: violet instead of gold/cream */
html.av-future-cards.av-premium-v9 body main#top a:not(.av-orbit-cta):not(.avco-book):not(.av-orbit-forum){color:#ddd6fe!important;-webkit-text-fill-color:#ddd6fe!important}
html.av-future-cards.av-premium-v9 body main#top a:not(.av-orbit-cta):not(.avco-book):not(.av-orbit-forum):hover{color:#f0abfc!important;-webkit-text-fill-color:#f0abfc!important}
html.av-future-cards.av-premium-v9 body main#top :is(h3,h4){color:#f5f3ff!important;-webkit-text-fill-color:#f5f3ff!important}
/* hero */
html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero .av-orbit-eyebrow{color:#c4b5fd!important;-webkit-text-fill-color:#c4b5fd!important;font-family:'Space Grotesk',system-ui,sans-serif!important;letter-spacing:.14em!important;text-transform:uppercase}
html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero h2.av-orbit-timed-title{font-family:'Michroma','Space Grotesk',system-ui,sans-serif!important;font-weight:400!important;font-size:clamp(22px,6vw,46px)!important;line-height:1.28!important;letter-spacing:.01em!important;text-transform:uppercase}
html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero h2.av-orbit-timed-title>.av-chronos-heading{color:#f5f3ff!important;background:linear-gradient(180deg,#ffffff 10%,#ede9fe 55%,#c4b5fd 100%)!important;background-clip:text!important;-webkit-background-clip:text!important;-webkit-text-fill-color:transparent!important}
html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero h2.av-orbit-timed-title em{color:#e9d5ff!important;background:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;background-clip:text!important;-webkit-background-clip:text!important;-webkit-text-fill-color:transparent!important;filter:drop-shadow(0 0 12px rgba(217,70,239,.35))!important}
html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero .av-orbit-signature .av-premium-signature-text{font-family:'Michroma','Space Grotesk',system-ui,sans-serif!important;font-size:clamp(15px,4.2vw,30px)!important;letter-spacing:.04em!important;text-transform:uppercase!important;color:#e9d5ff!important;background:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;background-clip:text!important;-webkit-background-clip:text!important;-webkit-text-fill-color:transparent!important;filter:drop-shadow(0 0 10px rgba(217,70,239,.4))!important}
html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero .av-premium-signature-text::after{background:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important}
html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero .av-chronos-hourglass-shell::after{border-color:rgba(196,181,253,.65)!important}
html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero .av-orbit-motto{font-family:'Space Grotesk',system-ui,sans-serif!important;color:#e0e7ff!important;-webkit-text-fill-color:#e0e7ff!important}
html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero .av-orbit-motto strong{color:#f0abfc!important;-webkit-text-fill-color:#f0abfc!important;text-shadow:0 0 12px rgba(240,171,252,.45)!important}
html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero .av-orbit-motto::after{background:linear-gradient(90deg,transparent 0%,#8b5cf6 25%,#f0abfc 55%,#c4b5fd 80%,transparent)!important;box-shadow:0 0 9px rgba(217,70,239,.55)!important}
html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero .av-orbit-desc{font-family:'Space Grotesk',system-ui,sans-serif!important}
html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero .av-matrix-sequence span{color:#c4b5fd!important;text-shadow:0 0 3px rgba(196,181,253,.9),0 0 8px rgba(139,92,246,.5)!important}
html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero .av-matrix-sequence span:nth-child(3n+2){color:#f0abfc!important;text-shadow:0 0 3px rgba(240,171,252,.9),0 0 8px rgba(217,70,239,.5)!important}
html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero .av-matrix-sequence span:nth-child(3n){color:#ede9fe!important;text-shadow:0 0 3px rgba(237,233,254,.9),0 0 8px rgba(167,139,250,.5)!important}
html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero #av-home-hero-actions{border:1px solid rgba(196,181,253,.45)!important;background:linear-gradient(140deg,rgba(46,16,101,.55),rgba(7,7,20,.92) 48%,rgba(59,7,100,.5))!important;box-shadow:inset 0 1px 0 rgba(237,233,254,.25),0 0 16px rgba(139,92,246,.35),0 5px 14px rgba(0,0,0,.4)!important}
html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero #av-home-hero-actions .av-chronos-meta,html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero #av-home-hero-actions .av-chronos-meta *{color:#e9d5ff!important;-webkit-text-fill-color:#e9d5ff!important;background:none!important;background-image:none!important;font-family:'Space Grotesk',system-ui,sans-serif!important}
html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero #av-home-hero-actions .av-chronos-meta small{color:#c4b5fd!important;-webkit-text-fill-color:#c4b5fd!important}
html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero #av-home-hero-actions .av-chronos-price{border-color:rgba(240,171,252,.55)!important;background:linear-gradient(145deg,rgba(88,28,135,.75),rgba(30,10,60,.9))!important;color:#f5d0fe!important;-webkit-text-fill-color:#f5d0fe!important;box-shadow:0 0 10px rgba(217,70,239,.35)!important;font-family:'Space Grotesk',system-ui,sans-serif!important}
html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero #av-home-hero-actions .av-chronos-price small{color:#ddd6fe!important;-webkit-text-fill-color:#ddd6fe!important}
html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero .av-orbit-rating{color:#e9d5ff!important;-webkit-text-fill-color:#e9d5ff!important;font-family:'Space Grotesk',system-ui,sans-serif!important}
html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero #av-home-hero-actions>.av-orbit-cta,html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero #av-home-hero-actions>.av-orbit-cta *{color:#2e1065!important;-webkit-text-fill-color:#2e1065!important}
html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero #av-home-hero-actions>.av-orbit-cta{background:linear-gradient(120deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;border:1px solid rgba(245,208,254,.8)!important;box-shadow:0 8px 22px rgba(168,85,247,.45)!important;font-family:'Space Grotesk',system-ui,sans-serif!important}
html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero #av-home-hero-actions>.av-orbit-rates,html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero #av-home-hero-actions>.av-orbit-rates *{color:#ede9fe!important;-webkit-text-fill-color:#ede9fe!important}
html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero #av-home-hero-actions>.av-orbit-rates{background:linear-gradient(140deg,rgba(88,28,135,.55),rgba(30,10,60,.85))!important;border:1px solid rgba(196,181,253,.55)!important;box-shadow:0 0 12px rgba(139,92,246,.3)!important;font-family:'Space Grotesk',system-ui,sans-serif!important}
html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero #av-orbit-links>a.av-orbit-forum,html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero #av-orbit-links>a.av-orbit-forum *{color:#2e1065!important;-webkit-text-fill-color:#2e1065!important}
html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero #av-orbit-links>a.av-orbit-forum{background:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;border:1px solid rgba(245,208,254,.8)!important;box-shadow:0 8px 22px rgba(168,85,247,.4)!important;font-family:'Space Grotesk',system-ui,sans-serif!important}
html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero #av-orbit-links>a.av-orbit-explore,html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero #av-orbit-links>a.av-orbit-explore *{color:#ddd6fe!important;-webkit-text-fill-color:#ddd6fe!important}
html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero #av-orbit-links>a.av-orbit-explore{background:linear-gradient(140deg,rgba(59,7,100,.6),rgba(7,7,20,.9))!important;background-image:linear-gradient(140deg,rgba(59,7,100,.6),rgba(7,7,20,.9))!important;border:1px solid rgba(196,181,253,.5)!important;box-shadow:0 0 12px rgba(139,92,246,.3)!important;font-family:'Space Grotesk',system-ui,sans-serif!important}
html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero #av-orbit-links>a.av-orbit-explore::before,html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero #av-orbit-links>a.av-orbit-explore::after{border-color:rgba(196,181,253,.6)!important;color:#f0abfc!important;background-color:rgba(139,92,246,.25)!important}
/* planetary hour */
html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero #av-hero-secondary,html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero .av-orbit-timing{border-color:rgba(196,181,253,.5)!important;box-shadow:0 0 14px rgba(139,92,246,.35),inset 0 0 18px rgba(88,28,135,.35)!important}
html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero .av-orbit-timing :is(.av-orbit-tag,.av-orbit-countdown,time){color:#c4b5fd!important;-webkit-text-fill-color:#c4b5fd!important}
html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero .av-orbit-timing :is(strong,[data-orbit-planet]){color:#f5d0fe!important;-webkit-text-fill-color:#f5d0fe!important}
html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero .av-orbit-glyph{color:#f0abfc!important;-webkit-text-fill-color:#f0abfc!important;border-color:rgba(240,171,252,.55)!important;text-shadow:0 0 10px rgba(217,70,239,.6)!important}
/* header hamburger + booking */
html.av-future-cards.av-premium-v9 body header#av-site-header button#hamb#hamb{color:#e9d5ff!important;border-color:rgba(196,181,253,.55)!important;box-shadow:0 0 12px rgba(139,92,246,.35)!important}
html.av-future-cards.av-premium-v9 body header#av-site-header button#hamb#hamb .hamb-line{background:linear-gradient(90deg,#c4b5fd,#f0abfc)!important;background-color:#c4b5fd!important;box-shadow:0 0 6px rgba(217,70,239,.55)!important}
html.av-future-cards.av-premium-v9 body :is(.av-header-booking,.avco-book,.avf-book),html.av-future-cards.av-premium-v9 body button.cta{background:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;background-image:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;color:#2e1065!important;-webkit-text-fill-color:#2e1065!important;border:1px solid rgba(245,208,254,.8)!important;box-shadow:0 8px 22px rgba(168,85,247,.4)!important;font-family:'Space Grotesk',system-ui,sans-serif!important}
html.av-future-cards.av-premium-v9 body :is(.av-header-booking,.avco-book,.avf-book) *,html.av-future-cards.av-premium-v9 body button.cta *{color:#2e1065!important;-webkit-text-fill-color:#2e1065!important;background:none!important}
/* section titles */
html.av-future-cards.av-premium-v9 body main#top h2:not(.av-orbit-timed-title):not(.av-consent__title):not(.avm-hero-title),html.av-future-cards.av-premium-v9 body #av-contact-title,html.av-future-cards.av-premium-v9 body #avf-booking-title,html.av-future-cards.av-premium-v9 body #avf-explore-title{font-family:'Michroma','Space Grotesk',system-ui,sans-serif!important;font-weight:400!important;font-size:clamp(17px,4.6vw,30px)!important;line-height:1.35!important;letter-spacing:.01em!important;text-transform:uppercase!important;color:#f5f3ff!important;background:linear-gradient(180deg,#ffffff 10%,#ede9fe 55%,#c4b5fd 100%)!important;background-clip:text!important;-webkit-background-clip:text!important;-webkit-text-fill-color:transparent!important}
html.av-future-cards.av-premium-v9 body main#top h2:not(.av-orbit-timed-title) :is(em,span,strong),html.av-future-cards.av-premium-v9 body #av-contact-title :is(em,span,strong),html.av-future-cards.av-premium-v9 body #avf-booking-title :is(em,span,strong),html.av-future-cards.av-premium-v9 body #avf-explore-title :is(em,span,strong){color:#e9d5ff!important;background:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;background-clip:text!important;-webkit-background-clip:text!important;-webkit-text-fill-color:transparent!important}
html.av-future-cards.av-premium-v9 body main#top h2.avm-hero-title{font-family:'Michroma','Space Grotesk',system-ui,sans-serif!important;font-weight:400!important;font-size:clamp(19px,5.6vw,34px)!important;line-height:1.35!important;color:#e9d5ff!important;background:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;background-clip:text!important;-webkit-background-clip:text!important;-webkit-text-fill-color:transparent!important}
html.av-future-cards.av-premium-v9 body :is(.av-home-eyebrow,.avhp-kicker,.av-checkout-kicker,.av-contact-hub__kicker,.av-observatory-kicker,.av-expert-kicker){color:#c4b5fd!important;-webkit-text-fill-color:#c4b5fd!important;font-family:'Space Grotesk',system-ui,sans-serif!important;letter-spacing:.14em!important}
html.av-future-cards.av-premium-v9 body :is(.av-home-eyebrow,.av-checkout-kicker) :is(span,em,strong){color:#f0abfc!important;-webkit-text-fill-color:#f0abfc!important}
/* case studies */
html.av-future-cards.av-premium-v9 body #top #av-case-sequence .av-royal-matrix b{color:#ddd6fe!important;-webkit-text-fill-color:#ddd6fe!important}
html.av-future-cards.av-premium-v9 body #top #av-case-sequence #av-chrono-ticker .avtv-event-date{color:#f0abfc!important;-webkit-text-fill-color:#f0abfc!important;text-shadow:0 0 8px rgba(217,70,239,.45)!important}
html.av-future-cards.av-premium-v9 body #top #av-case-sequence #av-chrono-ticker .avtv-event-name{color:#f5f3ff!important;-webkit-text-fill-color:#f5f3ff!important}
html.av-future-cards.av-premium-v9 body #top #av-case-sequence #av-chrono-ticker .avtv-index{color:#2e1065!important;-webkit-text-fill-color:#2e1065!important;background:linear-gradient(90deg,#c4b5fd,#f0abfc)!important;border-color:rgba(245,208,254,.8)!important}
html.av-future-cards.av-premium-v9 body #top #av-case-sequence #av-chrono-ticker .avtv-footer a{color:#f0abfc!important;-webkit-text-fill-color:#f0abfc!important;border-color:rgba(240,171,252,.55)!important}
html.av-future-cards.av-premium-v9 body #top #av-case-sequence #av-chrono-ticker .avtv-nav :is(button,.avtv-progress){color:#e9d5ff!important;-webkit-text-fill-color:#e9d5ff!important;border-color:rgba(196,181,253,.55)!important}
html.av-future-cards.av-premium-v9 body #top #av-case-sequence #av-chrono-ticker .avtv-dialog{border-color:rgba(196,181,253,.6)!important;box-shadow:0 0 24px rgba(139,92,246,.45)!important}
html.av-future-cards.av-premium-v9 body #top #av-case-sequence #av-chrono-ticker .avtv-dialog-head strong{color:#f5d0fe!important;-webkit-text-fill-color:#f5d0fe!important}
html.av-future-cards.av-premium-v9 body #top #av-case-sequence #av-chrono-ticker .avtv-dialog>a{background:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;color:#2e1065!important;-webkit-text-fill-color:#2e1065!important;border-color:rgba(245,208,254,.8)!important}
html.av-future-cards.av-premium-v9 body #top #av-case-sequence #av-chrono-ticker .avtv-close{color:#e9d5ff!important;-webkit-text-fill-color:#e9d5ff!important;border-color:rgba(196,181,253,.55)!important}
/* steps + offer + payment */
html.av-future-cards.av-premium-v9 body main#top .av-trust-steps ol>li{border-color:rgba(196,181,253,.45)!important;background:linear-gradient(145deg,rgba(59,7,100,.55),rgba(10,6,28,.92))!important}
html.av-future-cards.av-premium-v9 body main#top .av-trust-steps ol>li::before{color:#2e1065!important;-webkit-text-fill-color:#2e1065!important;background:linear-gradient(135deg,#c4b5fd,#f0abfc)!important;border-color:rgba(245,208,254,.85)!important;box-shadow:0 0 10px rgba(217,70,239,.45)!important}
html.av-future-cards.av-premium-v9 body main#top #av-ultra-crystal #av-complete-offer-2300{border-color:rgba(240,171,252,.6)!important;box-shadow:0 0 22px rgba(139,92,246,.4),inset 0 0 24px rgba(88,28,135,.3)!important}
html.av-future-cards.av-premium-v9 body main#top #av-ultra-crystal .avco-label{color:#2e1065!important;-webkit-text-fill-color:#2e1065!important;background:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;background-image:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;border-color:rgba(245,208,254,.8)!important;font-family:'Space Grotesk',system-ui,sans-serif!important}
html.av-future-cards.av-premium-v9 body main#top #av-ultra-crystal :is(.avco-price,.avco-amount,.avco-currency,.av-checkout-price){color:#f0abfc!important;-webkit-text-fill-color:#f0abfc!important;font-family:'Space Grotesk',system-ui,sans-serif!important}
html.av-future-cards.av-premium-v9 body main#top #av-ultra-crystal .avco-detail{color:#ddd6fe!important;-webkit-text-fill-color:#ddd6fe!important}
html.av-future-cards.av-premium-v9 body main#top :is(.av-premium-categories a,.av-home-all-offers,.btn2){color:#ddd6fe!important;-webkit-text-fill-color:#ddd6fe!important;border-color:rgba(196,181,253,.55)!important;font-family:'Space Grotesk',system-ui,sans-serif!important}
html.av-future-cards.av-premium-v9 body main#top .av-premium-categories a :is(span,strong){color:#e9d5ff!important;-webkit-text-fill-color:#e9d5ff!important}
html.av-future-cards.av-premium-v9 body main#top #av-home-payment-panel{border-color:rgba(196,181,253,.5)!important;box-shadow:0 0 16px rgba(139,92,246,.3)!important}
html.av-future-cards.av-premium-v9 body main#top #av-home-payment-panel .avhp-copy{color:#2e1065!important;-webkit-text-fill-color:#2e1065!important;background:linear-gradient(90deg,#c4b5fd,#f0abfc)!important;border-color:rgba(245,208,254,.8)!important}
html.av-future-cards.av-premium-v9 body #av-home-payment-cta .av-home-paybar-inner{border-color:rgba(240,171,252,.55)!important;box-shadow:0 0 18px rgba(139,92,246,.35)!important}
html.av-future-cards.av-premium-v9 body #av-home-payment-cta .av-home-paybar-inner :is(span,small){color:#c4b5fd!important;-webkit-text-fill-color:#c4b5fd!important}
html.av-future-cards.av-premium-v9 body #av-home-payment-cta .av-home-paybar-inner strong{color:#f5f3ff!important;-webkit-text-fill-color:#f5f3ff!important}
html.av-future-cards.av-premium-v9 body #av-home-payment-cta .av-home-paybar-inner>a{background:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;background-image:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;color:#2e1065!important;-webkit-text-fill-color:#2e1065!important;border:1px solid rgba(245,208,254,.85)!important;box-shadow:0 8px 22px rgba(168,85,247,.45)!important;font-family:'Space Grotesk',system-ui,sans-serif!important}
html.av-future-cards.av-premium-v9 body #av-mobile-pay-direct a{background:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;color:#2e1065!important;-webkit-text-fill-color:#2e1065!important;border-color:rgba(245,208,254,.85)!important}
/* reviews / trust / faq / explore / contact */
html.av-future-cards.av-premium-v9 body main#top #av-home-reviews{border-color:rgba(196,181,253,.5)!important;box-shadow:0 0 16px rgba(139,92,246,.3)!important}
html.av-future-cards.av-premium-v9 body main#top #av-home-reviews a{color:#f0abfc!important;-webkit-text-fill-color:#f0abfc!important;border-color:rgba(240,171,252,.55)!important}
html.av-future-cards.av-premium-v9 body main#top .av-trust-next a{color:#f0abfc!important;-webkit-text-fill-color:#f0abfc!important;border-color:rgba(240,171,252,.55)!important}
html.av-future-cards.av-premium-v9 body main#top .av-trust-next span,html.av-future-cards.av-premium-v9 body :is(.av-trust-next,.av-observatory-meta) span{color:#e9d5ff!important;-webkit-text-fill-color:#e9d5ff!important}
html.av-future-cards.av-premium-v9 body main#top .av-conv-studies a{border-color:rgba(196,181,253,.45)!important}
html.av-future-cards.av-premium-v9 body main#top .av-conv-studies a small{color:#f0abfc!important;-webkit-text-fill-color:#f0abfc!important}
html.av-future-cards.av-premium-v9 body main#top .av-conv-studies a strong{color:#f5f3ff!important;-webkit-text-fill-color:#f5f3ff!important}
html.av-future-cards.av-premium-v9 body main#top #intrebari-frecvente .av-home-faq-list details{border-color:rgba(196,181,253,.45)!important}
html.av-future-cards.av-premium-v9 body main#top #intrebari-frecvente .av-home-faq-list summary{color:#f5f3ff!important;-webkit-text-fill-color:#f5f3ff!important;font-family:'Space Grotesk',system-ui,sans-serif!important}
html.av-future-cards.av-premium-v9 body main#top #intrebari-frecvente .av-home-faq-list summary::after,html.av-future-cards.av-premium-v9 body main#top #intrebari-frecvente .av-home-faq-list summary::marker{color:#f0abfc!important}
html.av-future-cards.av-premium-v9 body main#top #av-explore-home .av-explore-grid article{border-color:rgba(196,181,253,.45)!important}
html.av-future-cards.av-premium-v9 body main#top #av-explore-home .av-explore-grid article>span{color:#f0abfc!important;-webkit-text-fill-color:#f0abfc!important}
html.av-future-cards.av-premium-v9 body main#top #av-explore-home .av-explore-grid a{color:#f0abfc!important;-webkit-text-fill-color:#f0abfc!important}
html.av-future-cards.av-premium-v9 body #contact#contact .av-contact-hub__inner{border-color:rgba(196,181,253,.55)!important;box-shadow:0 0 18px rgba(139,92,246,.32)!important}
html.av-future-cards.av-premium-v9 body #contact#contact .av-contact-hub__actions a{color:#ede9fe!important;-webkit-text-fill-color:#ede9fe!important;border-color:rgba(196,181,253,.5)!important}
html.av-future-cards.av-premium-v9 body #contact#contact .av-contact-hub__actions a.av-contact-primary{background:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;background-image:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;color:#2e1065!important;-webkit-text-fill-color:#2e1065!important;border-color:rgba(245,208,254,.85)!important;box-shadow:0 8px 22px rgba(168,85,247,.4)!important}
html.av-future-cards.av-premium-v9 body main#top .av-booking-help a{color:#f0abfc!important;-webkit-text-fill-color:#f0abfc!important}
html.av-future-cards.av-premium-v9 body #av-home-translations h2{color:#e9d5ff!important;-webkit-text-fill-color:#e9d5ff!important;background:none!important}
html.av-future-cards.av-premium-v9 body #av-home-translations :is(.av-langcard,.av-langs-pause){color:#ddd6fe!important;-webkit-text-fill-color:#ddd6fe!important;border-color:rgba(196,181,253,.45)!important}
/* footer */
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer{border-top-color:rgba(196,181,253,.5)!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer .avf-note{color:#c4b5fd!important;-webkit-text-fill-color:#c4b5fd!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer .avf-free{color:#ede9fe!important;-webkit-text-fill-color:#ede9fe!important;border-color:rgba(196,181,253,.55)!important;background:linear-gradient(140deg,rgba(59,7,100,.55),rgba(7,7,20,.9))!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer .avf-links a{color:#ede9fe!important;-webkit-text-fill-color:#ede9fe!important;border-color:rgba(196,181,253,.45)!important;background:linear-gradient(140deg,rgba(59,7,100,.45),rgba(7,7,20,.88))!important;box-shadow:0 0 10px rgba(139,92,246,.22)!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer .avf-links a :is(.av-holo-name,.av-holo-arrow){color:#ede9fe!important;-webkit-text-fill-color:#ede9fe!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer .avf-links a .av-holo-orb{color:#f0abfc!important;-webkit-text-fill-color:#f0abfc!important;border-color:rgba(240,171,252,.55)!important;text-shadow:0 0 8px rgba(217,70,239,.55)!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer .avf-more summary{color:#ddd6fe!important;-webkit-text-fill-color:#ddd6fe!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer .avf-legal :is(a,button){color:#ddd6fe!important;-webkit-text-fill-color:#ddd6fe!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer .avf-legal p{color:#c4b5fd!important;-webkit-text-fill-color:#c4b5fd!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer .avf-chat{color:#ede9fe!important;-webkit-text-fill-color:#ede9fe!important;border-color:rgba(196,181,253,.55)!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer .av-canonical-nap{border-top-color:rgba(196,181,253,.5)!important;border-bottom-color:rgba(196,181,253,.5)!important;color:#e1ebff!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer .av-canonical-nap strong{color:#f5d0fe!important;-webkit-text-fill-color:#f5d0fe!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer .av-canonical-nap a{color:#ddd6fe!important;-webkit-text-fill-color:#ddd6fe!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer .avf-assurance-card{border-color:rgba(196,181,253,.6)!important;box-shadow:0 12px 18px rgba(0,0,0,.6),0 0 16px rgba(139,92,246,.4),inset 0 2px 3px rgba(255,255,255,.25)!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer .avf-assurance-desktop-label{color:#ddd6fe!important;-webkit-text-fill-color:#ddd6fe!important}
/* fixed mobile bar + menu accents */
html.av-future-cards.av-premium-v9 body .av-mobile-sticky a[href="#programari"]{background:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;background-image:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;color:#2e1065!important;-webkit-text-fill-color:#2e1065!important;border-color:rgba(245,208,254,.85)!important;box-shadow:0 0 16px rgba(168,85,247,.5)!important;font-family:'Space Grotesk',system-ui,sans-serif!important}
html.av-future-cards.av-premium-v9 body nav#menu#menu :is(a,summary){border-color:rgba(196,181,253,.4)!important}
html.av-future-cards.av-premium-v9 body :is(a,button,summary):focus-visible{outline-color:#f0abfc!important}
/* runda 3: specificitate maxima + runtime (yellow-cards/footer-orbit/local-space) */
/* runtime gold gradient var -> violet (paybar, menu plus, yellow cards) */
html.av-future-cards.av-premium-v9{--av-card-gold-blue:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;--lux-gold:#c4b5fd!important;--lux-line:rgba(196,181,253,.35)!important}
html.av-future-cards.av-premium-v9 body .av-all-yellow-card-gradient.av-all-yellow-card-gradient{background:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;background-image:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;border-color:rgba(245,208,254,.8)!important;box-shadow:0 10px 28px rgba(168,85,247,.35)!important}
/* hamburger */
html.av-future-cards.av-premium-v9 body header#av-site-header#av-site-header :is(button#hamb#hamb,button#av-intl-hamb#av-intl-hamb){color:#e9d5ff!important;-webkit-text-fill-color:#e9d5ff!important}
html.av-future-cards.av-premium-v9 body header#av-site-header#av-site-header :is(button#hamb#hamb,button#av-intl-hamb#av-intl-hamb)::before{border-color:rgba(196,181,253,.6)!important;background:linear-gradient(145deg,rgba(59,7,100,.65),rgba(7,7,20,.92))!important;box-shadow:0 0 12px rgba(139,92,246,.4)!important}
html.av-future-cards.av-premium-v9 body header#av-site-header#av-site-header :is(button#hamb#hamb,button#av-intl-hamb#av-intl-hamb) .hamb-lines .hamb-line,html.av-future-cards.av-premium-v9 body header#av-site-header#av-site-header :is(button#hamb#hamb,button#av-intl-hamb#av-intl-hamb) .hamb-line{background:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;background-color:#c4b5fd!important;background-image:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;box-shadow:0 0 7px rgba(217,70,239,.6)!important;color:#e9d5ff!important}
/* ticker planete: ribbon header + strip */
html.av-future-cards.av-premium-v9 body #av-planet-ribbon-header#av-planet-ribbon-header{border-bottom-color:rgba(196,181,253,.5)!important}
html.av-future-cards.av-premium-v9 body #av-planet-ribbon-header#av-planet-ribbon-header .av-hps-item{--planet-tint:#e9d5ff!important;border-right-color:rgba(196,181,253,.35)!important}
html.av-future-cards.av-premium-v9 body #av-planet-ribbon-header#av-planet-ribbon-header :is(.av-hps-value,.av-hps-sign){color:#f0abfc!important;-webkit-text-fill-color:#f0abfc!important}
html.av-future-cards.av-premium-v9 body #av-planet-ribbon-header#av-planet-ribbon-header .av-hps-glyph{color:#e9d5ff!important;-webkit-text-fill-color:#e9d5ff!important;text-shadow:0 0 6px rgba(217,70,239,.55)!important}
html.av-future-cards.av-premium-v9 body .av-home-planet-strip.av-home-planet-strip :is(.av-hps-glyph,.av-hps-context){color:#c4b5fd!important;-webkit-text-fill-color:#c4b5fd!important;text-shadow:0 0 10px rgba(139,92,246,.45)!important}
html.av-future-cards.av-premium-v9 body .av-home-planet-strip.av-home-planet-strip :is(.av-hps-value,.av-hps-sign-name){color:#f5d0fe!important;-webkit-text-fill-color:#f5d0fe!important}
html.av-future-cards.av-premium-v9 body .av-home-planet-strip.av-home-planet-strip .av-hps-item strong{color:#f0abfc!important;-webkit-text-fill-color:#f0abfc!important}
html.av-future-cards.av-premium-v9 body .av-home-planet-strip.av-home-planet-strip .av-hps-sign{color:#e9d5ff!important;-webkit-text-fill-color:#e9d5ff!important}
/* hero explore + pret */
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero #av-home-hero-actions#av-home-hero-actions>#av-orbit-links#av-orbit-links>a.av-orbit-explore{background:linear-gradient(140deg,rgba(59,7,100,.65),rgba(7,7,20,.92))!important;background-image:linear-gradient(140deg,rgba(59,7,100,.65),rgba(7,7,20,.92))!important;border-color:rgba(196,181,253,.55)!important;color:#ddd6fe!important;-webkit-text-fill-color:#ddd6fe!important;box-shadow:0 0 12px rgba(139,92,246,.35)!important}
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero #av-home-hero-actions#av-home-hero-actions>#av-orbit-links#av-orbit-links>a.av-orbit-explore *{color:#ddd6fe!important;-webkit-text-fill-color:#ddd6fe!important}
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero #av-home-hero-actions#av-home-hero-actions .av-chronos-price,html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero #av-home-hero-actions#av-home-hero-actions .av-chronos-price *{color:#f5d0fe!important;-webkit-text-fill-color:#f5d0fe!important}
/* studii de caz */
html.av-future-cards.av-premium-v9 body #top#top #studii-de-caz-home#studii-de-caz-home .av-case-showcase-card{border-color:rgba(196,181,253,.45)!important;box-shadow:0 0 16px rgba(139,92,246,.25)!important}
html.av-future-cards.av-premium-v9 body #top#top #studii-de-caz-home#studii-de-caz-home .av-case-showcase-eyebrow{color:#c4b5fd!important;-webkit-text-fill-color:#c4b5fd!important}
html.av-future-cards.av-premium-v9 body #top#top #studii-de-caz-home#studii-de-caz-home .av-case-showcase-card h3{color:#f5f3ff!important;-webkit-text-fill-color:#f5f3ff!important}
html.av-future-cards.av-premium-v9 body #top#top #studii-de-caz-home#studii-de-caz-home .av-case-showcase-meta{color:#ddd6fe!important;-webkit-text-fill-color:#ddd6fe!important}
html.av-future-cards.av-premium-v9 body #top#top #studii-de-caz-home#studii-de-caz-home .av-case-showcase-cta{background:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;background-image:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;color:#2e1065!important;-webkit-text-fill-color:#2e1065!important;border-color:rgba(245,208,254,.85)!important;box-shadow:0 6px 18px rgba(168,85,247,.4)!important}
html.av-future-cards.av-premium-v9 body #top#top #av-home-example#av-home-example{border-color:rgba(196,181,253,.5)!important;border-inline-start-color:#e879f9!important}
html.av-future-cards.av-premium-v9 body #top#top #av-home-example#av-home-example :is(.av-home-eyebrow,.av-case-showcase-eyebrow){color:#c4b5fd!important;-webkit-text-fill-color:#c4b5fd!important}
html.av-future-cards.av-premium-v9 body #top#top #av-home-example#av-home-example :is(h3,h3 a){color:#f5f3ff!important;-webkit-text-fill-color:#f5f3ff!important}
html.av-future-cards.av-premium-v9 body #top#top #av-home-example#av-home-example a.av-case-showcase-cta,html.av-future-cards.av-premium-v9 body #top#top #av-home-example#av-home-example .av-home-study-cta{background:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;background-image:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;color:#2e1065!important;-webkit-text-fill-color:#2e1065!important;border-color:rgba(245,208,254,.85)!important}
/* linii intre sectiuni */
html.av-future-cards.av-premium-v9 body main#top#top hr{background:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;background-image:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;border-color:rgba(196,181,253,.5)!important;color:#c4b5fd!important}
html.av-future-cards.av-premium-v9 body main#top#top>section,html.av-future-cards.av-premium-v9 body main#top#top section{border-top-color:rgba(196,181,253,.28)!important;border-bottom-color:rgba(196,181,253,.28)!important}
/* oferta: badge coroana, CTA, chenar */
html.av-future-cards.av-premium-v9 body #top#top #av-ultra-crystal#av-ultra-crystal #av-complete-offer-2300#av-complete-offer-2300{border:1px solid rgba(240,171,252,.65)!important;border-color:rgba(240,171,252,.65)!important;box-shadow:0 0 24px rgba(139,92,246,.45),inset 0 0 24px rgba(88,28,135,.3)!important}
html.av-future-cards.av-premium-v9 body #top#top #av-ultra-crystal#av-ultra-crystal #av-complete-offer-2300#av-complete-offer-2300 .avco-label{background:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;background-image:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;color:#2e1065!important;-webkit-text-fill-color:#2e1065!important;border-color:rgba(245,208,254,.85)!important}
html.av-future-cards.av-premium-v9 body #top#top #av-ultra-crystal#av-ultra-crystal #av-complete-offer-2300#av-complete-offer-2300 .avco-label::before{color:#2e1065!important;-webkit-text-fill-color:#2e1065!important;background:none!important;background-color:transparent!important;box-shadow:none!important}
html.av-future-cards.av-premium-v9 body #top#top #av-ultra-crystal#av-ultra-crystal #av-complete-offer-2300#av-complete-offer-2300 .avco-book{background:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;background-image:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;color:#2e1065!important;-webkit-text-fill-color:#2e1065!important;border:1px solid rgba(245,208,254,.85)!important;border-color:rgba(245,208,254,.85)!important;box-shadow:0 8px 22px rgba(168,85,247,.45)!important}
html.av-future-cards.av-premium-v9 body #top#top #av-ultra-crystal#av-ultra-crystal #av-complete-offer-2300#av-complete-offer-2300 .avco-book *{color:#2e1065!important;-webkit-text-fill-color:#2e1065!important}
html.av-future-cards.av-premium-v9 body #top#top #av-ultra-crystal#av-ultra-crystal #av-complete-offer-2300#av-complete-offer-2300 .avco-book::before{background:linear-gradient(105deg,transparent 20%,rgba(245,208,254,.55) 50%,transparent 80%)!important}
/* date furnizor IBAN */
html.av-future-cards.av-premium-v9 body #top#top #av-home-payment-panel#av-home-payment-panel .avhp-iban{color:#f0abfc!important;-webkit-text-fill-color:#f0abfc!important}
html.av-future-cards.av-premium-v9 body #top#top #av-home-payment-panel#av-home-payment-panel :is(.avhp-name,.avhp-kicker){color:#e9d5ff!important;-webkit-text-fill-color:#e9d5ff!important}
/* footer CTA, romb, social, linii */
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer .avf-main .avf-book{background:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;background-image:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;color:#2e1065!important;-webkit-text-fill-color:#2e1065!important;border:1px solid rgba(245,208,254,.85)!important;border-color:rgba(245,208,254,.85)!important;box-shadow:0 8px 22px rgba(168,85,247,.45)!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer .avf-main .avf-book *{color:#2e1065!important;-webkit-text-fill-color:#2e1065!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer #avf-booking-title#avf-booking-title span{color:#f0abfc!important;-webkit-text-fill-color:#f0abfc!important;text-shadow:0 0 10px rgba(217,70,239,.6)!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer .avf-social-links .avf-social-run>a span{color:#ddd6fe!important;-webkit-text-fill-color:#ddd6fe!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer .avf-social-links .avf-social-run>a{border-color:rgba(196,181,253,.45)!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer .avf-social-pause{color:#e9d5ff!important;-webkit-text-fill-color:#e9d5ff!important;border-color:rgba(196,181,253,.55)!important;background:linear-gradient(145deg,rgba(59,7,100,.6),rgba(7,7,20,.92))!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer :is(.avf-column,section,hr){border-color:rgba(196,181,253,.35)!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer hr{background:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;background-image:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important}
/* widget Roma (runtime footer-orbit) */
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer #av-rome-axes#av-rome-axes .avra-label{color:#e9d5ff!important;-webkit-text-fill-color:#e9d5ff!important;border-color:rgba(196,181,253,.55)!important;background:linear-gradient(110deg,rgba(59,7,100,.65),rgba(7,7,20,.92))!important;box-shadow:inset 0 1px 0 rgba(237,233,254,.25)!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer #av-rome-axes#av-rome-axes :is(.avra-city,.avra-city small,.avra-clock,.avra-clock b,.avra-state){color:#e9d5ff!important;-webkit-text-fill-color:#e9d5ff!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer #av-rome-axes#av-rome-axes .avra-pair{border-right-color:rgba(196,181,253,.4)!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer #av-rome-axes#av-rome-axes .avra-pair b{color:#f0abfc!important;-webkit-text-fill-color:#f0abfc!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer #av-rome-axes#av-rome-axes .avra-pos{color:#ede9fe!important;-webkit-text-fill-color:#ede9fe!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer #av-rome-axes#av-rome-axes .avra-sep{color:#c4b5fd!important;-webkit-text-fill-color:#c4b5fd!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer #av-rome-axes#av-rome-axes .avra-pause{color:#f0abfc!important;-webkit-text-fill-color:#f0abfc!important;border-color:rgba(196,181,253,.55)!important;background:linear-gradient(145deg,rgba(59,7,100,.65),rgba(7,7,20,.92))!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer #av-rome-axes#av-rome-axes .avra-window{border-color:rgba(196,181,253,.45)!important}
/* plata: text inchis pe gradient */
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer #av-home-payment-cta#av-home-payment-cta .av-home-paybar-inner>a{background:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;background-image:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;color:#2e1065!important;-webkit-text-fill-color:#2e1065!important;border-color:rgba(245,208,254,.85)!important;box-shadow:0 8px 22px rgba(168,85,247,.45)!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer #av-home-payment-cta#av-home-payment-cta .av-home-paybar-inner>a *{color:#2e1065!important;-webkit-text-fill-color:#2e1065!important;background:none!important}
html.av-future-cards.av-premium-v9 body #av-mobile-pay-direct#av-mobile-pay-direct a,html.av-future-cards.av-premium-v9 body #av-mobile-pay-direct#av-mobile-pay-direct a *{color:#2e1065!important;-webkit-text-fill-color:#2e1065!important}
/* contact hub runtime + menu plus */
html.av-future-cards.av-premium-v9 body .av-contact-hub.av-contact-hub{border-top-color:rgba(196,181,253,.35)!important;border-bottom-color:rgba(196,181,253,.35)!important}
html.av-future-cards.av-premium-v9 body .av-contact-hub.av-contact-hub .av-contact-hub__kicker{color:#c4b5fd!important;-webkit-text-fill-color:#c4b5fd!important}
html.av-future-cards.av-premium-v9 body .av-contact-hub.av-contact-hub h2{color:#f5f3ff!important;-webkit-text-fill-color:#f5f3ff!important}
html.av-future-cards.av-premium-v9 body .av-contact-hub.av-contact-hub .av-contact-hub__actions a.av-contact-primary{background:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;background-image:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;color:#2e1065!important;-webkit-text-fill-color:#2e1065!important;border-color:rgba(245,208,254,.85)!important}
html.av-future-cards.av-premium-v9 body header#av-site-header#av-site-header #menu#menu :is(.av-menu-group,.av-astro-section,.av-menu-more)>:is(summary,.av-menu-trigger)::after{background:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:0 0 8px rgba(217,70,239,.35)!important}
html.av-future-cards.av-premium-v9 body #top#top #av-home-example#av-home-example .av-business-cinema-link{border:1px solid rgba(240,171,252,.6)!important;box-shadow:0 0 22px rgba(139,92,246,.4)!important}
html.av-future-cards.av-premium-v9 body #top#top #av-home-example#av-home-example .av-business-cinema-image{border-color:rgba(196,181,253,.55)!important}
@media(forced-colors:active){html.av-future-cards.av-premium-v9 body main#top h2,html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero h2.av-orbit-timed-title :is(.av-chronos-heading,em),html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero .av-premium-signature-text{background:none!important;-webkit-text-fill-color:CanvasText!important;color:CanvasText!important;filter:none!important}}
/* runda 4: contrast carduri + responsive + cyan rar */
/* suprafete marcate runtime "yellow-cards": fundal inchis solid, nu gradient deschis sub text */
html.av-future-cards.av-premium-v9 body .av-all-yellow-card-gradient.av-all-yellow-card-gradient{background:#0b0b1e!important;background-image:none!important;border-color:rgba(196,181,253,.45)!important;box-shadow:none!important;color:#e9d5ff!important}
html.av-future-cards.av-premium-v9 body .av-all-yellow-card-gradient.av-all-yellow-card-gradient :is(p,li,small,span,div){color:#e9d5ff!important;-webkit-text-fill-color:#e9d5ff!important;text-shadow:none!important}
html.av-future-cards.av-premium-v9 body .av-all-yellow-card-gradient.av-all-yellow-card-gradient :is(h3,h4,strong,b){color:#ffffff!important;-webkit-text-fill-color:#ffffff!important;text-shadow:none!important}
/* carduri homepage: fundal solid foarte inchis, bordura violet discreta */
html.av-future-cards.av-premium-v9 body main#top#top :is(.av-explore-grid article,.av-home-faq-list details,.av-trust-path,.av-trust-steps ol>li,#av-home-reviews,#av-home-example,.av-conv-studies a,.av-conv-ladder a,.av-premium-categories a,.av-checkout-shell,.av-checkout-card,.av-checkout-service,.av-checkout-summary,.av-case-showcase-card,.avtv-card,.avtv-event-card,#av-ultra-crystal #av-complete-offer-2300,#av-home-payment-panel,.av-langcard,.av-expert-shell),html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer :is(.avf-links a,.avf-assurance-card,.avf-free),html.av-future-cards.av-premium-v9 body #contact#contact .av-contact-hub__inner{background:#0b0b1e!important;background-image:none!important;border:1px solid rgba(196,181,253,.38)!important;box-shadow:none!important;color:#e9d5ff!important}
html.av-future-cards.av-premium-v9 body main#top#top :is(.av-explore-grid article,.av-home-faq-list details,.av-trust-path,#av-home-reviews,#av-home-example,.av-checkout-shell,.av-checkout-card,.av-case-showcase-card,.avtv-card,#av-home-payment-panel) :is(p,li,dd,dt,td,label){color:#e9d5ff!important;-webkit-text-fill-color:#e9d5ff!important;text-shadow:none!important}
html.av-future-cards.av-premium-v9 body main#top#top :is(.av-explore-grid article,.av-home-faq-list details,.av-trust-path,#av-home-reviews,#av-home-example,.av-checkout-shell,.av-checkout-card,.av-case-showcase-card,.avtv-card,#av-home-payment-panel) :is(small,time,.av-case-showcase-meta,.av-checkout-secure,.av-checkout-preview-note){color:#c4b5fd!important;-webkit-text-fill-color:#c4b5fd!important;text-shadow:none!important}
html.av-future-cards.av-premium-v9 body main#top#top :is(.av-explore-grid article,.av-home-faq-list details,.av-trust-path,#av-home-reviews,#av-home-example,.av-checkout-shell,.av-checkout-card,.av-case-showcase-card,.avtv-card) :is(h3,h4,strong,b,summary){color:#ffffff!important;-webkit-text-fill-color:#ffffff!important;text-shadow:none!important}
html.av-future-cards.av-premium-v9 body main#top#top :is(.av-explore-grid article,.av-home-faq-list details,#av-home-reviews) a{color:#5eead4!important;-webkit-text-fill-color:#5eead4!important;text-shadow:none!important}
/* butoane gradient: text inchis peste tot, inclusiv plata (specificitate maxima, copii inclusi) */
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer#astrovip-footer #av-home-payment-cta#av-home-payment-cta#av-home-payment-cta .av-home-paybar-inner>a,html.av-future-cards.av-premium-v9 body #av-mobile-pay-direct#av-mobile-pay-direct#av-mobile-pay-direct a{background:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;background-image:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;color:#2e1065!important;-webkit-text-fill-color:#2e1065!important;text-shadow:none!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer#astrovip-footer #av-home-payment-cta#av-home-payment-cta#av-home-payment-cta .av-home-paybar-inner>a *,html.av-future-cards.av-premium-v9 body #av-mobile-pay-direct#av-mobile-pay-direct#av-mobile-pay-direct a *{color:#2e1065!important;-webkit-text-fill-color:#2e1065!important;background:none!important;text-shadow:none!important}
html.av-future-cards.av-premium-v9 body :is(.av-orbit-cta,.av-orbit-forum,.avco-book,.avf-book,.av-header-booking,.av-case-showcase-cta,.av-contact-primary,.avhp-copy,button.cta),html.av-future-cards.av-premium-v9 body :is(.av-orbit-cta,.av-orbit-forum,.avco-book,.avf-book,.av-header-booking,.av-case-showcase-cta,.av-contact-primary,.avhp-copy,button.cta) *{color:#2e1065!important;-webkit-text-fill-color:#2e1065!important;text-shadow:none!important}
/* cyan rar: eyebrow, date live, linkuri secundare */
html.av-future-cards.av-premium-v9 body :is(.av-home-eyebrow,.avhp-kicker,.av-checkout-kicker,.av-contact-hub__kicker,.av-observatory-kicker,.av-expert-kicker,.av-case-showcase-eyebrow){color:#5eead4!important;-webkit-text-fill-color:#5eead4!important;text-shadow:none!important}
html.av-future-cards.av-premium-v9 body #av-planet-ribbon-header#av-planet-ribbon-header :is(.av-hps-value,.av-hps-sign),html.av-future-cards.av-premium-v9 body .av-home-planet-strip.av-home-planet-strip :is(.av-hps-value,.av-hps-sign-name){color:#5eead4!important;-webkit-text-fill-color:#5eead4!important;text-shadow:none!important}
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero .av-orbit-timing :is(.av-orbit-countdown,time){color:#5eead4!important;-webkit-text-fill-color:#5eead4!important;text-shadow:none!important}
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero #av-home-hero-actions#av-home-hero-actions>#av-orbit-links#av-orbit-links>a.av-orbit-explore{background:#0b0b1e!important;background-image:none!important;border:1px solid #5eead4!important;color:#5eead4!important;-webkit-text-fill-color:#5eead4!important;text-shadow:none!important}
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero #av-home-hero-actions#av-home-hero-actions>#av-orbit-links#av-orbit-links>a.av-orbit-explore *{color:#5eead4!important;-webkit-text-fill-color:#5eead4!important;text-shadow:none!important}
/* finisaje: exemplu firma, linii, progres ora planetara, reflexii placi, linie header */
html.av-future-cards.av-premium-v9 body #top#top #av-home-example#av-home-example :is(.av-home-eyebrow,time){color:#5eead4!important;-webkit-text-fill-color:#5eead4!important;text-shadow:none!important}
html.av-future-cards.av-premium-v9 body #top#top #av-home-example#av-home-example :is(h2,h3,h3 a){color:#ffffff!important;-webkit-text-fill-color:#ffffff!important;text-shadow:none!important}
html.av-future-cards.av-premium-v9 body #top#top #av-home-example#av-home-example p{color:#e9d5ff!important;-webkit-text-fill-color:#e9d5ff!important;text-shadow:none!important}
html.av-future-cards.av-premium-v9 body #top#top #av-home-example#av-home-example a:not(.av-business-cinema-link){background:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;border-color:rgba(240,171,252,.6)!important;color:#2e1065!important;-webkit-text-fill-color:#2e1065!important;text-shadow:none!important}
html.av-future-cards.av-premium-v9 body main#top#top :is(hr,.av-section-divider),html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer hr{background:linear-gradient(90deg,transparent,rgba(196,181,253,.55),transparent)!important;background-image:linear-gradient(90deg,transparent,rgba(196,181,253,.55),transparent)!important;border:0!important;height:1px!important;box-shadow:none!important}
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero .av-orbit-countdown-track{background:#101024!important}
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero .av-orbit-countdown-track::before{background:linear-gradient(90deg,#5eead4,#c4b5fd)!important;box-shadow:none!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer .avf-links a::before,html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer .avf-links a::after{color:rgba(196,181,253,.5)!important;text-shadow:none!important;box-shadow:none!important}
html.av-future-cards.av-premium-v9 body header#av-site-header#av-site-header{border-bottom:1px solid rgba(196,181,253,.45)!important;box-shadow:none!important}
html.av-future-cards.av-premium-v9 body header#av-site-header#av-site-header::after{background:linear-gradient(90deg,transparent,rgba(94,234,212,.6),rgba(240,171,252,.6),transparent)!important;box-shadow:none!important}
/* responsive: fara overflow orizontal, touch targets, text lizibil */
html.av-future-cards.av-premium-v9 body{overflow-x:clip!important}
html.av-future-cards.av-premium-v9 body :is(video,table,iframe){max-width:100%!important}
html.av-future-cards.av-premium-v9 body main#top#top section:not(#astrovip-hero) img:not(.avobs-portrait img):not(.av-observatory-portrait img):not(.split>img):not(.av-occupation-figure img){max-width:100%!important}
html.av-future-cards.av-premium-v9 body main#top#top :is(.av-explore-grid,.av-premium-categories){grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr))!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer .avf-links{grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr))!important}
html.av-future-cards.av-premium-v9 body :is(.av-orbit-cta,.av-orbit-forum,.av-orbit-explore,.av-orbit-rates,.avco-book,.avf-book,.av-header-booking,.av-case-showcase-cta,.av-contact-primary,button.cta,.av-home-paybar-inner>a,#av-mobile-pay-direct a){min-height:44px!important;white-space:normal!important;text-align:center!important;overflow-wrap:break-word!important}
html.av-future-cards.av-premium-v9 body main#top#top :is(.av-explore-grid article,.av-home-faq-list details,.av-trust-path,#av-home-example) a{min-height:44px!important}
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero .av-premium-signature-text{font-size:clamp(13px,4.2vw,30px)!important;max-width:100%!important}
html.av-future-cards.av-premium-v9 body #av-planet-ribbon-header#av-planet-ribbon-header,html.av-future-cards.av-premium-v9 body .av-home-planet-strip.av-home-planet-strip{max-width:100vw!important;overflow:hidden!important}
@media(max-width:820px){
html.av-future-cards.av-premium-v9 body main#top#top :is(.av-explore-grid article,.av-home-faq-list details,.av-trust-path,#av-home-reviews,#av-home-example,.av-checkout-shell,.av-case-showcase-card) :is(p,li){font-size:16px!important;line-height:1.6!important}
html.av-future-cards.av-premium-v9 body main#top#top .av-trust-path{grid-template-columns:minmax(0,1fr)!important}
html.av-future-cards.av-premium-v9 body main#top#top .av-checkout-service{grid-template-columns:minmax(0,1fr)!important}
html.av-future-cards.av-premium-v9 body main#top#top .av-checkout-price{text-align:left!important;white-space:normal!important}
}
@media(prefers-reduced-motion:reduce){
html.av-future-cards.av-premium-v9 body #top #astrovip-hero #av-orbit-hero#av-orbit-hero :is(h2.av-orbit-timed-title em,.av-premium-signature-text){filter:none!important}
html.av-future-cards.av-premium-v9 body :is(.av-orbit-cta,.avco-book,.avf-book,.av-case-showcase-cta,button.cta){transition:none!important;animation:none!important}
}

/* runda 4b: finisaj estetic — ierarhie, consistenta, fara salturi vizuale */
/* hero: ierarhie si spatiere aerisita, glow discret */
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero .av-orbit-signature{margin-bottom:clamp(10px,2.5vw,18px)!important}
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero h2.av-orbit-timed-title{margin-block:0 clamp(10px,2.5vw,16px)!important;text-wrap:balance!important}
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero .av-orbit-motto{margin-block:0 clamp(12px,3vw,20px)!important;line-height:1.5!important;text-wrap:balance!important}
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero .av-orbit-desc{line-height:1.65!important;max-width:62ch!important}
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero #av-home-hero-actions{border-radius:16px!important;padding:clamp(14px,3.5vw,22px)!important}
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero :is(h2.av-orbit-timed-title em,.av-premium-signature-text){filter:drop-shadow(0 0 6px rgba(217,70,239,.22))!important}
/* consistenta: raze, borduri, umbre, eyebrow uniforme pe carduri */
html.av-future-cards.av-premium-v9 body main#top#top :is(.av-explore-grid article,.av-home-faq-list details,.av-trust-path,#av-home-reviews,#av-home-example,.av-checkout-card,.av-checkout-service,.av-case-showcase-card,.avtv-card,#av-home-payment-panel,.av-langcard),html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer :is(.avf-links a,.avf-assurance-card,.avf-free){border-radius:16px!important}
html.av-future-cards.av-premium-v9 body main#top#top :is(.av-conv-studies a,.av-conv-ladder a,.av-premium-categories a,.av-trust-steps ol>li){border-radius:12px!important}
html.av-future-cards.av-premium-v9 body :is(.av-home-eyebrow,.avhp-kicker,.av-checkout-kicker,.av-contact-hub__kicker,.av-observatory-kicker,.av-expert-kicker,.av-case-showcase-eyebrow){font-family:'Space Grotesk',system-ui,sans-serif!important;font-size:12px!important;font-weight:700!important;letter-spacing:.18em!important;text-transform:uppercase!important}
html.av-future-cards.av-premium-v9 body main#top#top h2:not(.av-orbit-timed-title){text-wrap:balance!important;line-height:1.3!important;margin-block:0 clamp(14px,3.5vw,24px)!important}
html.av-future-cards.av-premium-v9 body main#top#top>section{padding-block:clamp(28px,6vw,56px)!important}
/* fara salturi: fallback apropiat ca marime pentru Michroma/Space Grotesk */
@font-face{font-family:'Michroma Fallback';src:local('Arial');size-adjust:112%;ascent-override:92%;descent-override:24%}
html.av-future-cards.av-premium-v9 body :is(h2.av-orbit-timed-title,.av-premium-signature-text,main#top h2:not(.av-orbit-timed-title)){font-family:'Michroma','Michroma Fallback','Space Grotesk',system-ui,sans-serif!important}
@media(prefers-reduced-motion:reduce){
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero :is(h2.av-orbit-timed-title em,.av-premium-signature-text){filter:none!important}
}

/* runda 5: reparare regresii runda 4 */
/* 1. fotografia orbita: portretul e width:203%/left:-99.5%/max-width:none prin design */
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero .avobs-portrait img{max-width:none!important;width:203%!important;left:-99.5%!important;height:auto!important}
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero .av-planet-node>span>img{max-width:none!important}
/* 2. semnatura: gradient violet-magenta, fara subliniere roz solid */
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero .av-orbit-signature .av-premium-signature-text.av-premium-signature-text{background:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;background-image:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;background-clip:text!important;-webkit-background-clip:text!important;color:transparent!important;-webkit-text-fill-color:transparent!important;text-decoration:none!important;border-bottom:0!important;box-shadow:none!important}
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero .av-premium-signature-text::after{background:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important}
/* 3. textele verticale laterale: inauntrul hero-ului, netaiate */
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero .av-hero-matrix{inset:2% 0!important}
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero .av-matrix-left{left:2px!important}
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero .av-matrix-right{right:2px!important}
/* 4. titlu studii de caz Michroma lavanda/alb + nav/play violet */
html.av-future-cards.av-premium-v9 body #top#top #av-case-sequence#av-case-sequence #av-chrono-ticker#av-chrono-ticker .avtv-title h2{font-family:'Michroma','Space Grotesk',system-ui,sans-serif!important;font-weight:400!important;font-size:clamp(17px,4.6vw,30px)!important;line-height:1.35!important;letter-spacing:.01em!important;text-transform:uppercase!important;color:#f5f3ff!important;background:linear-gradient(180deg,#ffffff 10%,#ede9fe 55%,#c4b5fd 100%)!important;background-image:linear-gradient(180deg,#ffffff 10%,#ede9fe 55%,#c4b5fd 100%)!important;background-clip:text!important;-webkit-background-clip:text!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;filter:none!important}
html.av-future-cards.av-premium-v9 body #top#top #av-case-sequence#av-case-sequence #av-chrono-ticker#av-chrono-ticker .avtv-nav :is(button,.avtv-pause,.avtv-prev,.avtv-next){background:#1b1035!important;background-image:none!important;color:#e9d5ff!important;-webkit-text-fill-color:#e9d5ff!important;border:1px solid rgba(196,181,253,.6)!important;box-shadow:none!important;text-shadow:none!important}
/* 5. plata: text inchis definitiv (paybar + checkout), specificitate maxima */
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer#astrovip-footer #av-home-payment-cta#av-home-payment-cta#av-home-payment-cta .av-home-paybar-inner>a.av-home-paybar-inner,html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer#astrovip-footer #av-home-payment-cta#av-home-payment-cta#av-home-payment-cta .av-home-paybar-inner>a,html.av-future-cards.av-premium-v9 body #top#top #bookingSubmit#bookingSubmit#bookingSubmit,html.av-future-cards.av-premium-v9 body #av-mobile-pay-direct#av-mobile-pay-direct#av-mobile-pay-direct a{background:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;background-image:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;color:#2e1065!important;-webkit-text-fill-color:#2e1065!important;text-shadow:none!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer#astrovip-footer #av-home-payment-cta#av-home-payment-cta#av-home-payment-cta .av-home-paybar-inner>a *,html.av-future-cards.av-premium-v9 body #top#top #bookingSubmit#bookingSubmit#bookingSubmit *,html.av-future-cards.av-premium-v9 body #av-mobile-pay-direct#av-mobile-pay-direct#av-mobile-pay-direct a *{color:#2e1065!important;-webkit-text-fill-color:#2e1065!important;background:none!important;text-shadow:none!important}
/* 6. astrologie medicala violet */
html.av-future-cards.av-premium-v9 body main#top#top .av-medical-home{border-color:rgba(196,181,253,.5)!important;background:#0b0b1e!important;background-image:none!important}
html.av-future-cards.av-premium-v9 body main#top#top .av-medical-home h3{color:#ffffff!important;-webkit-text-fill-color:#ffffff!important}
html.av-future-cards.av-premium-v9 body main#top#top .av-medical-home p{color:#e9d5ff!important;-webkit-text-fill-color:#e9d5ff!important}
html.av-future-cards.av-premium-v9 body main#top#top .av-medical-home a{background:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;background-image:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;color:#2e1065!important;-webkit-text-fill-color:#2e1065!important;border-color:rgba(245,208,254,.8)!important;text-shadow:none!important}
/* 7. card footer premium: fundal solid inchis, fara linii peste text */
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer#astrovip-footer #av-home-payment-cta#av-home-payment-cta .av-home-paybar-inner,html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer .avf-free,html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer .avf-assurance-card{background:#0b0b1e!important;background-image:none!important;border-color:rgba(196,181,253,.5)!important;box-shadow:none!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer#astrovip-footer #av-home-payment-cta#av-home-payment-cta .av-home-paybar-inner::before,html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer#astrovip-footer #av-home-payment-cta#av-home-payment-cta .av-home-paybar-inner::after,html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer .avf-free::before,html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer .avf-free::after{content:none!important;display:none!important;background:none!important}
/* 8. marunte: contur placi, sublinieri footer, bara ora planetara, eyebrow explore */
html.av-future-cards.av-premium-v9 body main#top#top :is(.av-explore-grid article,.av-premium-categories a,.av-conv-studies a,.av-conv-ladder a),html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer .avf-links a{border-color:rgba(196,181,253,.5)!important;box-shadow:none!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer a{text-decoration-color:rgba(196,181,253,.6)!important}
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero .av-orbit-countdown-track.av-orbit-countdown-track{background:#101024!important;background-image:none!important}
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero .av-orbit-countdown-track.av-orbit-countdown-track::before{background:linear-gradient(90deg,#5eead4,#c4b5fd)!important;background-image:linear-gradient(90deg,#5eead4,#c4b5fd)!important;box-shadow:none!important}
html.av-future-cards.av-premium-v9 body main#top#top #av-explore-home .av-explore-inner{padding-inline:clamp(16px,4vw,32px)!important;box-sizing:border-box!important}

/* runda 5b: fundal hero ca antetul, mai intens, fara cusatura */
html.av-future-cards.av-premium-v9 body main#top#top #astrovip-hero#astrovip-hero,html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero{background:radial-gradient(ellipse at 50% 0%,#0a6ac4 0%,rgba(7,83,163,.55) 34%,transparent 62%),radial-gradient(ellipse at 82% 88%,rgba(124,58,237,.28) 0%,transparent 55%),linear-gradient(90deg,#051530 0%,#07356e 50%,#04142e 100%)!important;background-color:#05234b!important}

/* runda 7: reparatii finale + aranjare estetica */
/* 1. Buton plata: paybar-ul e mutat runtime din footer in main (script av-payment-before-expert),
   deci selectorii cu stramos footer nu mai potrivesc; regula alba din stilul inline in body castiga la egalitate.
   Specificitate maxima, fara stramos footer, acopera toate butoanele Stripe + checkout. */
html.av-future-cards.av-premium-v9 body #av-home-payment-cta#av-home-payment-cta#av-home-payment-cta#av-home-payment-cta .av-home-paybar-inner>a[href*="stripe.com"],
html.av-future-cards.av-premium-v9 body #av-mobile-pay-direct#av-mobile-pay-direct#av-mobile-pay-direct#av-mobile-pay-direct a,
html.av-future-cards.av-premium-v9 body #bookingSubmit#bookingSubmit#bookingSubmit#bookingSubmit,
html.av-future-cards.av-premium-v9 body main#top#top a[href*="buy.stripe.com"],
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer a[href*="buy.stripe.com"]{background:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;background-image:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;color:#2e1065!important;-webkit-text-fill-color:#2e1065!important;border:1px solid rgba(245,208,254,.85)!important;border-radius:14px!important;box-shadow:0 8px 22px rgba(168,85,247,.45)!important;text-shadow:none!important;font-family:'Space Grotesk',system-ui,sans-serif!important;font-weight:700!important;letter-spacing:.02em!important;min-height:52px!important}
html.av-future-cards.av-premium-v9 body #av-home-payment-cta#av-home-payment-cta#av-home-payment-cta#av-home-payment-cta .av-home-paybar-inner>a[href*="stripe.com"] *,
html.av-future-cards.av-premium-v9 body #bookingSubmit#bookingSubmit#bookingSubmit#bookingSubmit *,
html.av-future-cards.av-premium-v9 body a[href*="buy.stripe.com"] *{color:#2e1065!important;-webkit-text-fill-color:#2e1065!important;background:none!important;background-image:none!important;text-shadow:none!important}
/* paybar mutat in main: card coerent cu restul, margini laterale pe mobil */
html.av-future-cards.av-premium-v9 body #av-home-payment-cta#av-home-payment-cta#av-home-payment-cta{box-sizing:border-box!important;width:min(1120px,calc(100% - 28px))!important;margin:22px auto!important;padding:0!important;background:#0b0b1e!important;background-image:none!important;border:1px solid rgba(196,181,253,.5)!important;border-radius:20px!important;box-shadow:0 14px 34px rgba(0,0,0,.45)!important;color:#ede9fe!important}
html.av-future-cards.av-premium-v9 body #av-home-payment-cta#av-home-payment-cta#av-home-payment-cta .av-home-paybar-inner{background:transparent!important;background-image:none!important;border:0!important;border-radius:20px!important;color:#ede9fe!important}
html.av-future-cards.av-premium-v9 body #av-home-payment-cta#av-home-payment-cta#av-home-payment-cta .av-home-paybar-inner :is(span,small){color:#c4b5fd!important;-webkit-text-fill-color:#c4b5fd!important}
html.av-future-cards.av-premium-v9 body #av-home-payment-cta#av-home-payment-cta#av-home-payment-cta .av-home-paybar-inner strong{color:#f5f3ff!important;-webkit-text-fill-color:#f5f3ff!important}
/* 2. Texte verticale laterale: complet in interior; pe ecrane foarte inguste dispar elegant */
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero .av-hero-matrix{inset:2% 0!important;overflow:hidden!important}
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero .av-matrix-rail{width:22px!important;overflow:hidden!important}
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero .av-matrix-left{left:6px!important}
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero .av-matrix-right{right:6px!important}
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero .av-matrix-sequence span{font-size:10.5px!important;letter-spacing:.02em!important;opacity:.88!important}
@media(max-width:380px){html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero .av-hero-matrix{display:none!important}}
html.av-future-cards.av-premium-v9 body main#top#top #astrovip-hero#astrovip-hero{max-width:100vw!important;overflow-x:clip!important}
/* 3. Bara orei planetare: segment cyan->lavanda, inclusiv varianta mobila avm-planetary */
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero .av-orbit-countdown-track.av-orbit-countdown-track{background:#101024!important;background-image:none!important;border-radius:999px!important}
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero .av-orbit-countdown-track.av-orbit-countdown-track::before{background:linear-gradient(90deg,#5eead4,#c4b5fd)!important;background-image:linear-gradient(90deg,#5eead4,#c4b5fd)!important;box-shadow:0 0 8px rgba(94,234,212,.55)!important;border-radius:999px!important}
html.av-future-cards.av-premium-v9 body #av-mobile-approved-home#av-mobile-approved-home .avm-planetary{--ph:#5eead4!important;--phGlow:rgba(94,234,212,.22)!important;border-color:rgba(94,234,212,.45)!important;background:linear-gradient(145deg,#0b0b1e,#120a2e 62%,#0a1428)!important}
html.av-future-cards.av-premium-v9 body #av-mobile-approved-home#av-mobile-approved-home .avm-planetary :is(h2,.avm-ph-main>strong){color:#f5f3ff!important;-webkit-text-fill-color:#f5f3ff!important;background:none!important}
html.av-future-cards.av-premium-v9 body #av-mobile-approved-home#av-mobile-approved-home .avm-ph-kicker{color:#5eead4!important;-webkit-text-fill-color:#5eead4!important}
html.av-future-cards.av-premium-v9 body #av-mobile-approved-home#av-mobile-approved-home .avm-planetary>a{background:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;background-image:linear-gradient(90deg,#c4b5fd 0%,#e879f9 55%,#f0abfc 100%)!important;color:#2e1065!important;-webkit-text-fill-color:#2e1065!important;border-color:rgba(245,208,254,.85)!important;border-radius:14px!important}
/* 4. Footer: linii subtiri aurii -> violet (inclusiv pseudo-elemente si hr) */
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer#astrovip-footer{border-top:1px solid rgba(196,181,253,.5)!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer#astrovip-footer :is(.avf-shell,.avf-main,.avf-columns,.avf-column,.avf-legal,.avf-links,.avf-more,.avf-social-links,.av-canonical-nap,section,nav,ul,li,hr){border-color:rgba(196,181,253,.35)!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer#astrovip-footer hr{background:linear-gradient(90deg,transparent,rgba(196,181,253,.55),transparent)!important;border:0!important;height:1px!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer#astrovip-footer :is(.avf-shell,.avf-main,.avf-legal,.av-canonical-nap)::before,
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer#astrovip-footer :is(.avf-shell,.avf-main,.avf-legal,.av-canonical-nap)::after{border-color:rgba(196,181,253,.4)!important;background-image:linear-gradient(90deg,transparent,rgba(196,181,253,.5),transparent)!important;box-shadow:none!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer#astrovip-footer .av-canonical-nap{border-top-color:rgba(196,181,253,.5)!important;border-bottom-color:rgba(196,181,253,.35)!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer#astrovip-footer .av-canonical-nap :is(strong,a){color:#ddd6fe!important;-webkit-text-fill-color:#ddd6fe!important}
/* 5. Widget Roma: glife zodiacale text (nu emoji portocaliu), lavanda/cyan, borduri violet */
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer #av-rome-axes#av-rome-axes#av-rome-axes{border-color:rgba(196,181,253,.45)!important;background:linear-gradient(145deg,#0b0b1e,#120a2e)!important;border-radius:20px!important}
html.av-future-cards.av-premium-v9 body #av-rome-axes#av-rome-axes#av-rome-axes :is(.avra-label,.avra-city,.avra-clock,.avra-state,.avra-pos){color:#ede9fe!important;-webkit-text-fill-color:#ede9fe!important;font-variant-emoji:text!important}
html.av-future-cards.av-premium-v9 body #av-rome-axes#av-rome-axes#av-rome-axes :is(.avra-pair b,.avra-clock b){color:#5eead4!important;-webkit-text-fill-color:#5eead4!important;font-variant-emoji:text!important}
html.av-future-cards.av-premium-v9 body #av-rome-axes#av-rome-axes#av-rome-axes .avra-pair{border-right-color:rgba(196,181,253,.35)!important;font-variant-emoji:text!important}
html.av-future-cards.av-premium-v9 body #av-rome-axes#av-rome-axes#av-rome-axes :is(.avra-window,.avra-label){border-color:rgba(196,181,253,.45)!important;background:rgba(18,10,46,.55)!important}
html.av-future-cards.av-premium-v9 body #av-rome-axes#av-rome-axes#av-rome-axes .avra-pause{color:#f0abfc!important;-webkit-text-fill-color:#f0abfc!important;border-color:rgba(196,181,253,.55)!important;background:#1b1035!important;border-radius:12px!important}
html.av-future-cards.av-premium-v9 body #av-rome-axes#av-rome-axes#av-rome-axes .avra-sep{color:#c4b5fd!important;-webkit-text-fill-color:#c4b5fd!important}
/* 6. Infiintarea firmei: textul vizibil e in imagine; titlul sr ramane ascuns, contur violet */
html.av-future-cards.av-premium-v9 body main#top#top #av-home-example#av-home-example .av-business-cinema-sr{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0,0,0,0)!important;clip-path:inset(50%)!important;white-space:nowrap!important}
html.av-future-cards.av-premium-v9 body main#top#top #av-home-example#av-home-example .av-business-cinema-link{border-radius:20px!important;overflow:hidden!important}
html.av-future-cards.av-premium-v9 body main#top#top #av-home-example#av-home-example .av-business-cinema-link:focus-visible{outline:2px solid #f0abfc!important;outline-offset:3px!important}
html.av-future-cards.av-premium-v9 body main#top#top #av-home-example#av-home-example .av-business-cinema-image{border-radius:20px!important;border:1px solid rgba(196,181,253,.4)!important;box-sizing:border-box!important}
/* Aranjare estetica generala: coerenta vizuala */
/* ticker coerent cu antetul/hero-ul */
html.av-future-cards.av-premium-v9 body #av-planet-ribbon-header#av-planet-ribbon-header#av-planet-ribbon-header{background:linear-gradient(90deg,#051530 0%,#05234b 50%,#04142e 100%)!important;border-bottom:1px solid rgba(196,181,253,.45)!important;color:#ede9fe!important}
html.av-future-cards.av-premium-v9 body .av-home-planet-strip.av-home-planet-strip.av-home-planet-strip{background:linear-gradient(90deg,#051530 0%,#05234b 50%,#04142e 100%)!important;border-color:rgba(196,181,253,.4)!important}
/* titluri: echilibru linii, ierarhie consecventa */
html.av-future-cards.av-premium-v9 body main#top#top :is(h2,h3){text-wrap:balance!important}
html.av-future-cards.av-premium-v9 body main#top#top p{text-wrap:pretty!important}
/* carduri: raza uniforma 20px */
html.av-future-cards.av-premium-v9 body main#top#top :is(.av-explore-grid article,.av-home-faq-list details,.av-trust-path,.av-trust-steps ol>li,#av-home-reviews,#av-home-example,.av-conv-studies a,.av-conv-ladder a,.av-premium-categories a,.av-checkout-shell,#av-home-payment-panel,.av-medical-home){border-radius:20px!important}
/* butoane gradient: forma uniforma, text inchis peste tot */
html.av-future-cards.av-premium-v9 body :is(.av-orbit-cta,.avco-book,.avf-book,.av-header-booking,.av-case-showcase-cta,.av-contact-primary,.avhp-copy,button.cta,.av-mobile-sticky a[href="#programari"]){border-radius:14px!important;font-family:'Space Grotesk',system-ui,sans-serif!important;font-weight:700!important;letter-spacing:.02em!important;color:#2e1065!important;-webkit-text-fill-color:#2e1065!important}
html.av-future-cards.av-premium-v9 body :is(.av-orbit-cta,.avco-book,.avf-book,.av-header-booking,.av-case-showcase-cta,.av-contact-primary,button.cta) *{color:#2e1065!important;-webkit-text-fill-color:#2e1065!important}
/* nimic lipit de marginile ecranului pe mobil: containere principale cu respiratie laterala */
@media(max-width:820px){
html.av-future-cards.av-premium-v9 body main#top#top>:is(section,div){box-sizing:border-box!important;max-width:100vw!important}
html.av-future-cards.av-premium-v9 body main#top#top :is(.av-explore-grid,.av-premium-categories,.av-conv-studies,.av-home-faq-list){gap:14px!important}
html.av-future-cards.av-premium-v9 body #av-home-payment-cta#av-home-payment-cta#av-home-payment-cta{width:calc(100% - 28px)!important}
}
/* focus vizibil cyan, selectie violet */
html.av-future-cards.av-premium-v9 body :is(a,button,summary,input,select,textarea):focus-visible{outline:2px solid #5eead4!important;outline-offset:2px!important}
html.av-future-cards.av-premium-v9 body ::selection{background:rgba(167,139,250,.55)!important;color:#ffffff!important}

/* runda 8: finisaje finale — texte laterale, auriu footer, margini FAQ */
/* 1. Texte verticale: ploaie de cuvinte animata; capetele se sting elegant (fade lung sus/jos),
   font/gap mai mici pe mobil, sine simetrice — niciun cuvant retezat brusc la baza/varful hero-ului */
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero .av-hero-matrix{inset:3% 0!important;overflow:hidden!important}
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero .av-matrix-rail{top:0!important;bottom:0!important;-webkit-mask-image:linear-gradient(180deg,transparent 0%,transparent 5%,black 24%,black 76%,transparent 95%,transparent 100%)!important;mask-image:linear-gradient(180deg,transparent 0%,transparent 5%,black 24%,black 76%,transparent 95%,transparent 100%)!important}
@media(max-width:820px){
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero .av-matrix-sequence{gap:10px!important;padding-bottom:10px!important}
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero .av-matrix-sequence span{font-size:10px!important;letter-spacing:.01em!important;line-height:1.15!important}
}
/* 2a. Footer: butonul Toate instrumentele — chenar violet, nu auriu */
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer#astrovip-footer .avf-main .avf-more>summary{border:1.5px solid rgba(196,181,253,.75)!important;background:linear-gradient(160deg,#1b1035,#0b0b1e)!important;background-image:linear-gradient(160deg,#1b1035,#0b0b1e)!important;color:#ede9fe!important;-webkit-text-fill-color:#ede9fe!important;box-shadow:0 8px 22px rgba(0,0,0,.45),0 0 14px rgba(139,92,246,.35),inset 0 1px 0 rgba(237,233,254,.14)!important;text-shadow:none!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer#astrovip-footer .avf-main .avf-more>summary::marker{color:#f0abfc!important}
/* 2b. Carduri footer (Horoscop azi / Numerologie etc.): accent + linii scurte violet/cyan, fara auriu */
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer#astrovip-footer .avf-links a{--av-tile-accent:#c4b5fd!important;border-bottom-color:rgba(196,181,253,.45)!important;text-decoration:none!important;text-decoration-color:rgba(196,181,253,.6)!important;box-shadow:inset 0 -1px 0 rgba(196,181,253,.35),0 0 10px rgba(139,92,246,.22)!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer#astrovip-footer .avf-links a[href="/horoscop-azi/"]{--av-tile-accent:#f0abfc!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer#astrovip-footer .avf-links a[href="/numerologie/"]{--av-tile-accent:#5eead4!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer#astrovip-footer .avf-main .avf-links>a::before{color:#c4b5fd!important;text-shadow:0 0 16px rgba(167,139,250,.65)!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer#astrovip-footer .avf-links a::after{background:linear-gradient(90deg,#c4b5fd,#e879f9,transparent)!important;background-image:linear-gradient(90deg,#c4b5fd,#e879f9,transparent)!important;border-color:rgba(196,181,253,.5)!important;box-shadow:none!important}
/* 2c. Linia de deasupra copyright-ului: violet */
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer#astrovip-footer .avf-legal{border-top:1px solid rgba(196,181,253,.45)!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer#astrovip-footer .avf-legal::before,html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer#astrovip-footer .avf-legal::after{background-image:linear-gradient(90deg,transparent,rgba(196,181,253,.55),transparent)!important;border-color:rgba(196,181,253,.45)!important;box-shadow:none!important}
/* 2d. Badge-uri AAR / ANPC: fundal inchis, chenar gradient violet-magenta-cyan, eticheta alba clara
   (specificitate maxima: stilul runtime footer-orbit e adaugat in head dupa acesta) */
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer#astrovip-footer #av-footer-legal-compact#av-footer-legal-compact .avf-assurance-card{border-color:rgba(196,181,253,.55)!important;background:transparent!important;background-image:none!important;box-shadow:none!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer#astrovip-footer #av-footer-legal-compact#av-footer-legal-compact .avf-assurance-image{border:1px solid transparent!important;border-radius:12px!important;background:linear-gradient(180deg,#1b1035 0%,#0b0b1e 100%) padding-box,linear-gradient(135deg,#c4b5fd 0%,#e879f9 52%,#5eead4 100%) border-box!important;background-image:linear-gradient(180deg,#1b1035 0%,#0b0b1e 100%),linear-gradient(135deg,#c4b5fd 0%,#e879f9 52%,#5eead4 100%)!important;background-clip:padding-box,border-box!important;box-shadow:inset 0 1px 0 rgba(237,233,254,.14),0 6px 16px rgba(0,0,0,.5),0 0 12px rgba(139,92,246,.35)!important;color:#ffffff!important;-webkit-text-fill-color:#ffffff!important;text-decoration:none!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer#astrovip-footer #av-footer-legal-compact#av-footer-legal-compact .avf-assurance-image::after{background:linear-gradient(90deg,transparent,#c4b5fd 30%,#f0abfc 50%,#5eead4 70%,transparent)!important;background-image:linear-gradient(90deg,transparent,#c4b5fd 30%,#f0abfc 50%,#5eead4 70%,transparent)!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer#astrovip-footer #av-footer-legal-compact#av-footer-legal-compact .avf-assurance-desktop-label{color:#ffffff!important;-webkit-text-fill-color:#ffffff!important;text-shadow:none!important}
html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer#astrovip-footer #av-footer-legal-compact#av-footer-legal-compact .avf-assurance-image:focus-visible{outline:2px solid #5eead4!important;outline-offset:3px!important}
@media(hover:hover) and (pointer:fine){html.av-future-cards.av-premium-v9 body footer#astrovip-footer#astrovip-footer#astrovip-footer #av-footer-legal-compact#av-footer-legal-compact .avf-assurance-image:hover{box-shadow:inset 0 1px 0 rgba(237,233,254,.18),0 8px 20px rgba(0,0,0,.55),0 0 18px rgba(217,70,239,.45)!important;border-color:transparent!important}}
/* 2e. Bara fixa WHATSAPP/PROGRAMARE: bordura superioara violet */
html.av-future-cards.av-premium-v9 body .av-mobile-sticky.av-mobile-sticky.av-mobile-sticky{border-top:1px solid rgba(196,181,253,.65)!important;box-shadow:0 -6px 22px rgba(0,0,0,.55),0 -1px 0 rgba(240,171,252,.25)!important}
/* 3. FAQ: aceeasi margine laterala ca celelalte carduri (14px pe mobil), nu full-bleed */
html.av-future-cards.av-premium-v9 body main#top#top #intrebari-frecvente#intrebari-frecvente{box-sizing:border-box!important;padding-inline:clamp(14px,4vw,40px)!important}
html.av-future-cards.av-premium-v9 body main#top#top #intrebari-frecvente#intrebari-frecvente .av-explore-inner{box-sizing:border-box!important;width:100%!important;max-width:1120px!important;margin-inline:auto!important;padding-inline:0!important}
html.av-future-cards.av-premium-v9 body main#top#top #intrebari-frecvente#intrebari-frecvente .av-home-faq-list{box-sizing:border-box!important;width:100%!important}
html.av-future-cards.av-premium-v9 body main#top#top #intrebari-frecvente#intrebari-frecvente .av-home-faq-list details{box-sizing:border-box!important;width:100%!important;max-width:100%!important}

/* runda 9: semnatura ASTROLOGIE PREMIUM mai intensa si bold (Michroma are o singura greutate:
   marime mai mare + text-stroke subtire + gradient mai saturat + glow stratificat) */
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero .av-orbit-signature .av-premium-signature-text.av-premium-signature-text{font-size:clamp(15px,4.8vw,34px)!important;letter-spacing:.02em!important;font-weight:700!important;background:linear-gradient(90deg,#ede9fe 0%,#c084fc 22%,#e879f9 52%,#f472b6 82%,#f0abfc 100%)!important;background-image:linear-gradient(90deg,#ede9fe 0%,#c084fc 22%,#e879f9 52%,#f472b6 82%,#f0abfc 100%)!important;background-clip:text!important;-webkit-background-clip:text!important;color:transparent!important;-webkit-text-fill-color:transparent!important;-webkit-text-stroke:.55px rgba(232,121,249,.8)!important;paint-order:stroke fill!important;filter:drop-shadow(0 0 1px rgba(240,171,252,.95)) drop-shadow(0 0 7px rgba(232,121,249,.65)) drop-shadow(0 0 16px rgba(217,70,239,.45))!important}
html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero .av-premium-signature-text.av-premium-signature-text::after{height:2px!important;background:linear-gradient(90deg,transparent,#c084fc 18%,#e879f9 52%,#f472b6 82%,transparent)!important;box-shadow:0 0 8px rgba(232,121,249,.7)!important}
@media(forced-colors:active){html.av-future-cards.av-premium-v9 body #top#top #astrovip-hero#astrovip-hero #av-orbit-hero#av-orbit-hero .av-orbit-signature .av-premium-signature-text.av-premium-signature-text{background:none!important;-webkit-text-fill-color:CanvasText!important;color:CanvasText!important;-webkit-text-stroke:0!important;filter:none!important}}
</style>`;
const TEACHER_IMAGE_PATH = '/assets/vocatie-invatator-live-20261027.webp';
const TEACHER_IMAGE_RAW = 'https://raw.githubusercontent.com/astrovip33-hub/astrovip/main/assets/vocatie-invatator-live-20261027.webp';

export default {
  async fetch(request, env, ctx) {
    const requestUrl = new URL(request.url);
    const isPreviewHost = requestUrl.hostname === 'astrovip-preview-ux-compact.astrovip33.workers.dev';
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

    // Generated localized internal documents already have complete static navigation,
    // language metadata and translated content. Avoid adding Romanian copy again.
    const localizedInternal = /^\/(en|es|it|zh|ar|ru)\/[^/]/i.exec(requestUrl.pathname);
    if (localizedInternal && response.ok && contentType.includes('text/html')) {
      const headers = new Headers(response.headers);
      headers.set('Content-Language', localizedInternal[1] === 'zh' ? 'zh-Hans' : localizedInternal[1]);
      const localizedResponse = new Response(request.method === 'HEAD' ? null : response.body, {
        status: response.status, statusText: response.statusText, headers
      });
      if (request.method === 'HEAD') return protectPreview(localizedResponse);
      // Existing translated pages may contain a cached version of the
      // interactive calculators. Version only our four updated assets.
      const calculatorAssets = new Set(['/assets/premium-calculators-v1.js','/assets/knowledge-tools.js','/assets/tantric-tools.js','/assets/chinese-tools.js']);
      const runtimeRewriter = new HTMLRewriter().on('script[src]', {element(el) {
        try {
          const source = new URL(el.getAttribute('src'), requestUrl);
          if (source.origin !== requestUrl.origin || !calculatorAssets.has(source.pathname)) return;
          source.searchParams.set('av-runtime', '20270101-i18n2');
          el.setAttribute('src', source.pathname + source.search);
        } catch { /* Leave unusual or third-party URLs unchanged. */ }
      }});
      const localRoute = requestUrl.pathname.replace(/^\/(en|es|it|zh|ar|ru)(?=\/)/i, '').replace(/\/+$/, '/');
      if (localRoute === '/puncte-mijlocii/') {
        // The Romanian route had a separate late-loading calculator; static
        // translated copies omit it. Restore the same calculator with its
        // language-aware rendering (without duplicating an existing instance).
        runtimeRewriter.on('body', {element(el) {
          el.append('<script type="module" src="/assets/premium-calculators-v1.js?v=20261004-calc-suite2&av-runtime=20270101-i18n2"></script>', {html:true});
        }});
      }
      if (localRoute === '/calculator-numerologie/') {
        runtimeRewriter.on('head', {element(el) {
          el.append('<link rel="modulepreload" href="/assets/numerology-localized.mjs?v=20270101-runtime2"><link rel="modulepreload" href="/assets/i18n-runtime.mjs?v=20270101-runtime2">', {html:true});
        }});
        let inline = '';
        // Replace only the recognized legacy calculation script, retaining
        // any unrelated inline scripts and the exact calculation/form IDs.
        runtimeRewriter.on('script:not([src]):not([id]):not([type])', {
          element() { inline = ''; },
          text(chunk) {
            inline += chunk.text;
            if (!chunk.lastInTextNode) {chunk.remove();return;}
            const known = inline.includes("function lifePath(date)") && inline.includes("$('numForm').addEventListener") && inline.includes("const meanings=");
            const bootstrap = '(()=>{const f=document.getElementById("numForm");const buttons=[...new Set([...(f?.querySelectorAll("button,input[type=submit]")||[]),document.getElementById("demo")].filter(Boolean))];const states=buttons.map(b=>b.disabled);buttons.forEach(b=>b.disabled=true);f?.setAttribute("aria-busy","true");import("/assets/numerology-localized.mjs?v=20270101-runtime2").catch(()=>{' + inline + '}).finally(()=>{buttons.forEach((b,i)=>b.disabled=states[i]);f?.removeAttribute("aria-busy")});})();';
            chunk.replace(known ? bootstrap : inline, {html:true});
            inline = '';
          }
        });
      }
      if (localRoute === '/calculator-numerologie/' || localRoute === '/puncte-mijlocii/') {
        const notes = {en:'Automatically translated from Romanian. Calculations use the original AstroVip formulas.', es:'Traducción automática del rumano. Los cálculos conservan las fórmulas originales de AstroVip.', it:'Traduzione automatica dal romeno. I calcoli mantengono le formule originali AstroVip.', zh:'由罗马尼亚语原文自动翻译。计算使用 AstroVip 原始公式。', ar:'ترجمة آلية من الرومانية. تستخدم الحسابات صيغ AstroVip الأصلية.', ru:'Автоматический перевод с румынского. Расчёты выполняются по исходным формулам AstroVip.'};
        runtimeRewriter.on('.av-local-translation-note', {element(el) {el.setInnerContent(notes[localizedInternal[1].toLowerCase()]);}});
      }
      return protectPreview(runtimeRewriter.transform(localizedResponse));
    }

    // Normalize same-origin UI styles at the source, without rewriting scripts, images, or data.
    if (request.method !== 'HEAD' && response.ok && contentType.includes('text/css') && !response.headers.get('content-range')) {
      const original = await response.text();
      const headers = new Headers(response.headers);
      headers.delete('content-length'); headers.delete('content-encoding'); headers.delete('etag');
      headers.set('x-astrovip-palette', GOLD_RELEASE);
      return protectPreview(new Response(normalizeGold(original), {status: response.status, headers}));
    }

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
    // Reuse the current menu links without bringing legacy navigation back.
    const isRomanianInternal = !isHome && !/^\/(?:en|es|it|ar|ru|zh)(?:\/|$)/i.test(url.pathname);
    let globalMenu = null;
    if (isRomanianInternal && env.ASSETS) {
      try {
        globalMenu = await getCanonicalMenu(env.ASSETS, url);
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
          if (isHome) {
            element.setAttribute('class', `${element.getAttribute('class') || ''} av-future-cards av-premium-v9`);
            element.setAttribute('data-av-motion-budget','boot');
          }
        }
      })
      .on('head', {
        element(element) {
          element.append(LLMS_DISCOVERY_LINK + CANONICAL_NAP_STYLE + (isHome ? "<style id=\"av-royal-elite-2027\">#astrovip-footer.avf-footer{position:relative!important;overflow:hidden!important;background:#081626!important;border-top:1px solid #9a8b6a44!important;border-radius:0!important;box-shadow:none!important}#astrovip-footer .avf-shell{background:transparent!important}#astrovip-footer .avf-assurance{gap:12px!important}#astrovip-footer .avf-assurance-card{position:relative!important;overflow:hidden!important;border:1px solid #c9ab6a!important;border-radius:38px 12px 38px 12px!important;padding:12px!important;box-sizing:border-box!important;background:linear-gradient(145deg,#87c9ff55,#193e73 25%,#07142d 65%,#244c83)!important;box-shadow:0 12px 18px #0009,0 0 16px #2c8cff55,inset 0 2px 3px #fff6!important}#astrovip-footer .avf-assurance-card:nth-child(2){border-radius:12px 38px 12px 38px!important}#astrovip-footer .avf-assurance-image{background:transparent!important;border:0!important;box-shadow:none!important}#astrovip-footer .avf-assurance-card:hover{box-shadow:0 0 25px #58baff88!important}#astrovip-footer .av-canonical-nap{padding:22px 10px!important;border-top:1px solid #d6bd80!important;border-bottom:1px solid #7398cc!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;color:#e1ebff!important}#astrovip-footer .av-canonical-nap strong{color:#ffe4ac!important;font-family:Georgia,serif!important;font-size:17px!important}#astrovip-footer .av-canonical-nap a{color:#ffe3a2!important}</style>" + FUTURE_CARDS_STYLE + HOME_AUTHORITY_STYLE : ''), { html: true });
        }
      })
      .on('#astrovip-footer .avf-assurance-image img[src^="/assets/anpc-sal-premium.svg"]', {
        element(element) {
          element.setAttribute('src', '/assets/anpc-sal-white-20261231.svg');
          element.setAttribute('width', '144');
          element.setAttribute('height', '36');
        }
      })
      .on('script[src^="/assets/cwv-runtime.js"]', {element(element) {element.setAttribute('src','/assets/cwv-runtime.js?v=20270101-scoped-runtime');}})
      .on('script[src^="/assets/footer-orbit-20261026.js"]', {
        element(element) {
          element.setAttribute('src', '/assets/footer-orbit-20261026.js?v=20270101-accessible-axes');
        }
      })
      .on('script[src^="/assets/site-editor-runtime.js"]', {
        element(element) {
          if (isHome) element.setAttribute('src', '/assets/site-editor-runtime.js?v=20261216-audit-clean');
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

    // One static, cacheable approved signature across Romanian and translated headers.
    const mountRoyalBrand = { element(element) {
      element.setAttribute('data-av-royal-brand', '1');
      element.setInnerContent(SAPPHIRE_HEADER_ART, {html:true});
    } };
    rewriter.on('script[src^="/assets/ux-refresh-20261008.js"]', {element(element) {element.setAttribute('src','/assets/ux-refresh-20261008.js?v=20261230-cosmic-menu');}});
    rewriter.on('head', {element(element) {element.append(ROYAL_BRAND_STYLE + UPRIGHT_LOGO_STYLE + HOLOGRAPHIC_EXPLORE_STYLE + SPECTACULAR_MOBILE_MENU_STYLE + (isHome ? '' : SAPPHIRE_PREVIEW_STYLE), {html:true});}});
    rewriter.on('header .av-header-wordmark', mountRoyalBrand);
    // Keep official legal badges and accessible links, but provide visible compact text on desktop.
    rewriter.on('footer#astrovip-footer .avf-assurance-card a.avf-assurance-image', {element(el) {
      const href = el.getAttribute('href') || '';
      const label = href === 'https://www.aar.org.ro/codul-etic/' ? 'Codul etic · AAR' : href === 'https://reclamatiisal.anpc.ro/' ? 'ANPC · SAL' : '';
      if (label) {
        el.setAttribute('aria-label',label + (href.includes('aar.org.ro') ? ' — Codul etic al astrologului' : ' — Soluționarea Alternativă a Litigiilor'));
        el.append('<span class="avf-assurance-desktop-label">'+label+'</span>', {html:true});
      }
    }});

    for (const [href,glyph,label,tone] of [["/harta-mea/","☸","Hartă natală<small>Gratuită</small>","#73dfff"],["/horoscop-azi/","☉","Horoscop azi","#ffdb85"],["/astrologie-predictiva/","◷","Previziuni","#aeacff"],["/sinastrie/","♡","Sinastrie","#ff9bd0"],["/astrocartografie-local-space/","⌖","Relocare","#6af5de"],["/numerologie/","№","Numerologie","#ffd591"]]) {
      rewriter.on('footer#astrovip-footer section[aria-labelledby="avf-explore-title"] > nav.avf-links > a[href="' + href + '"]', {element(element) {
        element.setAttribute('style',(element.getAttribute('style')||'')+';--av-holo-tone:'+tone);
        element.setInnerContent('<span class="av-holo-orb" aria-hidden="true">'+glyph+'</span><span class="av-holo-name">'+label+'</span><span class="av-holo-arrow" aria-hidden="true">↗</span>',{html:true});
      }});
    }

    for (const selector of [
      'header a.brand[href="/"]:not(.av-brand-premium)',
      'header a.guide-brand[href="/"]', 'header a.kb-brand[href="/"]',
      'header a.av-brand[href="/"]', 'header a.avx-brand[href="/"]',
      'header a.logo[href="/"]', 'header a.brand:not(.av-brand-premium)[href="/en/"]', 'header a.brand:not(.av-brand-premium)[href="/es/"]', 'header a.brand:not(.av-brand-premium)[href="/it/"]', 'header a.brand:not(.av-brand-premium)[href="/ar/"]', 'header a.brand:not(.av-brand-premium)[href="/ru/"]', 'header a.brand:not(.av-brand-premium)[href="/zh/"]'
    ]) rewriter.on(selector, mountRoyalBrand);
    for (const selector of ['footer a.footer-brand[href="/"]','footer a.footer-logo[href="/"]']) rewriter.on(selector, { element(element) {
      element.setAttribute('data-av-royal-brand','1');
      element.setInnerContent(ROYAL_BRAND_ART,{html:true});
    } });
    rewriter.on('footer#astrovip-footer .avf-shell', {element(element) {
      element.prepend('<a class="av-royal-footer-brand" href="/" aria-label="AstroVip – Acasă">' + ROYAL_BRAND_ART + '</a>', {html:true});
    }});
    if (url.pathname === '/booking/' || url.pathname === '/booking') {
      rewriter.on('main.shell .top .brand', {element(element) {
        element.setAttribute('class', 'brand av-royal-booking-brand');
        element.setInnerContent(ROYAL_BRAND_ART + '<span>PREMIUM BOOKING</span>', {html:true});
      }});
    }

    if (globalMenu) {
      let menuMounted = false;
      const replacePrimaryNav = {
        element(element) {
          if (menuMounted) { element.remove(); return; }
          menuMounted = true;
          element.replace(renderInternalMenu(globalMenu.markup), {html:true});
        }
      };
      for (const selector of PRIMARY_INTERNAL_NAV) rewriter.on(selector, replacePrimaryNav);
      rewriter
        .on('head', { element(element) { element.append(SHARED_MENU_STYLE + '<script defer src="/assets/ux-refresh-20261008.js?v=20261230-cosmic-menu"></script>', {html:true}); } })
        .on('script[src^="/assets/ux-refresh-20261008.js"]', removeMenuItem)
        .on('header#av-site-header #hamb', removeMenuItem)
        .on('header#av-site-header #av-mobile-approved-header', removeMenuItem)
        .on('header#av-site-header .av-pro-backdrop', removeMenuItem);
    }

    if (isHome) {
      rewriter.on('#astrovip-footer .avf-legal > p', {element(element) {
        const year = new Intl.DateTimeFormat('en',{year:'numeric',timeZone:'Europe/Bucharest'}).format(new Date());
        element.setInnerContent('© '+year+' AstroVip · Toate drepturile rezervate.');
      }});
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
        .on('head', { element(element) { element.append(PRISM_MENU_STYLE + OBSERVATORY_ACTIVE_STYLE + FLOATING_MOTTO_STYLE + ORBIT_HERO_STYLE + SAPPHIRE_PREVIEW_STYLE + HEADER_PLANET_RIBBON_STYLE + HOME_MOTION_BUDGET + '<style id="av-hero-offscreen-motion">#av-orbit-hero[data-av-motion-suspended="true"] *,#av-orbit-hero[data-av-motion-suspended="true"] *::before,#av-orbit-hero[data-av-motion-suspended="true"] *::after{animation-play-state:paused!important}</style>', {html:true}); } })
        .on('header#av-site-header', { element(element) { element.setAttribute('data-av-portal', 'reference-v2'); element.prepend('<span class="av-sapphire-center-ribbon" aria-hidden="true"></span><span class="av-sapphire-logo-art" aria-hidden="true"></span>', {html:true}); } })
        .on('header#av-site-header', { element(element) { element.after(HEADER_PLANET_RIBBON_HTML,{html:true}); } })
        .on('section.av-home-planet-strip', removeMenuItem)
        // The current homepage uses #av-case-sequence, not the retired slider.
        .on('link[rel=stylesheet][href^="/assets/case-studies-slider-lux-v5-20261014.css"]', removeMenuItem)
        .on('link[rel=stylesheet][href^="/assets/case-studies-mobile-premium-v6-20261014.css"]', removeMenuItem)
        // The active carousel has no legacy v63 grid or .card tilt targets.
        .on('script[src^="/assets/motion-lite.js"]', removeMenuItem)
        // Former service and review components are absent from this Home renderer.
        .on('style#av-services-clean-20260930', removeMenuItem)
        .on('style#av-google-reviews-premium-20261004', removeMenuItem)
        .on('style#av-case-slider-v8-critical', removeMenuItem)
        .on('style#av-final-lower-polish-critical', removeMenuItem)
        .on('style#astrovip-case-mobile-visibility-20261108', removeMenuItem)
        .on('script#av-case-slider-v8-inline', removeMenuItem)
        // The L7X layer is active on production and remains owned by the footer runtime.
        .on('header#av-site-header button#hamb', { element(element) { element.removeAttribute('style'); } })
        .on('#astrovip-hero', { element(element) { element.setAttribute('data-av-orbit','safir-2300-v1'); element.removeAttribute('aria-labelledby'); element.setAttribute('aria-label','AstroVip — astrologie și numerologie premium'); element.prepend(ORBIT_HERO_HTML, {html:true}); } })
        .on('#astrovip-hero > .av-observatory-inner', { element(element) { element.remove(); } })
        .on('#astrovip-hero picture source[srcset*="astrovip-hero-mobile-aprobat-20261112"]', { element(element) { element.remove(); } })
        .on('link[rel="preload"][as="image"][href*="astrovip-hero-mobile-aprobat-20261112"]', { element(element) { element.remove(); } })
        // Hero resource discovery must precede the large inline CSS blocks. Each
        // viewport receives exactly the same WebP file its picture selects.
        .on('head', {element(element) {
          element.prepend('<link id="av-hero-preload-mobile" rel="preload" as="image" href="/assets/astrovip-hero-orbit-mobile-720-20261230.webp" media="(max-width: 820px)" type="image/webp" fetchpriority="high"><link id="av-hero-preload-desktop" rel="preload" as="image" href="/assets/astrovip-hero-orbit-desktop-960-20261230.webp" media="(min-width: 821px)" type="image/webp" fetchpriority="high">',{html:true});
        }})
        .on('link[rel="preload"][as="image"][href*="astrovip-hero-no-baked-buttons-20261111-optimized.webp"]', removeMenuItem)
        .on('link[rel="preload"][as="image"][href*="astrovip-hero-premium-mobile-20261001.webp"]', removeMenuItem)
        .on('link[rel="preload"][as="image"][href*="astrovip-hero-desktop-final-20261002.avif"]', removeMenuItem)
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
    // Run after the existing component renderer, so older injected styles cannot restore a different gold.
    // Text may have multiple chunks; combine each style element before normalizing its CSS.
    let styleBuffer = '';
    const palette = new HTMLRewriter()
      .on('style', { element(){ styleBuffer = ''; }, text(chunk) {
        styleBuffer += chunk.text;
        if (chunk.lastInTextNode) {chunk.replace(normalizeGold(styleBuffer), {html:true}); styleBuffer = '';}
        else chunk.remove();
      } })
      .on('[style]', {element(el) {el.setAttribute('style', normalizeGold(el.getAttribute('style') || '', true));}})
      .on('link[rel=stylesheet][href]', {element(el) {
        const href = el.getAttribute('href');
        if (!href || el.getAttribute('integrity')) return;
        try {
          const cssUrl = new URL(href, requestUrl);
          if (cssUrl.origin !== requestUrl.origin) return;
          cssUrl.searchParams.set('av-gold', GOLD_RELEASE);
          el.setAttribute('href', cssUrl.pathname + cssUrl.search + cssUrl.hash);
        } catch { /* Leave unusual links intact. */ }
      } });
    for (const attr of ['fill','stroke','stop-color','flood-color']) {
      for (const root of ['[data-av-royal-brand]', '.av-royal-footer-brand', '#av-orbit-hero']) {
        palette.on(`${root} svg [${attr}]`, {element(el) {
          const color = el.getAttribute(attr); if(color) el.setAttribute(attr, normalizeGoldAttribute(color));
        }});
      }
    }
    // Preserve the approved dynamic L7X/yellow-card cascade and the final responsive density layer.
    palette.on('head', {element(el) {el.append(DESKTOP_COMPACT_STYLE + (isHome ? DEEP_SPACE_VIOLET_STYLE : ''),{html:true});}});
    const gold = palette.transform(transformed);
    const goldHeaders = new Headers(gold.headers);
    goldHeaders.set('x-astrovip-palette', GOLD_RELEASE);
    goldHeaders.delete('content-length'); goldHeaders.delete('etag');
    return protectPreview(new Response(gold.body, { status:gold.status, statusText:gold.statusText, headers:goldHeaders }));
  }
};