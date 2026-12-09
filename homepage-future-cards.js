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
  #forum-astrovip-home .av-work-community-preview > article,
  #av-hero-timing-card,
  #av-home-payment-cta .av-home-paybar-inner,
  #astrovip-footer .avf-column,
  #astrovip-footer .avf-social,
  #astrovip-footer .avf-forum,
  #astrovip-footer .avf-assurance-card
)`;

export const FUTURE_CARDS_STYLE = `<style id="av-future-cards-20261209">
${cards} {
  box-sizing: border-box !important;
  min-width: 0 !important;
  border: 1px solid transparent !important;
  border-radius: 22px !important;
  background:
    radial-gradient(circle at 100% 0, transparent 0 42px, #a4dfff24 42.5px 43px, transparent 43.5px 65px, #a4dfff12 65.5px 66px, transparent 66.5px) padding-box,
    radial-gradient(ellipse at 2% 0, #6ccfff26, transparent 52%) padding-box,
    radial-gradient(ellipse at 100% 100%, #866bff12, transparent 60%) padding-box,
    linear-gradient(145deg, #17385d, #0b1c36 50%, #081428) padding-box,
    linear-gradient(125deg, #e6d39a9c, #8bdcffb3 22%, #427be866 49%, #9c8ce580 74%, #e8c67b94) border-box !important;
  box-shadow: inset 0 1px 0 #e7f6ff24, inset 0 -1px 0 #0005, 0 14px 30px #01081759, 0 0 18px #3a91ff0d !important;
  color: #f3f7ff !important;
  transition: box-shadow .22s ease, transform .22s ease !important;
}
${cards} :is(h2, h3, strong, b) { color: #f5f8ff !important; }
${cards} :is(p, small) { color: #cedcf0 !important; }
${cards} :is(.gem, .av-expert-kicker, .avf-forum-kicker, .av-hero-timing-rule) { color: #f3d695 !important; }

/* Preserve the payment panel when the existing runtime moves it into the page. */
${scope} #astrovip-footer #av-home-payment-cta .av-home-paybar-inner {
  border: 1px solid #85cfff80 !important;
  border-radius: 22px !important;
  background: radial-gradient(ellipse at 0 0, #75ceff26, transparent 60%), linear-gradient(145deg, #17385d, #081428) !important;
  box-shadow: inset 0 1px 0 #e7f6ff24, 0 14px 30px #01081759 !important;
}
${scope} .av-expert-shell { padding: clamp(18px, 3vw, 30px) !important; }
${scope} .av-expert-shell h2 span { color: #b7e5ff !important; }
${scope} .av-expert-shell .av-expert-name { color: #f3d695 !important; }
${scope} .av-expert-shell :is(.av-expert-role, .av-expert-proof) { color: #cedcf0 !important; }
${scope} .av-expert-shell .av-expert-badge {
  border: 1px solid #93c8ff52 !important;
  background: #102a49 !important;
  color: #e4f2ff !important;
  box-shadow: none !important;
}
${scope} .av-expert-shell .av-expert-proof a { color: #b7e5ff !important; }
${scope} .av-expert-shell .av-expert-actions .cta {
  background: linear-gradient(115deg, #fff1bd, #e8c477 58%, #d2f0ff) !important;
  color: #10233d !important;
  border: 1px solid #ffe6aa !important;
  text-shadow: none !important;
}
${scope} .av-expert-shell .av-expert-actions .btn2 {
  background: #102a49 !important;
  color: #ecf5ff !important;
  border: 1px solid #93c8ff70 !important;
  text-shadow: none !important;
}
${scope} .avgr-shell .avgr-intro h2 em { color: #b7e5ff !important; font-style: normal !important; }
${scope} #av-hero-timing-card { border-radius: 16px !important; }

/* Compact footer panels and links retain their existing content and behavior. */
${scope} #astrovip-footer :is(.avf-column, .avf-social, .avf-forum) {
  padding: clamp(16px, 2.4vw, 24px) !important;
}
${scope} #astrovip-footer .avf-main { gap: 14px !important; }
${scope} #astrovip-footer :is(.avf-column, .avf-forum) h2 {
  color: #f5f8ff !important;
  text-shadow: none !important;
}
${scope} #astrovip-footer .avf-note { color: #cedcf0 !important; }
${scope} #astrovip-footer :is(.avf-links a, .avf-more summary, .avf-free) {
  box-sizing: border-box !important;
  min-height: 44px !important;
  border: 1px solid #83b9ff40 !important;
  border-radius: 12px !important;
  background: linear-gradient(120deg, #1d416259, #0a1c3273) !important;
  color: #ecf5ff !important;
  box-shadow: inset 0 1px 0 #b5e5ff0a !important;
  white-space: normal !important;
}
${scope} #astrovip-footer .avf-links a span { color: #9cdbff !important; }
${scope} #astrovip-footer .avf-links a {
  display: flex !important;
  justify-content: space-between !important;
  align-items: center !important;
  gap: 8px !important;
  padding: 10px 12px !important;
  font: 650 13px/1.4 Inter, system-ui, sans-serif !important;
  text-align: left !important;
  overflow-wrap: anywhere !important;
}
${scope} #astrovip-footer .avf-links a span {
  position: static !important;
  flex-shrink: 0 !important;
  transform: none !important;
}
${scope} #astrovip-footer .avf-more summary { padding: 12px !important; font: 700 13px/1.4 Inter, system-ui, sans-serif !important; }
${scope} #astrovip-footer .avf-book {
  border: 1px solid #ffe6aa !important;
  border-radius: 12px !important;
  background: linear-gradient(115deg, #fff1bd, #e8c477 58%, #f6e2ad) !important;
  color: #10233d !important;
  text-shadow: none !important;
  box-shadow: 0 5px 18px #e8c4771a !important;
}
${scope} #astrovip-footer .avf-book span { color: #10233d !important; }
${scope} #astrovip-footer .avf-assurance-card { padding: 10px !important; }
${scope} #astrovip-footer .avf-assurance-image {
  min-height: 62px !important;
  background: transparent !important;
  border: 0 !important;
  box-shadow: none !important;
}
${scope} #astrovip-footer .avf-assurance-card img {
  max-width: 100% !important;
  object-fit: contain !important;
}

@media (hover: hover) and (pointer: fine) {
  ${cards}:hover {
    box-shadow: inset 0 1px 0 #e7f6ff38, 0 17px 36px #01081770, 0 0 24px #65bbff24 !important;
  }
  ${scope} :is(#av-ultra-crystal a.crystal, .av-ref-service-cards > a, a.avc-card):hover { transform: translateY(-3px) !important; }
  ${scope} #astrovip-footer .avf-links a:hover { background: #234b70 !important; }
}
${scope} :is(#av-ultra-crystal .crystal, .av-ref-service-cards > a, .avc-card, .av-expert-shell a, #astrovip-footer a, #astrovip-footer summary):focus-visible {
  outline: 2px solid #b7e5ff !important;
  outline-offset: 3px !important;
}
@media (max-width: 480px) {
  ${cards} { border-radius: 18px !important; }
  ${scope} #astrovip-footer .avf-main { gap: 12px !important; }
  ${scope} #astrovip-footer .avf-assurance { gap: 10px !important; }
  ${scope} #astrovip-footer .avf-assurance-card { padding: 8px !important; }
}
@media (prefers-reduced-motion: reduce) {
  ${cards} { transition: none !important; transform: none !important; }
}
@media (forced-colors: active) {
  ${cards} { border: 1px solid CanvasText !important; background: Canvas !important; box-shadow: none !important; }
  ${cards} :is(h2, h3, strong, b, p, small) { color: CanvasText !important; }
}
</style>`;
