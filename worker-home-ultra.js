import { planetaryHoursSnapshot } from './planetary-hours-state.mjs';
import { horoscopeRoute, horoscopeResponse } from './horoscop-renderer.js';
import baseWorker from './worker.js';
import { mobileHome, mobileStyles, cardlessStyles } from './homepage-approved-layout.js';

const PAYMENT_URL='https://buy.stripe.com/4gMeVcbz75J207y6fefjG00';
// The mobile layout needs a visible level-one heading; desktop keeps
// av-pro-title. An explicit heading role preserves the single source H1.
const mobileHomePayment=mobileHome
  .replace('<div class="avm-kicker">TIMING-UL CONTEAZĂ !</div>', '<div class="avm-kicker">TIMING-UL CONTEAZĂ !</div><p id="av-home-brand-title" class="avm-brand-title" role="heading" aria-level="1">AstroVip · Astrologie și numerologie</p>')
  .replace('Claritate pentru dragoste, carieră, afaceri și destin — într-o experiență astrologică premium 1:1, construită în jurul momentului potrivit.', 'Consultații AstroVip de astrologie și numerologie cu Cătălin Smaranda, în București și online. Analize personale pentru dragoste, carieră, afaceri și relocare.');
const BRAND_HEADING_STYLE=`<style id="av-home-brand-heading-style">
html.av-ultra-home-production #av-mobile-approved-home .avm-hero-copy .avm-brand-title{display:block!important;position:static!important;margin:10px 0 12px!important;padding:0!important;width:auto!important;height:auto!important;max-width:100%!important;overflow:visible!important;clip:auto!important;opacity:1!important;visibility:visible!important;color:#f0d58a!important;font:800 clamp(15px,1.7vw,20px)/1.35 Inter,system-ui,sans-serif!important;letter-spacing:.015em!important;text-transform:none!important;text-shadow:0 0 18px rgba(217,184,92,.12)!important}
</style>`;
const PAYMENT_CTA=`<section id="av-home-payment-cta" class="av-home-paybar" aria-label="Plată consultație AstroVip"><div class="av-home-paybar-inner"><div><span>CONSULTAȚIE PREMIUM · 60 MIN</span><strong>Plată securizată cu cardul</strong><small>500 lei · procesare securizată prin Stripe</small></div><a href="${PAYMENT_URL}" aria-label="Plătește cu cardul · 500 lei → — consultația AstroVip">PLĂTEȘTE CU CARDUL · 500 LEI →</a></div></section>`;


const PAYMENT_FOOTER_STYLE=`<style id="av-payment-footer-20261031">
html body #astrovip-footer #av-home-payment-cta{display:block!important;width:100%!important;margin:22px 0 0!important;padding:0!important;background:transparent!important}
html body #astrovip-footer #av-home-payment-cta .av-home-paybar-inner{width:100%!important;max-width:100%!important;box-sizing:border-box!important;background:radial-gradient(circle at 78% 18%,rgba(88,178,241,.18),transparent 24%),linear-gradient(135deg,#0d203d 0%,#123154 42%,#204666 100%)!important;border-color:rgba(88,178,241,.46)!important}
html body #astrovip-footer #av-home-payment-cta .av-home-paybar-inner>a{box-sizing:border-box!important;max-width:100%!important;white-space:normal!important;text-align:center!important;background:linear-gradient(90deg,#fff0a5 0%,#e5ac3e 42%,#62c7ff 72%,#eef9ff 100%)!important;color:#071b37!important;border-color:#9ad4ee!important}
@media(max-width:820px){html body #astrovip-footer #av-home-payment-cta .av-home-paybar-inner{flex-direction:column!important;align-items:stretch!important;gap:16px!important;padding:18px!important}html body #astrovip-footer #av-home-payment-cta .av-home-paybar-inner>a{width:100%!important}}
</style>`;

const PLANETARY_HOURS_TEASER=`<section class="av-planetary-hours-home av-planetary-live-card" aria-label="Ora planetară activă în București"><style>
.av-planetary-hours-home.av-planetary-live-card{padding:0 20px 18px;background:#06110d}
.av-planetary-live-card__in{--ph:#f4d56d;--phGlow:rgba(244,213,109,.20);position:relative;max-width:1180px;margin:auto;padding:18px;border:1px solid color-mix(in srgb,var(--ph) 48%,#39ff14 24%,transparent);border-radius:20px;background:radial-gradient(circle at 7% 50%,var(--phGlow),transparent 27%),radial-gradient(circle at 92% 14%,rgba(57,255,20,.08),transparent 24%),linear-gradient(145deg,#06150e 0%,#07110d 54%,#05090a 100%);box-shadow:0 18px 46px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.04),0 0 20px rgba(57,255,20,.04);overflow:hidden}
.av-planetary-live-card__in:before{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(110deg,transparent 0 38%,rgba(255,255,255,.025) 50%,transparent 62%)}
.av-ph-head{display:flex;align-items:center;justify-content:space-between;gap:14px;margin-bottom:10px}.av-ph-kicker{color:#68f2a0;font:900 10px/1.2 Inter,system-ui,sans-serif;letter-spacing:.16em}.av-ph-title{margin:0;color:#fff0bd;font:800 clamp(24px,3vw,40px)/1.02 Georgia,serif}
.av-ph-grid{display:grid;grid-template-columns:86px minmax(0,1.1fr) minmax(180px,.72fr);gap:16px;align-items:center}.av-ph-glyph{display:grid;place-items:center;width:76px;height:76px;border:2px solid var(--ph);border-radius:50%;background:radial-gradient(circle at 40% 35%,color-mix(in srgb,var(--ph) 22%,transparent),rgba(0,0,0,.08));color:var(--ph);font:500 46px/1 Georgia,serif;text-shadow:0 0 18px var(--phGlow);box-shadow:0 0 20px var(--phGlow),inset 0 0 18px color-mix(in srgb,var(--ph) 10%,transparent)}
.av-ph-main{display:grid;gap:6px;min-width:0}.av-ph-planet{color:#fff0bd;font:850 clamp(30px,4vw,48px)/1 Georgia,serif}.av-ph-range{display:inline-flex;width:max-content;max-width:100%;padding:7px 12px;border:1px solid color-mix(in srgb,var(--ph) 65%,transparent);border-radius:12px;background:rgba(0,0,0,.20);color:var(--ph);font:900 clamp(18px,2.5vw,28px)/1 Inter,system-ui,sans-serif;letter-spacing:.03em}.av-ph-place{color:#dce5df;font:700 12px/1.35 Inter,system-ui,sans-serif}
.av-ph-count{display:grid;place-items:center;align-content:center;justify-self:end;width:118px;height:118px;border:1px solid rgba(57,255,20,.46);border-radius:50%;background:radial-gradient(circle,rgba(57,255,20,.08),rgba(0,0,0,.15) 68%);box-shadow:inset 0 0 0 7px rgba(57,255,20,.035),0 0 18px rgba(57,255,20,.08);text-align:center}.av-ph-count small{color:#b7c8bf;font:800 9px/1.2 Inter,sans-serif;letter-spacing:.06em}.av-ph-count b{margin-top:4px;color:#8dffc0;font:900 20px/1 Inter,sans-serif}
.av-ph-next{display:flex;align-items:center;gap:8px;margin-top:12px;padding:9px 12px;border:1px solid rgba(103,238,156,.22);border-radius:999px;background:rgba(3,12,8,.55);color:#e7efe9;font:750 12px/1.2 Inter,system-ui,sans-serif}.av-ph-next strong{color:var(--ph)}.av-ph-next .arrow{margin-left:auto;color:#f4dc8c;font-size:18px}
.av-ph-cta{display:flex;align-items:center;justify-content:center;min-height:44px;margin-top:11px;border:1px solid #f4d36b;border-radius:999px;background:linear-gradient(180deg,#fff0a3,#e3c04f 54%,#b98729);color:#171006!important;text-decoration:none;font:950 12px/1 Inter,system-ui,sans-serif;letter-spacing:.04em;box-shadow:0 8px 24px rgba(216,174,72,.16)}
.av-planetary-live-card__in[data-planet="saturn"]{--ph:#b6c0cc;--phGlow:rgba(182,192,204,.18)}.av-planetary-live-card__in[data-planet="jupiter"]{--ph:#bca7ff;--phGlow:rgba(188,167,255,.19)}.av-planetary-live-card__in[data-planet="marte"]{--ph:#ff7568;--phGlow:rgba(255,117,104,.20)}.av-planetary-live-card__in[data-planet="soare"]{--ph:#f4d56d;--phGlow:rgba(244,213,109,.22)}.av-planetary-live-card__in[data-planet="venus"]{--ph:#89e6a7;--phGlow:rgba(137,230,167,.18)}.av-planetary-live-card__in[data-planet="mercur"]{--ph:#79dce8;--phGlow:rgba(121,220,232,.18)}.av-planetary-live-card__in[data-planet="luna"]{--ph:#dce8f6;--phGlow:rgba(220,232,246,.18)}
@media(max-width:820px){.av-planetary-hours-home.av-planetary-live-card{display:block!important;padding:0 12px 12px;background:#06110d}.av-planetary-live-card__in{padding:14px 14px 13px;border-radius:18px}.av-ph-head{margin-bottom:8px}.av-ph-kicker{font-size:9px}.av-ph-title{font-size:31px}.av-ph-grid{grid-template-columns:62px minmax(0,1fr) 86px;gap:10px}.av-ph-glyph{width:58px;height:58px;font-size:34px}.av-ph-planet{font-size:31px}.av-ph-range{padding:6px 9px;border-radius:10px;font-size:17px}.av-ph-place{font-size:10px}.av-ph-count{width:82px;height:82px}.av-ph-count small{font-size:7px}.av-ph-count b{font-size:15px}.av-ph-next{margin-top:10px;padding:8px 10px;font-size:10px}.av-ph-cta{min-height:42px;margin-top:9px;font-size:11px}}
@media(max-width:420px){.av-ph-title{font-size:28px}.av-ph-grid{grid-template-columns:56px minmax(0,1fr) 76px;gap:8px}.av-ph-glyph{width:52px;height:52px;font-size:31px}.av-ph-planet{font-size:28px}.av-ph-count{width:72px;height:72px}.av-ph-count b{font-size:13px}.av-ph-place{font-size:9px}}
</style><div class="av-planetary-live-card__in" id="avPlanetaryLiveCard"><div class="av-ph-head"><span class="av-ph-kicker">TIMING ASTROLOGIC · LA ACCESARE</span></div><h2 class="av-ph-title">Ora planetară la accesare</h2><div class="av-ph-grid"><div class="av-ph-glyph" id="avPhGlyph">☉</div><div class="av-ph-main"><strong class="av-ph-planet" id="avPhPlanet">Se calculează…</strong><span class="av-ph-range" id="avPhRange">—</span><span class="av-ph-place">Planetă activă acum în București</span></div><div class="av-ph-count"><small>SE SCHIMBĂ LA</small><b id="avPhCountdown">—</b></div></div><div class="av-ph-next"><span>Următoarea:</span><strong id="avPhNext">—</strong><span class="arrow" aria-hidden="true">›</span></div><a class="av-ph-cta" href="/ore-planetare/">VEZI TOATE ORELE →</a></div></section>`;
const PLANETARY_HOURS_SCRIPT=`<script id="av-planetary-live-script">(()=>{'use strict';const TZ='Europe/Bucharest',LAT=44.4268,LON=26.1025,seq=['Saturn','Jupiter','Marte','Soare','Venus','Mercur','Lună'],glyph={Saturn:'♄',Jupiter:'♃',Marte:'♂',Soare:'☉',Venus:'♀',Mercur:'☿',Lună:'☽'},rulers=['Soare','Lună','Marte','Mercur','Jupiter','Venus','Saturn'];function rad(x){return x*Math.PI/180}function deg(x){return x*180/Math.PI}function norm(x){return((x%360)+360)%360}function parts(d){const a=new Intl.DateTimeFormat('en-CA',{timeZone:TZ,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(d),o={};for(const x of a)o[x.type]=x.value;return{y:+o.year,m:+o.month,d:+o.day}}function addDay(q,n){const z=new Date(Date.UTC(q.y,q.m-1,q.d+n));return{y:z.getUTCFullYear(),m:z.getUTCMonth()+1,d:z.getUTCDate()}}function solar(q,rise){const base=Date.UTC(q.y,q.m-1,q.d),N=Math.floor((base-Date.UTC(q.y,0,0))/86400000),lng=LON/15,t=N+(((rise?6:18)-lng)/24),M=.9856*t-3.289;let L=norm(M+1.916*Math.sin(rad(M))+.020*Math.sin(rad(2*M))+282.634),RA=norm(deg(Math.atan(.91764*Math.tan(rad(L))))),Lq=Math.floor(L/90)*90,RAq=Math.floor(RA/90)*90;RA=(RA+Lq-RAq)/15;const sinD=.39782*Math.sin(rad(L)),cosD=Math.cos(Math.asin(sinD)),cosH=(Math.cos(rad(90.833))-sinD*Math.sin(rad(LAT)))/(cosD*Math.cos(rad(LAT)));if(cosH>1||cosH<-1)return null;let H=rise?360-deg(Math.acos(cosH)):deg(Math.acos(cosH));H/=15;let UT=H+RA-.06571*t-6.622-lng;UT=((UT%24)+24)%24;return new Date(base+UT*3600000)}function build(q){const sr=solar(q,true),ss=solar(q,false),nq=addDay(q,1),nsr=solar(nq,true);if(!sr||!ss||!nsr)return null;const wd=new Date(Date.UTC(q.y,q.m-1,q.d)).getUTCDay(),start=seq.indexOf(rulers[wd]),dl=(ss-sr)/12,nl=(nsr-ss)/12,a=[];for(let i=0;i<12;i++)a.push({start:new Date(sr.getTime()+i*dl),end:new Date(sr.getTime()+(i+1)*dl),planet:seq[(start+i)%7]});for(let i=0;i<12;i++)a.push({start:new Date(ss.getTime()+i*nl),end:new Date(ss.getTime()+(i+1)*nl),planet:seq[(start+12+i)%7]});return{sr,a}}const clockFormat=new Intl.DateTimeFormat('ro-RO',{timeZone:TZ,hour:'2-digit',minute:'2-digit',hourCycle:'h23'});function fmt(d){return clockFormat.format(d)}let activeStart=0,activeEnd=0,timerId=0,lastMinute=-1;function updateTimer(now){const el=document.querySelector('#av-orbit-hero [data-orbit-countdown]');if(!el||!activeEnd)return;const ms=Math.max(0,activeEnd-now),secs=Math.ceil(ms/1000),pad=n=>String(n).padStart(2,'0');el.textContent=pad(Math.floor(secs/3600))+':'+pad(Math.floor(secs/60)%60)+':'+pad(secs%60);el.parentElement.style.setProperty('--av-hour-remaining',Math.min(100,100*ms/Math.max(1,activeEnd-activeStart))+'%');const minute=Math.floor(now/60000);if(minute!==lastMinute){lastMinute=minute;const clock=el.parentElement.querySelector('[data-orbit-clock]');if(clock)clock.textContent=fmt(new Date(now))}}function render(){const now=new Date();let q=parts(now),d=build(q);if(!d)return;if(now<d.sr){q=addDay(q,-1);d=build(q)}let i=d.a.findIndex(x=>now>=x.start&&now<x.end);if(i<0)i=0;const c=d.a[i],n=d.a[(i+1)%24],slug=c.planet.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),left=Math.max(0,Math.floor((c.end-now)/1000)),hh=Math.floor(left/3600),mm=Math.floor((left%3600)/60),ss=left%60,count=String(hh).padStart(2,'0')+':'+String(mm).padStart(2,'0')+':'+String(ss).padStart(2,'0'),next=glyph[n.planet]+' '+n.planet+' · '+fmt(n.start),root=document.getElementById('avPlanetaryLiveCard');if(root){root.dataset.planet=slug;document.getElementById('avPhGlyph').textContent=glyph[c.planet];document.getElementById('avPhPlanet').textContent=c.planet;document.getElementById('avPhRange').textContent=fmt(c.start)+' – '+fmt(c.end);document.getElementById('avPhNext').textContent=next;document.getElementById('avPhCountdown').textContent=fmt(c.end)}const orbit=document.getElementById('av-orbit-hero');if(orbit){orbit.querySelector('[data-orbit-glyph]').textContent=glyph[c.planet];orbit.querySelector('[data-orbit-planet]').textContent=c.planet;orbit.querySelector('[data-orbit-clock]').textContent=fmt(now);const nextPlanet=seq[(seq.indexOf(c.planet)+1)%7],nextGlyph=orbit.querySelector('[data-orbit-next]');nextGlyph.textContent=glyph[nextPlanet];nextGlyph.setAttribute('aria-label','Planeta următoare: '+nextPlanet);nextGlyph.title='Planeta următoare: '+nextPlanet;activeStart=c.start.getTime();activeEnd=c.end.getTime();updateTimer(now.getTime())}const mob=document.querySelector('.av-planetary-live-mobile');if(mob){mob.dataset.planet=slug;document.getElementById('avmPhGlyph').textContent=glyph[c.planet];document.getElementById('avmPhPlanet').textContent=c.planet;document.getElementById('avmPhRange').textContent=fmt(c.start)+' – '+fmt(c.end);document.getElementById('avmPhNext').textContent=next;document.getElementById('avmPhCountdown').textContent=fmt(c.end)}}render();function tick(){if(document.hidden)return;const now=Date.now();if(now>=activeEnd||now<activeStart)render();else updateTimer(now)}function syncTimer(){if(timerId){clearInterval(timerId);timerId=0}if(!document.hidden&&document.querySelector('#av-orbit-hero [data-orbit-countdown]')){tick();timerId=setInterval(tick,1000)}}syncTimer();document.addEventListener('visibilitychange',syncTimer)})();<\/script>`;
const PLANETARY_MOVEMENTS_STRIP=`<section class="av-home-planet-strip av-home-planet-strip--desktop" aria-label="Mișcări planetare la accesare pentru București"><div class="av-hps-head"><strong class="av-hps-title"><i aria-hidden="true"></i>MIȘCĂRI PLANETARE · LA ACCESARE</strong><span class="av-hps-meta" data-av-home-planets-meta>București · 44.4268° N · 26.1025° E · Koch</span><a class="av-hps-more" href="/pozitii-planete-live/" aria-label="Vezi toate pozițiile planetelor live">›</a></div><div class="av-hps-grid" data-av-home-planets><div class="av-hps-loading">Se calculează pozițiile planetelor…</div></div></section>`;
const CASE_NAV_V8=`<nav class="av-case-mobile-nav-v7" aria-label="Navigare studii de caz" data-av-case-nav="v8"><button type="button" class="av-case-arrow-v7" data-case-prev aria-label="Studiul anterior">‹</button><div class="av-case-dots-v7" data-case-dots aria-label="Alege studiul"></div><span class="av-case-count-v7" data-case-count aria-live="polite">1 / …</span><button type="button" class="av-case-arrow-v7" data-case-next aria-label="Studiul următor">›</button></nav>`;
const HOMEPAGE_CRITICAL=`<meta name="astrovip-home-render" content="20261020-entity-geo2"><link rel="stylesheet" href="/assets/home-injected-bundle-20270101-1.css?v=20270101e5"><style id="astrovip-cardless-premium-home-20261010">${cardlessStyles}</style><style id="astrovip-ultra-critical-v9-20261012">
html body:not(.guide-page) #intrebare-gratuita,html body:not(.guide-page) #servicii,html body:not(.guide-page) #recenzii-google,html body:not(.guide-page) #oferte,html body:not(.guide-page) #programari,html body:not(.guide-page) .trust-refs,html body:not(.guide-page) .av-directory,html body:not(.guide-page) .av-v9-tools{display:none!important}

.av-home-paybar{display:block;width:100%;padding:18px 18px 22px;background:#020302;border-top:1px solid rgba(231,198,106,.22);border-bottom:1px solid rgba(231,198,106,.18)}
.av-home-paybar-inner{width:min(1080px,94%);margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:24px;padding:18px 22px;border:1px solid rgba(231,198,106,.48);border-radius:18px;background:linear-gradient(145deg,#0b130d,#040605);box-shadow:0 18px 42px rgba(0,0,0,.34),0 0 25px rgba(46,255,119,.05)}
.av-home-paybar-inner>div{display:flex;flex-direction:column;gap:3px}.av-home-paybar-inner span{color:#b8ffd4;font:900 11px/1.2 Inter,system-ui,sans-serif;letter-spacing:.09em}.av-home-paybar-inner strong{color:#f6e5aa;font:900 clamp(21px,2.4vw,30px)/1.12 Georgia,'Times New Roman',serif}.av-home-paybar-inner small{color:#c7cec8;font:700 13px/1.35 Inter,system-ui,sans-serif}.av-home-paybar-inner>a{display:inline-flex;align-items:center;justify-content:center;min-height:54px;padding:13px 22px;border:1px solid #f7dc80;border-radius:999px;background:linear-gradient(180deg,#fff2ac,#e3c35f 52%,#b5852c);color:#171006!important;text-decoration:none;font:950 13px/1.15 Inter,system-ui,sans-serif;letter-spacing:.02em;white-space:nowrap;box-shadow:0 10px 30px rgba(216,174,72,.18),0 0 16px rgba(57,255,20,.08)}
${mobileStyles}
@media(max-width:820px){html.av-mobile-approved body:not(.guide-page) header.top>.wrap,html.av-mobile-approved body:not(.guide-page) header.top>.av-header-language,html.av-mobile-approved body:not(.guide-page) header.top>.av-pro-backdrop,html.av-mobile-approved body:not(.guide-page) header.top>.nav-actions{display:none!important}#av-site-header>.wrap.nav>.brand,#av-site-header .av-brand-logo,#av-site-header .av-brand-tagline,#av-site-header .av-brand-copy{display:none!important}}
@media(max-width:820px){html.av-mobile-approved body:not(.guide-page) header.top>#menu{position:absolute!important;display:none;left:12px!important;right:12px!important;top:92px!important;width:auto!important;z-index:1000!important}html.av-mobile-approved body:not(.guide-page) header.top>#menu.open{display:flex!important}}


@media(max-width:820px){
#av-footer-languages{display:none}
@media(max-width:820px){#av-footer-languages{display:block!important;width:calc(100% - 28px)!important;margin:16px auto 78px!important;padding:14px 10px 13px!important;border:1px solid rgba(231,198,106,.48)!important;border-radius:16px!important;background:linear-gradient(145deg,#0b130d,#030604)!important;text-align:center!important}#av-footer-languages>strong{display:block!important;margin:0 0 10px!important;color:#f1d477!important;font:900 10px/1.2 Inter,system-ui,sans-serif!important;letter-spacing:.13em!important}#av-footer-languages nav{display:flex!important;align-items:center!important;justify-content:center!important;gap:7px!important}#av-footer-languages nav a{display:block!important;flex:0 0 34px!important;width:34px!important;height:34px!important;padding:4px!important;border:1px solid rgba(231,198,106,.42)!important;border-radius:50%!important;background:#060a07!important;overflow:hidden!important;box-sizing:border-box!important}#av-footer-languages nav img{display:block!important;width:24px!important;height:24px!important;border-radius:50%!important;object-fit:cover!important}#av-footer-languages nav span{display:none!important}
#av-footer-chat-premium{display:flex!important;width:calc(100% - 28px)!important;min-height:66px!important;margin:-62px auto 78px!important;padding:9px 12px!important;align-items:center!important;gap:10px!important;border:1px solid rgba(238,201,92,.72)!important;border-radius:18px!important;background:radial-gradient(circle at 12% 50%,rgba(57,255,20,.13),transparent 28%),linear-gradient(145deg,#071109,#020403)!important;box-shadow:0 12px 30px rgba(0,0,0,.4),inset 0 0 20px rgba(57,255,20,.035)!important;color:#fff!important;text-align:left!important}
#av-footer-chat-premium .avfc-live{width:11px!important;height:11px!important;flex:0 0 11px!important;border-radius:50%!important;background:#39ff14!important;box-shadow:0 0 12px #39ff14!important}
#av-footer-chat-premium>span:nth-child(2){display:grid!important;gap:2px!important;flex:1!important}
#av-footer-chat-premium strong{font:800 15px/1.1 Georgia,serif!important;letter-spacing:.055em!important;color:#f4d77a!important}
#av-footer-chat-premium small{font:700 9px/1.2 Inter,system-ui,sans-serif!important;letter-spacing:.11em!important;color:#e7ece8!important}
#av-footer-chat-premium>b{display:grid!important;place-items:center!important;width:34px!important;height:34px!important;border:1px solid rgba(238,201,92,.7)!important;border-radius:50%!important;color:#f4d77a!important;font-size:20px!important}
.av-home-paybar{display:block!important;padding:14px!important}.av-home-paybar-inner{flex-direction:column!important;align-items:stretch!important;box-sizing:border-box!important;max-width:100%!important;overflow:hidden!important}.av-home-paybar-inner>a{width:100%!important;white-space:normal!important;text-align:center!important;box-sizing:border-box!important}
html.av-ultra-home-production body:not(.guide-page) main#top{display:block!important;width:100%!important;max-width:100%!important;min-height:0!important;margin:0!important;padding:0!important;overflow:visible!important}
html.av-ultra-home-production body:not(.guide-page) main#top>*:not(#av-mobile-approved-home):not(#astrovip-hero):not(#av-home-payment-cta):not(#studii-de-caz-home):not(#astrovip-puncte-mijlocii):not(#av-services-slider):not(#cine-analizeaza-harta):not(#av-home-reviews):not(#av-ultra-crystal):not(#av-home-example):not(#av-explore-home):not(#intrebari-frecvente):not(#contact):not(#av-three-profile-entry):not(style):not(script){display:none!important;margin:0!important;padding:0!important;min-height:0!important;height:0!important;overflow:hidden!important}
html.av-ultra-home-production body:not(.guide-page) main#top>#av-mobile-approved-home{display:block!important;height:auto!important;min-height:0!important;margin:0!important;padding:0!important}
}
@media(min-width:821px) and (max-width:980px){.av-home-paybar-inner{align-items:flex-start;flex-direction:column}.av-home-paybar-inner>a{width:100%}}

/* av-header-polish-worker-20261023 */
@media(max-width:820px){
html.av-mobile-approved body:not(.guide-page) #av-site-header.top{height:60px!important;min-height:60px!important;background:#020403!important;border-bottom:1px solid rgba(236,205,112,.18)!important;box-shadow:0 8px 22px rgba(0,0,0,.34)!important}
}
</style><link rel="stylesheet" href="/assets/home-injected-bundle-20270101-2.css?v=20270101e5"><script src="/assets/home-approved-header-20261012.js?v=20261216-active-only" defer></script>`;

export default {
  async fetch(request,env,ctx){
    const url=new URL(request.url);
    // Consolidate daily-horoscope aliases into the established canonical pages.
    const dailyAlias=/^\/horoscop-zilnic(?:\/([^/]+))?\/?$/.exec(url.pathname);
    if(dailyAlias&&(request.method==='GET'||request.method==='HEAD')){
      const target='/horoscop-azi/'+(dailyAlias[1]?dailyAlias[1]+'/':'');
      if(horoscopeRoute(target)){
        const location=new URL(target,url);location.search=url.search;
        return new Response(null,{status:301,headers:{Location:location.href,'Cache-Control':'public, max-age=3600'}});
      }
    }
    const dailyRoute=horoscopeRoute(url.pathname)||url.pathname==='/sitemap-core.xml';
    let sourceRequest=request;
    if(dailyRoute&&(request.method==='GET'||request.method==='HEAD')){
      const headers=new Headers(request.headers);
      headers.delete('if-none-match'); headers.delete('if-modified-since');
      sourceRequest=new Request(request,{headers});
    }
    const response=await baseWorker.fetch(sourceRequest,env,ctx);
    if(dailyRoute&&request.method==='GET'&&response.status===200){
      return horoscopeResponse(response,url.pathname);
    }
    const type=response.headers.get('content-type')||'';
    if(response.ok&&type.includes('text/html')&&(url.pathname==='/'||url.pathname==='')){
      let mobileHomeSeen=false;
      let desktopHeroSeen=false;

      const rewritten=new HTMLRewriter()
        .on('html',{element(el){el.setAttribute('class',`${el.getAttribute('class')||''} av-ultra-home-production av-cardless-home av-premium-v11`)}})
        .on('#av-mobile-approved-home',{element(el){
          if(mobileHomeSeen){el.remove();return;}
          mobileHomeSeen=true;
        }})
        .on('section.av-pro-hero',{element(el){
          if(desktopHeroSeen){el.remove();return;}
          desktopHeroSeen=true;
          if(!mobileHomeSeen){
            el.before(mobileHomePayment,{html:true});
            mobileHomeSeen=true;
          }

        }})
        .on('section.av-horoscop-teaser',{element(el){el.after(PLANETARY_HOURS_TEASER+PLANETARY_MOVEMENTS_STRIP,{html:true})}})
        .on('#studii-de-caz-home',{element(el){
          el.setAttribute('data-av-slider-shell','v8');
          el.append(CASE_NAV_V8,{html:true});
        }})
        .on('#astrovip-footer .avf-shell',{element(el){el.append(PAYMENT_CTA,{html:true})}})
        .on('head',{element(el){el.append(HOMEPAGE_CRITICAL+BRAND_HEADING_STYLE+PAYMENT_FOOTER_STYLE,{html:true})}})
        .on('body',{element(el){el.append('<script src="/assets/page-overrides-runtime.js?v=20261019-ssr3" defer></script><script id="av-idle-astronomy-loader">(()=>{let done=false;const load=()=>{if(done)return;done=true;const a=document.createElement("script");a.src="/assets/vendor/astronomy-engine-2.1.19.min.js";a.onload=()=>{const b=document.createElement("script");b.src="/assets/home-planetary-strip-live.js?v=20270101-motion-budget";document.body.appendChild(b)};document.body.appendChild(a)};const idle=()=>{if("requestIdleCallback" in window)requestIdleCallback(load,{timeout:2000});else setTimeout(load,1200)};if(document.readyState==="complete")idle();else addEventListener("load",idle,{once:true});["pointerdown","keydown","scroll","touchstart"].forEach(ev=>addEventListener(ev,load,{once:true,passive:true}))})();</script>'+PLANETARY_HOURS_SCRIPT,{html:true})}})
        .on('script[src^="/assets/ux-refresh-20261008.js"]',{element(el){el.setAttribute('src','/assets/ux-refresh-20261008.js?v=20261215-menu-compact')}})
        .on('link[rel="stylesheet"][href^="/assets/ux-refresh-20261008.css"]',{element(el){el.remove()}})
        .on('section.av-pro-hero .av-pro-visual picture source[media="(max-width:760px)"]',{element(el){el.remove()}})
        .on('section.av-pro-hero .av-pro-visual picture source[media="(min-width:761px)"]',{element(el){el.setAttribute('media','(min-width:821px)')}})
        .on('section.av-pro-hero .av-pro-visual picture img',{element(el){el.setAttribute('src','data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==')}})
        .on('script[src^="/assets/home-ultra-production-20261010-v4.js"]',{element(el){el.remove()}})
        .on('script[src^="/assets/page-editor-runtime.js"]',{element(el){el.remove()}})
        .on('link[rel="preload"][as="image"]',{element(el){const href=el.getAttribute('href')||'';if(href.includes('astrovip-hero-premium-mobile-20261001.webp'))el.setAttribute('media','(max-width:820px)');if(href.includes('astrovip-hero-desktop-final-20261002.avif'))el.setAttribute('media','(min-width:821px)')}})
        .on('script[src^="/assets/home-ultra-production-20261010-v5-fix.js"]',{element(el){el.remove()}})
        .transform(response);
      // A second pass also sees the mobile/desktop cards inserted above.
      const snapshot=planetaryHoursSnapshot();
      if(!snapshot)return rewritten;
      const initial=new HTMLRewriter();
      for(const prefix of ['avPh','avmPh']){
        for(const [key,value] of Object.entries({Glyph:snapshot.glyph,Planet:snapshot.planet,Range:snapshot.range,Next:snapshot.next,Countdown:snapshot.count})){
          initial.on('#'+prefix+key,{element(el){el.setInnerContent(value)}});
        }
      }
      const rendered=initial.transform(rewritten);
      const headers=new Headers(rendered.headers);
      // Do not serve an hour from an earlier cached HTML response.
      headers.set('Cache-Control','no-store');
      headers.delete('ETag');headers.delete('Last-Modified');headers.delete('Content-Length');
      return new Response(rendered.body,{status:rendered.status,headers});
    }
    return response;
  }
};

