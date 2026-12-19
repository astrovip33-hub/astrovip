// Shared, CSS-only card surfaces for the Romanian AstroVip homepage.
// Inline delivery avoids another render-blocking request and JavaScript effects.
const scope = 'html.av-ultra-home-production.av-future-cards body:not(.guide-page)';
const cards = `${scope} :is(
  #av-ultra-crystal .crystal,
  .av-ref-service-cards > a,
  .avc-card,
  .freeq-home-card,
  .av-checkout-card,
  main .card.reveal,
  .av-offer,
  .trust-commerce-card,
  .trust-icon-only,
  .av-expert-shell,
  .avgr-shell,
  #forum-astrovip-home .av-work-community-preview > :where(article),
  #av-hero-timing-card,
  #av-home-payment-cta .av-home-paybar-inner,
  #astrovip-footer .avf-column,
  #astrovip-footer .avf-social,
  #astrovip-footer .avf-forum,
  #astrovip-footer .avf-assurance-card
)`;

export const FUTURE_CARDS_STYLE = `<style id="av-future-cards-20261209" data-design="aurora-facet-v2.2">
${cards} {
  box-sizing: border-box !important;
  position: relative !important;
  isolation: isolate;
  min-width: 0 !important;
  border: 1px solid transparent !important;
  border-radius: 26px 8px 26px 8px !important;
  background:
    linear-gradient(128deg, #d2f7ff10, transparent 34%, #b39aff0b 72%, transparent) padding-box,
    radial-gradient(ellipse at 0 0, #287fbe5c, transparent 55%) padding-box,
    radial-gradient(ellipse at 100% 100%, #683fc542, transparent 65%) padding-box,
    linear-gradient(145deg, #102747, #08172e 56%, #10152f) padding-box,
    linear-gradient(125deg, #d5faffc7, #65d8ff91 28%, #4777d84f 50%, #bb8bffc2 78%, #f0d7a196) border-box !important;
  box-shadow: inset 0 1px 0 #e7f6ff26, inset 0 -1px 0 #0005, 0 16px 36px #01081770, 0 0 24px #579fff1c !important;
  color: #f3f8ff !important;
  transition: box-shadow .22s ease, transform .22s ease !important;
}
${cards}::before {
  content: "" !important; display: block !important; visibility: visible !important; position: absolute !important; top: 0 !important; left: 9% !important;
  right: auto !important; bottom: auto !important; width: 68% !important; height: 1px !important;
  border: 0 !important; background: linear-gradient(90deg, transparent, #bcf5ffbb, #bba8ff66, transparent) !important;
  transform: none !important; pointer-events: none !important; z-index: -1 !important;
}
${cards}::after {
  content: "" !important; display: block !important; visibility: visible !important; position: absolute !important; inset: auto 12px 12px auto !important;
  width: 24px !important; height: 24px !important; border: 0 !important;
  border-right: 1px solid #a2dcff91 !important; border-bottom: 1px solid #c9abff91 !important;
  border-radius: 0 0 8px 0 !important; background: none !important;
  transform: none !important; opacity: .8 !important; pointer-events: none !important; z-index: -1 !important;
}
${cards} :is(h2,h3,strong,b) { color: #f3f8ff !important; }
${cards} :is(p,small) { color: #c2d3ea !important; }
${cards} :is(.av-expert-kicker,.avf-forum-kicker,.av-hero-timing-rule) { color: #e8d4a3 !important; }

/* Astral tiles: larger symbols, faceted glass, quiet orbital details. */
${scope} #av-ultra-crystal .crystal {
  display: flex !important; flex-direction: column !important; align-items: flex-start !important;
  justify-content: flex-end !important; gap: 5px !important; min-height: 132px !important;
  padding: 18px !important; overflow: hidden !important; text-align: left !important;
}
${scope} #av-ultra-crystal .crystal::before {
  inset: 0 !important; width: auto !important; height: auto !important;
  background: linear-gradient(132deg, transparent 42%, #d2faff0d 42.5%, transparent 64%, #bc9aff0a 64.5%, transparent 79%) !important;
}
${scope} #av-ultra-crystal .crystal::after {
  content: "\\2197" !important; inset: 13px 13px auto auto !important;
  display: grid !important; place-items: center !important; width: 23px !important; height: 23px !important;
  border: 1px solid #b0eaff42 !important; border-radius: 7px !important; background: #d5f4ff09 !important;
  color: #b7eeff !important; font: 500 15px/1 system-ui,sans-serif !important; z-index: 0 !important;
}
${scope} #av-ultra-crystal .crystal .gem {
  position: absolute !important; top: 15px !important; left: 17px !important;
  display: grid !important; place-items: center !important; width: 38px !important; height: 38px !important;
  margin: 0 !important; padding: 0 !important; transform: none !important; border: 1px solid #9defff70 !important;
  border-radius: 12px 4px 12px 4px !important; background: linear-gradient(135deg,#83e6ff24,#555ed21c) !important;
  color: #b9f4ff !important; -webkit-text-fill-color: #b9f4ff !important;
  font: 400 26px/1 Georgia,serif !important; text-shadow: 0 0 16px #89ecff99 !important;
  box-shadow: inset 0 1px 0 #d9fbff20,0 0 22px #72dfff24 !important;
}
${scope} #av-ultra-crystal .crystal .gem::before, ${scope} #av-ultra-crystal .crystal .gem::after { content: none !important; }
${scope} #av-ultra-crystal .crystal:nth-child(3n+2) .gem {
  color: #e1c4ff !important; -webkit-text-fill-color: #e1c4ff !important; border-color: #c89bff80 !important;
  background: #ba8aff1c !important; text-shadow: 0 0 17px #b58aff99 !important;
}
${scope} #av-ultra-crystal .crystal:nth-child(3n) .gem {
  color: #f8dfaa !important; -webkit-text-fill-color: #f8dfaa !important; border-color: #f0d4a775 !important;
  background: #e8c47717 !important; text-shadow: 0 0 17px #e8c47780 !important;
}
${scope} #av-ultra-crystal .crystal strong { font: 700 14px/1.25 Inter,system-ui,sans-serif !important; letter-spacing: -.015em !important; }
${scope} #av-ultra-crystal .crystal small { font: 650 9px/1.2 Inter,system-ui,sans-serif !important; letter-spacing: .15em !important; color: #abc0e2 !important; }

/* Readable copy and clear actions inside larger homepage panels. */
${scope} .av-expert-shell { padding: clamp(20px,3vw,32px) !important; }
${scope} .av-expert-shell h2 span { color: #b8e9ff !important; }
${scope} .av-expert-shell .av-expert-name { color: #f1d8a6 !important; }
${scope} .av-expert-shell :is(.av-expert-role,.av-expert-proof) { color: #c2d3ea !important; }
${scope} .av-expert-shell .av-expert-badge {
  border: 1px solid #92bfff59 !important; border-radius: 10px 4px 10px 4px !important;
  background: linear-gradient(120deg,#3477ac24,#342b742b) !important; color: #e7f6ff !important; box-shadow: none !important;
}
${scope} .av-expert-shell .av-expert-proof a { color: #a7eaff !important; }
${scope} .av-expert-shell .av-expert-actions .cta {
  border: 1px solid #ffe6aa !important; background: linear-gradient(115deg,#fff1bd,#e8c477 58%,#d2f0ff) !important;
  color: #0c2036 !important; -webkit-text-fill-color: #0c2036 !important; text-shadow: none !important;
}
${scope} .av-expert-shell .av-expert-actions .btn2 {
  border: 1px solid #93c8ff70 !important; background: #102a49 !important;
  color: #ecf5ff !important; -webkit-text-fill-color: #ecf5ff !important; text-shadow: none !important;
}
${scope} .avgr-shell .avgr-intro h2 em { color: #b7e5ff !important; font-style: normal !important; }
${scope} #av-hero-timing-card { border-radius: 20px 5px 20px 5px !important; }
${scope} #astrovip-footer #av-home-payment-cta .av-home-paybar-inner {
  border: 1px solid #8bcfff8c !important; border-radius: 22px 6px 22px 6px !important;
  background: radial-gradient(ellipse at 0 0,#479cce40,transparent 60%),linear-gradient(145deg,#142c50,#10132f) !important;
  box-shadow: inset 0 1px 0 #e7f6ff26,0 14px 30px #01081759 !important;
}

/* Let the individual panels float; remove the previous nested gold frames. */
${scope} #astrovip-footer.avf-footer {
  border: 0 !important; border-radius: 0 !important; padding: 28px 0 18px !important;
  background: #081626 !important;
  box-shadow: none !important;
}
${scope} #astrovip-footer.avf-footer .avf-shell {
  box-sizing: border-box !important; width: min(1120px,calc(100% - 32px)) !important; max-width: 1120px !important;
  margin: 0 auto !important; padding: 0 !important; border: 0 !important; border-radius: 0 !important;
  background: transparent !important; box-shadow: none !important; overflow: visible !important;
}
${scope} #astrovip-footer.avf-footer .avf-main {
  display: grid !important; grid-template-columns: minmax(0,.9fr) minmax(0,1.15fr) !important;
  width: 100% !important; max-width: none !important; gap: 18px !important; align-items: stretch !important;
  margin: 0 auto 18px !important; padding: 0 !important; border: 0 !important; border-radius: 0 !important;
  background: transparent !important; box-shadow: none !important;
}
${scope} #astrovip-footer :is(.avf-shell,.avf-main)::before,
${scope} #astrovip-footer :is(.avf-shell,.avf-main)::after { content: none !important; display: none !important; }
${scope} #astrovip-footer :is(.avf-column,.avf-social,.avf-forum) { padding: 22px !important; overflow: hidden !important; }
${scope} #astrovip-footer .avf-column > * { position: relative; z-index: 1; }
${scope} #astrovip-footer .avf-column--booking { display: flex !important; flex-direction: column !important; }
${scope} #astrovip-footer .avf-column--booking .avf-actions { margin-top: auto !important; }
${scope} #astrovip-footer .avf-column--booking::after {
  inset: -36px -42px auto auto !important; width: 205px !important; height: 205px !important;
  border: 0 !important; border-radius: 0 !important; background: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20220%20220%22%20fill%3D%22none%22%3E%3Ccircle%20cx%3D%22110%22%20cy%3D%22110%22%20r%3D%2252%22%20stroke%3D%22%239fefff%22%20stroke-opacity%3D%22.35%22%2F%3E%3Ccircle%20cx%3D%22110%22%20cy%3D%22110%22%20r%3D%2234%22%20stroke%3D%22%23c9afff%22%20stroke-opacity%3D%22.35%22%2F%3E%3Cellipse%20cx%3D%22110%22%20cy%3D%22110%22%20rx%3D%2296%22%20ry%3D%2232%22%20transform%3D%22rotate(-35%20110%20110)%22%20stroke%3D%22%23a8f4ff%22%20stroke-opacity%3D%22.65%22%2F%3E%3Cellipse%20cx%3D%22110%22%20cy%3D%22110%22%20rx%3D%2288%22%20ry%3D%2242%22%20transform%3D%22rotate(42%20110%20110)%22%20stroke%3D%22%23ba9aff%22%20stroke-opacity%3D%22.45%22%2F%3E%3Ccircle%20cx%3D%22176%22%20cy%3D%2262%22%20r%3D%224%22%20fill%3D%22%23d0fcff%22%2F%3E%3Ccircle%20cx%3D%2264%22%20cy%3D%22144%22%20r%3D%223%22%20fill%3D%22%23f3d9a3%22%2F%3E%3Cpath%20d%3D%22M110%2072v76M72%20110h76%22%20stroke%3D%22%23a8f4ff%22%20stroke-opacity%3D%22.13%22%2F%3E%3C%2Fsvg%3E") center/contain no-repeat !important;
  opacity: .66 !important; z-index: 0 !important;
}
${scope} #astrovip-footer .avf-column h2 {
  display: flex !important; align-items: center !important; justify-content: flex-start !important; gap: 12px !important;
  margin: 0 0 18px !important; padding: 0 !important; max-width: 100% !important;
  background: none !important; color: #f4f9ff !important; -webkit-text-fill-color: #f4f9ff !important;
  font: 750 23px/1.12 Inter,system-ui,sans-serif !important; letter-spacing: -.035em !important;
  text-align: left !important; text-transform: none !important; text-shadow: none !important;
}
${scope} #astrovip-footer .avf-column h2::before, ${scope} #astrovip-footer .avf-column h2::after { content: none !important; display: none !important; }
${scope} #astrovip-footer .avf-column h2 > span[aria-hidden] {
  flex: 0 0 44px !important; display: grid !important; place-items: center !important;
  width: 44px !important; height: 44px !important; margin: 0 !important; padding: 0 !important;
  border: 1px solid #a9ddff6b !important; border-radius: 13px 4px 13px 4px !important;
  background: linear-gradient(135deg,#a4e7ff21,#9875ff26) !important;
  color: #c6f4ff !important; -webkit-text-fill-color: #c6f4ff !important;
  font: 400 30px/1 Georgia,serif !important; text-shadow: 0 0 14px #87dbff70 !important;
  box-shadow: inset 0 1px 0 #c6f4ff24,0 0 24px #69c5ff1c !important;
}
${scope} #astrovip-footer .avf-column--booking h2 > span[aria-hidden] {
  border-color: #f2d8a780 !important; color: #f9e3b4 !important; -webkit-text-fill-color: #f9e3b4 !important;
  background: linear-gradient(135deg,#e1bc6c2b,#9875ff21) !important; text-shadow: 0 0 14px #f4d39680 !important;
}
${scope} #astrovip-footer .avf-note {
  margin: 0 0 22px !important; color: #c6d6ee !important; -webkit-text-fill-color: #c6d6ee !important;
  font: 500 12px/1.5 Inter,system-ui,sans-serif !important; text-align: left !important;
}
${scope} #astrovip-footer .avf-actions { display: grid !important; grid-template-columns: minmax(0,1fr) !important; gap: 10px !important; margin: 0 !important; }
${scope} #astrovip-footer :is(.avf-book,.avf-free) {
  box-sizing: border-box !important; display: flex !important; align-items: center !important; justify-content: space-between !important;
  gap: 12px !important; width: 100% !important; max-width: 100% !important; min-height: 48px !important;
  padding: 12px 15px !important; border-radius: 12px 4px 12px 4px !important;
  font: 700 13px/1.35 Inter,system-ui,sans-serif !important; text-align: left !important; white-space: normal !important;
  text-shadow: none !important; transform: none !important;
}
${scope} #astrovip-footer .avf-book {
  border: 1px solid #fff0c3 !important; background: linear-gradient(112deg,#fff0b4,#e8c477 55%,#c7f5ff) !important;
  color: #0c2036 !important; -webkit-text-fill-color: #0c2036 !important; box-shadow: 0 5px 26px #e8c47724 !important;
}
${scope} #astrovip-footer .avf-free {
  border: 1px solid #8acbff66 !important; background: linear-gradient(120deg,#3b86ba26,#6d61ba21) !important;
  color: #ebf7ff !important; -webkit-text-fill-color: #ebf7ff !important; box-shadow: inset 0 1px 0 #d5f6ff14 !important;
}
${scope} #astrovip-footer :is(.avf-book,.avf-free) span { color: inherit !important; -webkit-text-fill-color: inherit !important; }

/* Six compact navigation tiles, with original labels and destination URLs. */
${scope} #astrovip-footer .avf-links { display: grid !important; grid-template-columns: repeat(2,minmax(0,1fr)) !important; gap: 10px !important; margin: 0 !important; padding: 0 !important; }
${scope} #astrovip-footer .avf-links a {
  --av-tile-accent: #9cecff; --av-nav-art: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%20fill%3D%22none%22%20stroke%3D%22white%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Ccircle%20cx%3D%2216%22%20cy%3D%2216%22%20r%3D%2212%22%2F%3E%3Ccircle%20cx%3D%2216%22%20cy%3D%2216%22%20r%3D%227%22%2F%3E%3Cpath%20d%3D%22M16%204v5m0%2014v5M4%2016h5m14%200h5M7.5%207.5l4%204m9%209%204%204M7.5%2024.5l4-4%22%2F%3E%3Ccircle%20cx%3D%2222%22%20cy%3D%2210%22%20r%3D%222.5%22%20fill%3D%22white%22%20stroke%3D%22none%22%2F%3E%3C%2Fsvg%3E");
  box-sizing: border-box !important; position: relative !important; display: flex !important; flex-direction: column !important;
  align-items: flex-start !important; justify-content: flex-end !important; gap: 0 !important;
  min-width: 0 !important; min-height: 88px !important; height: auto !important; padding: 42px 12px 12px !important;
  border: 1px solid transparent !important; border-radius: 15px 4px 15px 4px !important;
  background:
    linear-gradient(134deg,#bfeeff0a,transparent 52%) padding-box,
    radial-gradient(ellipse at 0 0,color-mix(in srgb,var(--av-tile-accent) 10%,transparent),transparent 80%) padding-box,
    linear-gradient(140deg,#122b48,#0a1934) padding-box,
    linear-gradient(130deg,color-mix(in srgb,var(--av-tile-accent) 55%,transparent),#6b8eb433 50%,#a48bf05c) border-box !important;
  color: #edf7ff !important; -webkit-text-fill-color: #edf7ff !important;
  font: 650 13px/1.32 Inter,system-ui,sans-serif !important; letter-spacing: -.01em !important;
  text-align: left !important; text-decoration: none !important; white-space: normal !important; overflow-wrap: anywhere !important;
  box-shadow: inset 0 1px 0 #d4f4ff0d,0 5px 16px #00000014 !important; transform: none !important;
  transition: transform .22s ease,box-shadow .22s ease !important;
}
${scope} #astrovip-footer .avf-links a::before {
  content: "" !important; display: block !important; visibility: visible !important; z-index: 0 !important; position: absolute !important; inset: 11px auto auto 12px !important;
  width: 25px !important; height: 25px !important; margin: 0 !important; border: 0 !important;
  background: var(--av-tile-accent) !important; -webkit-mask: var(--av-nav-art) center/contain no-repeat !important;
  mask: var(--av-nav-art) center/contain no-repeat !important; opacity: 1 !important;
  filter: drop-shadow(0 0 6px color-mix(in srgb,var(--av-tile-accent) 40%,transparent)) !important;
  transform: none !important; pointer-events: none !important;
}
${scope} #astrovip-footer .avf-links a::after { content: none !important; display: none !important; }
${scope} #astrovip-footer .avf-links a > span[aria-hidden] {
  position: absolute !important; inset: 11px 11px auto auto !important;
  display: grid !important; place-items: center !important; width: 20px !important; height: 20px !important;
  padding: 0 !important; margin: 0 !important; border: 1px solid #a0cbec33 !important; border-radius: 6px !important;
  background: #c3eaff08 !important; color: var(--av-tile-accent) !important; -webkit-text-fill-color: var(--av-tile-accent) !important;
  font: 400 13px/1 Inter,system-ui,sans-serif !important; transform: none !important;
}
${scope} #astrovip-footer .avf-links a[href="/horoscop-azi/"] { --av-nav-art: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%20fill%3D%22none%22%20stroke%3D%22white%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Ccircle%20cx%3D%2216%22%20cy%3D%2216%22%20r%3D%226%22%2F%3E%3Cpath%20d%3D%22M16%202v5m0%2018v5M2%2016h5m18%200h5M6.1%206.1l3.5%203.5m12.8%2012.8%203.5%203.5M6.1%2025.9l3.5-3.5M22.4%209.6l3.5-3.5%22%2F%3E%3C%2Fsvg%3E"); --av-tile-accent: #f6d79e; }
${scope} #astrovip-footer .avf-links a[href="/astrologie-predictiva/"] { --av-nav-art: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%20fill%3D%22none%22%20stroke%3D%22white%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Ccircle%20cx%3D%2216%22%20cy%3D%2217%22%20r%3D%2211%22%2F%3E%3Cpath%20d%3D%22M16%2010v7l5%203M12%202h8M16%202v4%22%2F%3E%3Ccircle%20cx%3D%2216%22%20cy%3D%2217%22%20r%3D%221.5%22%20fill%3D%22white%22%2F%3E%3C%2Fsvg%3E"); --av-tile-accent: #c5b0ff; }
${scope} #astrovip-footer .avf-links a[href="/sinastrie/"] { --av-nav-art: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%20fill%3D%22none%22%20stroke%3D%22white%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M16%2027%205%2016C-2%208%209-1%2016%208c7-9%2018%200%2011%208Z%22%2F%3E%3Cpath%20d%3D%22M7%2016h5l2-4%203%208%202-4h6%22%2F%3E%3C%2Fsvg%3E"); --av-tile-accent: #ecc4ff; }
${scope} #astrovip-footer .avf-links a[href="/astrocartografie-local-space/"] { --av-nav-art: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%20fill%3D%22none%22%20stroke%3D%22white%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Ccircle%20cx%3D%2216%22%20cy%3D%2216%22%20r%3D%2212%22%2F%3E%3Cpath%20d%3D%22m22%2010-4%208-8%204%204-8Z%22%2F%3E%3Cpath%20d%3D%22M16%201v3m0%2024v3M1%2016h3m24%200h3%22%2F%3E%3C%2Fsvg%3E"); --av-tile-accent: #92e8ff; }
${scope} #astrovip-footer .avf-links a[href="/numerologie/"] { --av-nav-art: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%20fill%3D%22none%22%20stroke%3D%22white%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M9%204%206%2028M23%204l-3%2024M3%2011h26M2%2021h26%22%2F%3E%3Ccircle%20cx%3D%2227%22%20cy%3D%225%22%20r%3D%222%22%20fill%3D%22white%22%20stroke%3D%22none%22%2F%3E%3C%2Fsvg%3E"); --av-tile-accent: #e3c28d; }
${scope} #astrovip-footer .avf-more { margin: 13px 0 0 !important; }
${scope} #astrovip-footer .avf-more summary {
  box-sizing: border-box !important; width: 100% !important; min-height: 44px !important; margin: 0 !important; padding: 12px 14px !important;
  border: 1px solid #88cfff4d !important; border-radius: 11px !important; background: #26527d24 !important;
  color: #cbeeff !important; -webkit-text-fill-color: #cbeeff !important;
  font: 650 12px/1.4 Inter,system-ui,sans-serif !important; text-align: left !important;
}
${scope} #astrovip-footer .avf-more[open] > .avf-links { margin-top: 10px !important; }
${scope} #astrovip-footer .avf-social-label b { font: 700 16px/1.2 Inter,system-ui,sans-serif !important; }
${scope} #astrovip-footer .avf-forum h2 {
  color: #f4f9ff !important; -webkit-text-fill-color: #f4f9ff !important;
  font: 700 21px/1.15 Inter,system-ui,sans-serif !important; letter-spacing: -.03em !important; text-shadow: none !important;
}
${scope} #astrovip-footer .avf-forum-seal { border-color: #9edfff70 !important; background: #4a9ebc1c !important; color: #baf3ff !important; box-shadow: 0 0 20px #74e6ff1a !important; }
${scope} #astrovip-footer .avf-assurance-card { padding: 10px !important; }
${scope} #astrovip-footer .avf-assurance-image { min-height: 62px !important; background: transparent !important; border: 0 !important; box-shadow: none !important; }
${scope} #astrovip-footer .avf-assurance-card img { max-width: 100% !important; object-fit: contain !important; }

@media (hover: hover) and (pointer: fine) {
  ${cards}:hover { box-shadow: inset 0 1px 0 #e7f6ff40,0 18px 42px #01081780,0 0 30px #71bfff38 !important; }
  ${scope} :is(#av-ultra-crystal a.crystal,.av-ref-service-cards>a,a.avc-card):hover { transform: perspective(800px) translateY(-4px) rotateX(2deg) !important; }
  ${scope} #astrovip-footer .avf-links a:hover { transform: translateY(-3px) !important; box-shadow: inset 0 1px 0 #dcf9ff30,0 10px 22px #01081760,0 0 17px color-mix(in srgb,var(--av-tile-accent) 18%,transparent) !important; }
}
${scope} :is(#av-ultra-crystal .crystal,.av-ref-service-cards>a,.avc-card,.av-expert-shell a,#astrovip-footer a,#astrovip-footer summary):focus-visible {
  outline: 2px solid #b7e5ff !important; outline-offset: 3px !important;
}
@media (min-width: 821px) {
  ${scope} #astrovip-footer .avf-column--booking::after {
    inset: 45% auto auto 50% !important; width: 290px !important; height: 290px !important;
    transform: translate(-50%,-50%) !important; opacity: .7 !important;
  }
}
@media (max-width: 820px) {
  ${scope} #astrovip-footer.avf-footer .avf-main { grid-template-columns: minmax(0,1fr) !important; gap: 16px !important; }
  ${scope} #astrovip-footer :is(.avf-column,.avf-social,.avf-forum) { padding: 20px !important; }
}
@media (max-width: 480px) {
  ${cards} { border-radius: 23px 6px 23px 6px !important; }
  ${scope} #astrovip-footer.avf-footer .avf-shell { width: calc(100% - 28px) !important; }
  ${scope} #astrovip-footer .avf-column h2 { font-size: 21px !important; gap: 11px !important; }
  ${scope} #astrovip-footer .avf-assurance { gap: 10px !important; }
  ${scope} #astrovip-footer .avf-assurance-card { padding: 8px !important; }
}
@media (prefers-reduced-motion: reduce) {
  ${cards}, ${scope} #astrovip-footer .avf-links a { transition: none !important; transform: none !important; }
  ${scope} #av-ultra-crystal a.crystal:hover, ${scope} #astrovip-footer .avf-links a:hover { transform: none !important; }
}
@media (forced-colors: active) {
  ${cards}, ${scope} #astrovip-footer .avf-links a { border: 1px solid CanvasText !important; background: Canvas !important; box-shadow: none !important; }
  ${cards} :is(h2,h3,strong,b,p,small), ${scope} #astrovip-footer .avf-links a { color: CanvasText !important; -webkit-text-fill-color: CanvasText !important; }
  ${scope} #astrovip-footer .avf-links a::before { background: CanvasText !important; filter: none !important; }
}

/* Future 2300 — approved compact 3-by-3 homepage service navigation.
   The final scoped rule also supersedes legacy four-card mobile visibility rules. */
${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;grid-template-rows:none!important;grid-auto-rows:1fr!important;gap:10px!important;width:100%!important;max-width:none!important;margin:18px auto!important;align-items:stretch!important;box-sizing:border-box!important;overflow:visible!important}
${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid > a.crystal:nth-child(n){
 --glow:#f4d18c;box-sizing:border-box!important;display:grid!important;visibility:visible!important;opacity:1!important;position:relative!important;isolation:isolate!important;
 grid-template-columns:minmax(0,1fr)!important;grid-template-rows:30px 28px 15px!important;justify-items:center!important;align-items:center!important;align-content:center!important;gap:0!important;
 width:100%!important;min-width:0!important;max-width:none!important;height:auto!important;min-height:94px!important;max-height:none!important;aspect-ratio:auto!important;padding:10px 3px 8px!important;margin:0!important;
 background:linear-gradient(135deg,#d9efff20 0%,transparent 25%,transparent 71%,#bce3ff12 72%,transparent 74%),linear-gradient(145deg,#2c537c,#142c4c 30%,#061628 63%,#17334e)!important;
 border:1px solid #6ca9dba0!important;border-radius:13px 3px 13px 3px!important;box-shadow:0 6px 12px -5px #000,inset 0 0 15px #8bd1ff16,0 0 8px #48b6ff22!important;
 color:#f4faff!important;text-align:center!important;text-decoration:none!important;overflow:hidden!important;transform:none!important;transition:transform .2s,box-shadow .2s!important;
}
${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid>a.crystal:nth-child(1){--glow:#f4d18c!important}
${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid>a.crystal:nth-child(2){--glow:#e689c6!important}
${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid>a.crystal:nth-child(3){--glow:#83baff!important}
${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid>a.crystal:nth-child(4){--glow:#e1c16d!important}
${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid>a.crystal:nth-child(5){--glow:#6bdfda!important}
${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid>a.crystal:nth-child(6){--glow:#a5a2ff!important}
${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid>a.crystal:nth-child(7){--glow:#93d0ff!important}
${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid>a.crystal:nth-child(8){--glow:#b9a2ff!important}
${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid>a.crystal:nth-child(9){--glow:#87e8bd!important}
${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid > a.crystal:nth-child(n)::before{content:""!important;display:block!important;visibility:visible!important;position:absolute!important;inset:0 auto auto 8%!important;width:70%!important;height:2px!important;opacity:1!important;border:0!important;border-radius:0!important;background:linear-gradient(90deg,transparent,#a4e7ff 35%,#f2d89b 70%,transparent)!important;box-shadow:0 0 8px #54c9ff!important;mask-image:none!important;transform:none!important;z-index:0!important;pointer-events:none!important}
${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid > a.crystal:nth-child(n)::after{content:""!important;display:block!important;visibility:visible!important;position:absolute!important;inset:auto 4px 5px auto!important;width:11px!important;height:11px!important;opacity:.7!important;border:0!important;border-bottom:1px solid #75b8e4!important;border-right:1px solid #75b8e4!important;border-radius:0!important;background:none!important;box-shadow:none!important;transform:none!important;z-index:0!important;pointer-events:none!important}
${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid > a.crystal:nth-child(n) > .gem{
 display:grid!important;visibility:visible!important;opacity:1!important;position:relative!important;inset:auto!important;grid-row:1!important;grid-column:1!important;place-items:center!important;z-index:1!important;
 width:30px!important;height:30px!important;min-width:30px!important;min-height:30px!important;max-width:30px!important;max-height:30px!important;box-sizing:border-box!important;margin:0!important;padding:0!important;transform:none!important;border-radius:50%!important;border:1px solid var(--glow)!important;
 background:radial-gradient(circle,#213c5c,#041222 75%)!important;box-shadow:0 0 8px var(--glow),inset 0 0 7px #62b9ff40!important;
 color:#f4faff!important;-webkit-text-fill-color:#f4faff!important;text-shadow:0 0 5px var(--glow)!important;font:400 20px/1 Georgia,serif!important;letter-spacing:0!important;
}
${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid > a.crystal:nth-child(n) > .gem::before,${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid > a.crystal:nth-child(n) > .gem::after,${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid > a.crystal:nth-child(n) > strong::before,${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid > a.crystal:nth-child(n) > strong::after{content:none!important;display:none!important}
${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid > a.crystal:nth-child(n) > strong{
 display:block!important;visibility:visible!important;opacity:1!important;position:static!important;grid-row:2!important;grid-column:1!important;align-self:center!important;justify-self:center!important;z-index:1!important;margin:0!important;padding:0!important;min-width:0!important;max-width:100%!important;width:auto!important;
 font:650 11px/1.15 system-ui,sans-serif!important;letter-spacing:0!important;text-transform:none!important;color:#f4faff!important;-webkit-text-fill-color:#f4faff!important;text-shadow:none!important;white-space:normal!important;text-align:center!important;overflow-wrap:normal!important;word-break:normal!important;transform:none!important
}
${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid > a.crystal:nth-child(n) > small{
 display:block!important;visibility:visible!important;opacity:1!important;position:static!important;grid-row:3!important;grid-column:1!important;align-self:center!important;justify-self:center!important;z-index:1!important;margin:0!important;padding:0!important;font:750 11px/1.15 system-ui,sans-serif!important;letter-spacing:0!important;text-transform:none!important;color:#ffe1a1!important;-webkit-text-fill-color:#ffe1a1!important;white-space:nowrap!important;text-align:center!important;transform:none!important
}
${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid>a.crystal:nth-child(n+8)>small{font-size:10px!important;font-weight:600!important;color:#a8e8ff!important;-webkit-text-fill-color:#a8e8ff!important}
@media(min-width:650px){
 ${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid{gap:13px!important}
 ${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid > a.crystal:nth-child(n){grid-template-rows:38px 28px 18px!important;min-height:108px!important;padding:12px 7px 10px!important}
 ${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid > a.crystal:nth-child(n)>.gem{width:37px!important;height:37px!important;min-width:37px!important;min-height:37px!important;max-width:37px!important;max-height:37px!important;font-size:25px!important}
 ${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid > a.crystal:nth-child(n)>strong{font-size:14px!important}
 ${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid > a.crystal:nth-child(n)>small{font-size:13px!important}
}
@media(hover:hover) and (pointer:fine){${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid > a.crystal:nth-child(n):hover{transform:translateY(-4px)!important;box-shadow:0 12px 18px -8px #000,0 0 15px #62d6ff80!important}}
${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid > a.crystal:nth-child(n):focus-visible{outline:2px solid #b7e5ff!important;outline-offset:3px!important}
@media(prefers-reduced-motion:reduce){${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid > a.crystal:nth-child(n),${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid > a.crystal:nth-child(n):hover{transform:none!important;transition:none!important}}
@media(forced-colors:active){${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid > a.crystal:nth-child(n){background:Canvas!important;box-shadow:none!important;border:1px solid CanvasText!important}${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid > a.crystal:nth-child(n) > :is(.gem,strong,small){color:CanvasText!important;-webkit-text-fill-color:CanvasText!important;box-shadow:none!important;text-shadow:none!important}${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid > a.crystal:nth-child(n)>.gem{background:Canvas!important;border-color:CanvasText!important}${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid > a.crystal:nth-child(n)::before,${scope} #top #av-ultra-crystal#av-ultra-crystal#av-ultra-crystal#av-ultra-crystal > .crgrid > a.crystal:nth-child(n)::after{display:none!important}}
</style>`;
