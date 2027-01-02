/* Keep footer actions independent of the mobile header's legacy footer tools. */
(() => {
  'use strict';

  /* Approved 2026-10-31: use the hamburger gold→cyan gradient on every yellow card surface down to the footer. */
  if (!document.getElementById('av-yellow-cards-gold-blue-css')) {
    const yellowCardsCss = document.createElement('link');
    yellowCardsCss.id = 'av-yellow-cards-gold-blue-css';
    yellowCardsCss.rel = 'stylesheet';
    yellowCardsCss.href = '/assets/yellow-cards-gold-blue-20261031.css?v=20261031-live2';
    document.head.appendChild(yellowCardsCss);
  }
  if (!document.getElementById('av-all-yellow-card-surfaces-js')) {
    const yellowCardsJs = document.createElement('script');
    yellowCardsJs.id = 'av-all-yellow-card-surfaces-js';
    yellowCardsJs.src = '/assets/all-yellow-card-surfaces-20261031.js?v=20270101-batched-gradient';
    yellowCardsJs.defer = true;
    document.head.appendChild(yellowCardsJs);
  }

  const footer = document.getElementById('astrovip-footer');
  if (!footer?.classList.contains('avf-footer')) return;

  /* Approved 2026-10-26: activate the scoped L7X Header + Hero layer on the live homepage only. */
  if (!document.getElementById('av-l7x-live-css')) {
    const l7x = document.createElement('link');
    l7x.id = 'av-l7x-live-css';
    l7x.rel = 'stylesheet';
    const currentHeaderPath = location.pathname === '/' || /^\/oferte\/?$/.test(location.pathname);
    l7x.href = currentHeaderPath ? '/assets/homepage-l7x-current-20261216.css' : '/assets/homepage-l7x-preview.css?v=20261026-live1';
    document.head.appendChild(l7x);
  }
  if (!document.body.classList.contains('av-l7x-preview')) document.body.classList.add('av-l7x-preview');

  /* 2026-11-01: real Contact destination for the mobile menu. */
  const menuContact = document.querySelector('#menu a[href="#contact"]');
  if (menuContact) {
    menuContact.classList.add('av-menu-contact-link');
    menuContact.setAttribute('aria-label', 'Contact AstroVip — telefon, WhatsApp, email și adresă');
  }

  if (!document.getElementById('av-contact-hub-css')) {
    const style = document.createElement('style');
    style.id = 'av-contact-hub-css';
    style.textContent = `
      .av-contact-hub{scroll-margin-top:76px;padding:28px 16px;background:#03080e;border-top:1px solid rgba(105,196,239,.18);border-bottom:1px solid rgba(232,207,146,.2)}
      .av-contact-hub__inner{width:min(760px,100%);margin:auto;padding:22px;border:1px solid rgba(105,196,239,.42);border-radius:20px;background:radial-gradient(circle at 90% 0,rgba(105,196,239,.13),transparent 42%),linear-gradient(145deg,#0b1b2f,#07101d 72%,#050b13);box-shadow:0 16px 42px rgba(0,0,0,.38),inset 0 0 0 1px rgba(232,207,146,.06)}
      .av-contact-hub__kicker{margin:0 0 6px;color:#e8cf92;font:900 10px/1.2 Inter,system-ui,sans-serif;letter-spacing:.16em}
      .av-contact-hub h2{margin:0;color:#fff3d1;font:700 clamp(25px,5vw,34px)/1.08 Georgia,serif}
      .av-contact-hub__lead{margin:8px 0 16px;color:#c8d5df;font:600 14px/1.5 Inter,system-ui,sans-serif}
      .av-contact-hub__actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
      .av-contact-hub__actions a{display:flex;align-items:center;justify-content:center;min-height:48px;padding:10px 12px;border:1px solid rgba(105,196,239,.34);border-radius:12px;background:rgba(250,247,241,.035);color:#eef8ff;text-decoration:none;text-align:center;font:850 13px/1.25 Inter,system-ui,sans-serif;transition:transform .18s ease,border-color .18s ease,background .18s ease}
      .av-contact-hub__actions a:hover,.av-contact-hub__actions a:focus-visible{transform:translateY(-1px);border-color:#e8cf92;background:rgba(232,207,146,.07)}
      .av-contact-hub__actions a.av-contact-primary{background:linear-gradient(100deg,#f0d996,#d7bc82 52%,#8ec9e9);color:#071522;border-color:transparent}
      .av-contact-hub__meta{margin:14px 0 0;color:#9fb1c0;font:700 11px/1.45 Inter,system-ui,sans-serif;text-align:center}
      #menu .av-menu-contact-link{position:relative;font-weight:900!important;color:#f4df9c!important}
      #menu .av-menu-contact-link::after{content:'  ·  TEL · WA · EMAIL';font-size:.7em;letter-spacing:.04em;color:#7fd2ff}
      @media(max-width:820px){
        .av-contact-hub{padding:20px 12px}
        .av-contact-hub__inner{padding:17px;border-radius:17px}
        .av-contact-hub__actions{grid-template-columns:1fr}
        .av-contact-hub__actions a{min-height:46px;font-size:13px}
        #menu .av-menu-contact-link{border-color:rgba(105,196,239,.36)!important;background:linear-gradient(90deg,rgba(232,207,146,.07),rgba(105,196,239,.07))!important}
      }
      @media(prefers-reduced-motion:reduce){.av-contact-hub__actions a{transition:none}}
    `;
    document.head.appendChild(style);
  }

  if (!document.getElementById('contact')) {
    const contact = document.createElement('section');
    contact.id = 'contact';
    contact.className = 'av-contact-hub';
    contact.setAttribute('aria-labelledby', 'av-contact-title');
    contact.innerHTML = `
      <div class="av-contact-hub__inner">
        <p class="av-contact-hub__kicker">CONTACT ASTROVIP</p>
        <h2 id="av-contact-title">Contact direct</h2>
        <p class="av-contact-hub__lead">Alege metoda cea mai comodă pentru programări, întrebări sau detalii despre serviciile AstroVip.</p>
        <div class="av-contact-hub__actions">
          <a class="av-contact-primary" href="tel:+40722128220" aria-label="Sună AstroVip la 0722 128 220">Telefon · 0722 128 220</a>
          <a href="https://wa.me/40722128220" target="_blank" rel="noopener noreferrer" aria-label="Scrie AstroVip pe WhatsApp">WhatsApp · mesaj direct</a>
          <a href="mailto:contact@astrovip.ro" aria-label="Trimite email către contact@astrovip.ro">contact@astrovip.ro</a>
          <a href="https://www.google.com/maps?cid=15612666586801751925" target="_blank" rel="noopener noreferrer" aria-label="Deschide locația AstroVip în Google Maps">Bulevardul Unirii 33 · București</a>
        </div>
        <p class="av-contact-hub__meta">Luni–Vineri · 10:00–17:00 · consultații online și în București, cu programare</p>
      </div>`;
    footer.parentNode.insertBefore(contact, footer);
  }


  footer.querySelector('[data-avf-chat]')?.addEventListener('click', () => {
    const launcher = document.querySelector('#av-site-header .avchat-launcher, .avchat-launcher');
    if (launcher) launcher.click();
    else window.location.assign('/intrebare-gratuita/');
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      document.body.classList.toggle('av-footer-visible', entries.some(entry => entry.isIntersecting));
    }).observe(footer);
  }
})();

/* AstroVip | Axele Romei, Koch — bandă compactă la baza footerului */
(() => {
  'use strict';
  const footer = document.getElementById('astrovip-footer');
  if (!footer || document.getElementById('av-rome-axes')) return;
  const root = document.createElement('div');
  root.id = 'av-rome-axes';
  root.setAttribute('role','region');
  root.setAttribute('aria-label','Axele astrologice în timp real pentru Roma, Italia, sistem Koch');
  root.title = 'Zodiac tropical · Roma 41.9028° N, 12.4964° E · Koch · actualizare la 15 secunde';
  root.innerHTML = '<div class="avra-header"><div class="avra-label"><span class="avra-city">ROMA · ITALIA <small>KOCH</small></span><time class="avra-clock" aria-label="Data și ora locală în Roma"></time></div><button class="avra-pause" type="button" aria-label="Oprește rularea axelor" aria-pressed="false">Ⅱ</button></div><div class="avra-window" tabindex="0" aria-label="Perechi de case Koch"><div class="avra-track"><div class="avra-run" role="list"><span class="avra-state" role="listitem">Se calculează axele…</span></div><div class="avra-run" aria-hidden="true"></div></div></div>';
  (footer.querySelector('.avf-shell') || footer).append(root);
  // Keep the existing legal links last in the footer, after the ticker and contact details.
  const assurance = footer.querySelector('.avf-assurance');
  if (assurance) {
    assurance.id = 'av-footer-legal-compact';
    footer.append(assurance);
  }
  const css = document.createElement('style');
  css.id = 'av-rome-axes-css';
  css.textContent = `
/* Compact legal badges — Pearl Sapphire / 24K, same geometry on both cards. */
#astrovip-footer #av-footer-legal-compact{box-sizing:border-box!important;display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;align-items:stretch!important;gap:8px!important;width:calc(100% - 24px)!important;max-width:276px!important;margin:7px auto 4px!important;padding:0!important;background:transparent!important;border:0!important;box-shadow:none!important}
#astrovip-footer #av-footer-legal-compact .avf-assurance-card{box-sizing:border-box!important;display:block!important;min-width:0!important;width:100%!important;height:auto!important;min-height:0!important;margin:0!important;padding:0!important;background:transparent!important;border:0!important;border-radius:8px!important;box-shadow:none!important;transform:none!important;overflow:visible!important}
#astrovip-footer #av-footer-legal-compact .avf-assurance-card::before,#astrovip-footer #av-footer-legal-compact .avf-assurance-card::after{display:none!important;content:none!important}
#astrovip-footer #av-footer-legal-compact .avf-assurance-image{box-sizing:border-box!important;display:flex!important;position:relative!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:2px!important;width:100%!important;height:52px!important;min-height:52px!important;max-height:52px!important;aspect-ratio:auto!important;margin:0!important;padding:2px 4px!important;border:1px solid transparent!important;border-radius:8px!important;background:linear-gradient(180deg,#faf7f1 0%,#faf7f1 62%,#eff6ff 100%) padding-box,linear-gradient(135deg,#fff7cd 0%,#c08c32 24%,#fff0af 44%,#9f6b25 68%,#f5cb6c 88%,#fff8dc 100%) border-box!important;box-shadow:inset 0 0 0 1px #faf7f1,0 2px 6px #0003,0 0 4px #d4ae5e30!important;transform:none!important;overflow:hidden!important;text-decoration:none!important}
#astrovip-footer #av-footer-legal-compact .avf-assurance-image::after{content:""!important;display:block!important;position:absolute!important;pointer-events:none!important;bottom:1px!important;left:15%!important;right:15%!important;height:1px!important;background:linear-gradient(90deg,transparent,#76b5e9 30%,#22528b 50%,#76b5e9 70%,transparent)!important;opacity:.85!important}
#astrovip-footer #av-footer-legal-compact .avf-assurance-image img{display:block!important;width:100%!important;height:30px!important;max-width:120px!important;max-height:30px!important;flex:0 0 30px!important;object-fit:contain!important;margin:0!important;padding:0!important;border:0!important;background:#faf7f1!important;border-radius:4px!important;box-shadow:none!important;transform:none!important}
#astrovip-footer #av-footer-legal-compact .avf-assurance-desktop-label{display:block!important;color:#073374!important;font:800 12px/1.1 Inter,system-ui,sans-serif!important;letter-spacing:.015em!important;text-shadow:0 0 1px #8acbff99,0 0 4px #57bfff4d!important;text-align:center!important;white-space:normal!important;margin:0!important;padding:0!important}
#astrovip-footer #av-footer-legal-compact .avf-assurance-image:focus-visible{outline:2px solid #ffca42!important;outline-offset:3px!important}
@media(hover:hover) and (pointer:fine){#astrovip-footer #av-footer-legal-compact .avf-assurance-image:hover{box-shadow:inset 0 0 0 1px #faf7f1,0 2px 6px #0005,0 0 7px #f4c96865!important;border-color:transparent!important}}
#av-rome-axes{display:grid;grid-template-columns:minmax(0,1fr);gap:5px;box-sizing:border-box;width:100%;min-width:0;max-width:100%;margin:8px 0 0!important;padding:0!important;height:auto!important;min-height:0!important;max-height:none!important;background:transparent!important;border:0!important;border-radius:0!important;overflow:visible!important;color:#f4f8ff;font:700 13px/1.2 Inter,system-ui,sans-serif}
#av-rome-axes .avra-header{display:grid;grid-template-columns:minmax(0,1fr) 44px;gap:6px;align-items:stretch;min-width:0}
#av-rome-axes .avra-label{display:flex;align-items:center;justify-content:center;gap:3px 14px;flex-wrap:wrap;box-sizing:border-box;min-width:0;min-height:38px;white-space:nowrap;color:yellow!important;font-size:12px;font-weight:850;letter-spacing:.065em;text-align:center;padding:5px 10px;border:1px solid #d5b558;border-radius:9px;background:linear-gradient(110deg,#102b47,#071525);box-shadow:inset 0 1px 0 #f4deb029}
#av-rome-axes .avra-city{display:inline-flex;align-items:center;gap:8px;white-space:nowrap}
#av-rome-axes .avra-clock{display:inline-flex;align-items:center;gap:8px;white-space:nowrap;font-variant-numeric:tabular-nums;letter-spacing:.025em;color:#ecf7ff!important;font-size:12px;line-height:1.2}
#av-rome-axes .avra-clock b{color:yellow!important;font-size:13px;font-weight:850}
#av-rome-axes .avra-label small{color:#92d9ff!important;font-size:10px;letter-spacing:.12em;border-left:1px solid #d5b55877;padding-left:9px}
#av-rome-axes .avra-window{box-sizing:border-box;width:100%;max-width:100%;min-width:0;overflow:hidden;position:relative;padding:4px 0;border:1px solid #d5b558!important;border-radius:9px!important;background:linear-gradient(100deg,#071525,#102b47 50%,#071525)!important}
#av-rome-axes .avra-track{display:flex;width:max-content;will-change:transform}
#av-rome-axes[data-ready="1"] .avra-track{animation:avRomeAxesScroll 36s linear infinite;animation-play-state:running}
#av-rome-axes .avra-run{display:flex;flex:none;align-items:center;white-space:nowrap}
#av-rome-axes .avra-pair{display:inline-flex;align-items:center;gap:7px;min-height:28px;padding:0 12px;border-right:1px solid #d5b55855;font-variant-numeric:tabular-nums}
#av-rome-axes .avra-pair b{color:yellow!important;font-weight:850}
#av-rome-axes .avra-pos{color:#ecf7ff!important}
#av-rome-axes .avra-sep{color:#8edbff!important}
#av-rome-axes .avra-state{padding:0 12px;color:#c1d9ec}
#av-rome-axes .avra-pause{box-sizing:border-box;width:44px;min-width:44px;min-height:44px;height:100%;display:grid;place-items:center;margin:0;padding:0;border:1px solid #d5b558;border-radius:9px;background:linear-gradient(145deg,#24486d,#0a192d);color:yellow!important;font:800 18px/1 system-ui;cursor:pointer}#av-rome-axes .avra-pause:focus-visible{outline:2px solid #92d9ff;outline-offset:2px}
#av-rome-axes[data-ready="1"][data-paused="1"] .avra-track{animation-play-state:paused}
@keyframes avRomeAxesScroll{to{transform:translateX(-50%)}}
@media(max-width:600px){#av-rome-axes{gap:4px;margin-top:6px!important;font-size:12px}#av-rome-axes .avra-label{font-size:11px;padding:4px 6px;gap:3px 8px}#av-rome-axes .avra-clock{font-size:11px;gap:5px}#av-rome-axes .avra-clock b{font-size:12px}#av-rome-axes .avra-city{gap:5px}#av-rome-axes .avra-label small{font-size:9px}#av-rome-axes .avra-pair{gap:5px;padding:0 9px}}
@media(prefers-reduced-motion:reduce){#av-rome-axes[data-ready="1"] .avra-track{animation:none;will-change:auto}#av-rome-axes .avra-window{overflow-x:auto}#av-rome-axes .avra-header{grid-template-columns:minmax(0,1fr)}#av-rome-axes .avra-run[aria-hidden="true"],#av-rome-axes .avra-pause{display:none}}
`;
  document.head.append(css);
  const track=root.querySelector('.avra-track'),runs=root.querySelectorAll('.avra-run'),button=root.querySelector('.avra-pause');
  button.addEventListener('click',() => {
    const paused=root.dataset.paused!=='1';
    root.dataset.paused=paused?'1':'0';
    button.setAttribute('aria-pressed',String(paused));
    button.setAttribute('aria-label',paused?'Pornește rularea axelor':'Oprește rularea axelor');
    button.textContent=paused?'▶':'Ⅱ';
  });
  const signs=['Berbec','Taur','Gemeni','Rac','Leu','Fecioară','Balanță','Scorpion','Săgetător','Capricorn','Vărsător','Pești'];
  const glyphs=['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'];
  const pairLabels=['1/7 · ASC/DSC','2/8','3/9','4/10 · IC/MC','5/11','6/12'];
  const format=lon=>{
    const mins=((Math.round(lon*60)%21600)+21600)%21600;
    const sign=Math.floor(mins/1800), within=mins%1800;
    return String(Math.floor(within/60)).padStart(2,'0')+'°'+String(within%60).padStart(2,'0')+'′ '+glyphs[sign]+' '+signs[sign];
  };
  const clock=root.querySelector('.avra-clock');
  const romeDate=new Intl.DateTimeFormat('ro-RO',{timeZone:'Europe/Rome',day:'2-digit',month:'2-digit',year:'numeric'});
  const romeTime=new Intl.DateTimeFormat('ro-RO',{timeZone:'Europe/Rome',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
  const clockDate=document.createElement('span'),clockTime=document.createElement('b');
  clock.append(clockDate,clockTime);
  function updateClock(){
    const now=new Date();
    clockDate.textContent=romeDate.format(now);
    clockTime.textContent=romeTime.format(now);
    clock.dateTime=now.toISOString();
  }
  updateClock();
  let timer=0,clockTimer=0,visible=false,started=false,ready=false;
  const unavailable=()=>{
    const state=document.createElement('span');
    state.className='avra-state';state.setAttribute('role','listitem');
    state.textContent='Axele nu sunt disponibile momentan.';
    runs[0].replaceChildren(state);runs[1].replaceChildren();root.dataset.ready='0';
  };
  const render=()=>{
    if(!ready||document.hidden||!visible)return;
    try{
      const data=window.AstroVipKoch.calculate(new Date(),41.9028,12.4964);
      const html=pairLabels.map((label,i)=>'<span class="avra-pair" role="listitem"><b>'+label+'</b><span class="avra-pos">'+format(data.cusps[i+1])+'</span><span class="avra-sep">/</span><span class="avra-pos">'+format(data.cusps[i+7])+'</span></span>').join('');
      runs.forEach(run=>{if(run.innerHTML!==html)run.innerHTML=html});
      root.dataset.ready='1';
    }catch(error){unavailable()}
  };
  const load=(path,check)=>new Promise((resolve,reject)=>{
    if(check())return resolve();
    const found=Array.from(document.scripts).find(s=>s.src.includes(path));
    const s=found||document.createElement('script');
    const onload=()=>check()?resolve():reject(new Error('Missing '+path));
    s.addEventListener('load',onload,{once:true});s.addEventListener('error',reject,{once:true});
    if(!found){s.src=path;s.async=true;document.head.append(s)}
    setTimeout(()=>check()?resolve():reject(new Error('Timeout '+path)),12000);
  });
  async function activate(){
    if(started)return;started=true;
    try{
      await load('/assets/vendor/astronomy-engine-2.1.19.min.js',()=>!!window.Astronomy);
      await load('/assets/koch-houses.js',()=>!!window.AstroVipKoch);
      ready=true;render();
    }catch(e){unavailable();started=false}
  }
  function sync(){
    if(timer){clearInterval(timer);timer=0}
    if(clockTimer){clearInterval(clockTimer);clockTimer=0}
    if(visible&&!document.hidden){updateClock();clockTimer=setInterval(updateClock,1000);activate();render();timer=setInterval(render,15000)}
  }
  if('IntersectionObserver' in window){
    new IntersectionObserver(entries=>{visible=entries.some(e=>e.isIntersecting);sync()},{rootMargin:'250px'}).observe(root);
  }else{visible=true;sync()}
  document.addEventListener('visibilitychange',sync);
})();
