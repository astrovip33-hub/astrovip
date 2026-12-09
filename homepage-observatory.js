// Mobile homepage concept: only the hero changes; existing navigation remains live.
const picture = '/assets/astrovip-hero-no-baked-buttons-20261111-optimized.webp?v=20261112-hero-identic';
const links = [
  ['♃', 'Carieră', '/booking/'], ['♡', 'Dragoste', '/sinastrie/'], ['◇', 'Afaceri', '/booking/'],
  ['◎', 'Relocare', '/astrocartografie-local-space/'], ['◷', 'Timing', '/booking/']
];
const ticks = Array.from({length:72}, (_, i) =>
  `<path d="M195 38v${i%6 ? 4 : 9}" transform="rotate(${i*5} 195 157)" opacity="${i%6 ? '.50' : '.85'}"/>`
).join('');
const stars = Array.from({length:66}, (_,i) => {
  const x = 12+(i*101)%366, y = 12+(i*i*23+i*17)%291;
  return `<circle cx="${x}" cy="${y}" r="${i%9 ? '.51' : '1.05'}" opacity="${i%3 ? '.48' : '.76'}"/>`;
}).join('');
export const OBSERVATORY_HTML = `<div id="av-observatory-mobile" data-design="observator-safir-v1">
  <p class="avobs-kicker">Observatorul AstroVip</p>
  <div class="avobs-sky">
    <svg viewBox="0 0 390 315" aria-hidden="true" focusable="false">
      <g fill="#c6dfff">${stars}</g>
      <g fill="none" stroke="#d7ae6e" stroke-width="1">
        <circle cx="195" cy="157" r="135" opacity=".23"/><circle cx="195" cy="157" r="126" opacity=".76"/>
        <circle cx="195" cy="157" r="119" opacity=".45"/><circle cx="195" cy="157" r="106" opacity=".55"/>
        <circle cx="195" cy="157" r="82" opacity=".38"/>${ticks}
        <path d="M44 93h10m-5-5v10m281-12h10m-5-5v10M62 233h10m-5-5v10m253-7h10m-5-5v10" opacity=".85"/>
      </g>
    </svg>
    <div class="avobs-portrait"><img src="${picture}" width="1536" height="609" alt="Cătălin Smaranda, AstroVip" fetchpriority="high" decoding="async"></div>
  </div>
  <p class="avobs-byline">Cătălin Smaranda</p>
  <h2 class="avobs-title">Timing-ul <span>contează.</span></h2>
  <p class="avobs-subtitle">Analiza mea. Deciziile tale.</p>
  <a class="avobs-cta" href="#av-observatory-services">Alege analiza ta</a>
  <div id="av-observatory-services">
    <h3>Consultații AstroVip</h3>
    <p>Astrologie și numerologie, în funcție de ce cauți.</p>
    <nav aria-label="Analize AstroVip" class="avobs-grid">
      ${links.map(([icon,name,url])=>`<a href="${url}"><span aria-hidden="true">${icon}</span>${name}</a>`).join('')}
    </nav>
  </div>
</div>`;
export const OBSERVATORY_STYLE = `<style id="av-observatory-style">
#astrovip-hero #av-observatory-mobile{display:none!important}
@media(max-width:820px){
html body:not(.guide-page) main#top #astrovip-hero .av-clean-hero-media{display:none!important}
html body:not(.guide-page) main#top #astrovip-hero #av-observatory-mobile{display:block!important;isolation:isolate;position:relative;box-sizing:border-box;width:100%;margin:0 auto;text-align:center;padding:24px 24px 26px;color:#faf0de;background:radial-gradient(ellipse 75% 37% at 50% 24%,#173f75 0%,transparent 100%),linear-gradient(180deg,#081a37,#040d20 58%,#07142a);font-family:system-ui,sans-serif}
#av-observatory-mobile *{box-sizing:border-box}
#av-observatory-mobile .avobs-kicker,#av-observatory-mobile .avobs-byline{position:relative;z-index:1;margin:0;color:#efd39c;font-size:11px;font-weight:750;line-height:1.55;letter-spacing:.23em;text-transform:uppercase}
#av-observatory-mobile .avobs-sky{position:relative;aspect-ratio:390/315;width:min(calc(100% + 48px),460px);margin:2px auto -23px;left:50%;transform:translateX(-50%)}
#av-observatory-mobile .avobs-sky>svg{position:absolute;inset:0;width:100%;height:100%}
#av-observatory-mobile .avobs-portrait{position:absolute;inset:0;overflow:hidden;-webkit-mask-image:radial-gradient(ellipse 38% 49% at 51% 53%,black 76%,transparent 100%);mask-image:radial-gradient(ellipse 38% 49% at 51% 53%,black 76%,transparent 100%)}
#av-observatory-mobile .avobs-portrait img{display:block;position:absolute;left:-99.5%;top:7%;width:203%;max-width:none;height:auto}
#av-observatory-mobile .avobs-title{position:relative;margin:8px 0 0;color:#fbf2df;font:400 clamp(44px,14vw,66px)/.93 Georgia,serif;letter-spacing:-.025em;text-transform:none;text-shadow:none}
#av-observatory-mobile .avobs-title span{display:block;color:#edca89;font-size:1.12em;margin-top:3px}
#av-observatory-mobile .avobs-subtitle{margin:18px 0 0;color:#d9e8fb;font-size:15px;line-height:1.55}
#av-observatory-mobile .avobs-cta{display:inline-flex;align-items:center;justify-content:center;min-height:49px;min-width:min(240px,100%);margin-top:22px;padding:8px 20px;border:1px solid #deb779;border-radius:12px;box-shadow:inset 0 0 0 3px #f4d396,inset 0 0 0 4px #a37a49;background:linear-gradient(150deg,#fff0ca,#e7c482 56%,#b98042);color:#14223a;font-size:15px;font-weight:800;text-decoration:none}
#av-observatory-services{max-width:520px;margin:36px auto 0;padding-top:22px;border-top:1px solid #a0885b65;text-align:left;scroll-margin-top:94px}
#av-observatory-services h3{margin:0;color:#f6ead3;font:400 27px/1.26 Georgia,serif;text-transform:none}
#av-observatory-services p{margin:8px 0 17px;color:#d3e2f5;font-size:14px;line-height:1.5}
#av-observatory-mobile .avobs-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
#av-observatory-mobile .avobs-grid a{display:flex;align-items:center;gap:8px;min-height:52px;padding:6px 11px;background:linear-gradient(137deg,#244262,#0d1d39 55%,#1b1837);border:1px solid #698bb7;border-radius:13px 3px 13px 3px;color:#faf1e0;font-size:14px;font-weight:720;text-decoration:none}
#av-observatory-mobile .avobs-grid a:last-child{grid-column:1/-1}
#av-observatory-mobile .avobs-grid span{color:#eccb8e;font-size:20px;line-height:1}
#av-observatory-mobile a:focus-visible{outline:2px solid #fff3ae;outline-offset:3px}
html body:not(.guide-page) #av-ultra-crystal .crgrid>.crystal:nth-child(n+2):nth-child(-n+6){display:none!important}
}
</style>`;
