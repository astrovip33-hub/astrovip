// Mobile homepage navigation: faceted sapphire glass and champagne details.
// Scoped to native menu disclosures; does not change links or controllers.
export const MENU_LUX_REVISION = 'atelier-20261210-v1';
const n = 'html.av-ultra-home-production body.av-ux-refresh:not(.guide-page) header#av-site-header.top[data-av-portal="reference-v2"] nav#menu#menu#menu.menu.open[data-av-menu-cards]';

export const MOBILE_MENU_LUX_STYLE = String.raw`<style id="av-mobile-menu-lux-cards" data-design="${MENU_LUX_REVISION}">
@layer astrovip-menu-fit {
@media (max-width:820px) {
${n} {
  --av-menu-atelier: 1;
  padding: 11px 11px 12px !important; gap: 7px !important; border-radius: 24px !important;
  background:
    radial-gradient(ellipse at 2% 2%,#32618c38,transparent 45%) padding-box,
    radial-gradient(ellipse at 100% 100%,#6e54782b,transparent 50%) padding-box,
    linear-gradient(155deg,#10253f,#071328 64%,#10192d) padding-box,
    linear-gradient(140deg,#eedbb7a6,#81a8c866 30%,#607da04d 62%,#d1b883a1) border-box !important;
  box-shadow: 0 22px 54px #020916a6,inset 0 1px 0 #e9f4ff21,0 0 20px #6698cb21 !important;
  scrollbar-color: #b19d78 #101e34;
}
${n} > a:not(.av-menu-booking),
${n} > details > summary {
  box-sizing: border-box !important; position: relative !important; display: flex !important;
  align-items: center !important; justify-content: flex-start !important; gap: 10px !important;
  min-height: 48px !important; padding: 9px 10px 9px 52px !important; margin: 0 !important;
  border: 1px solid transparent !important; border-radius: 15px 5px 15px 5px !important;
  background:
    linear-gradient(125deg,#d9f3ff12,transparent 40%,#c9b9e50b 72%,transparent) padding-box,
    radial-gradient(ellipse at 0 0,#5181a92b,transparent 70%) padding-box,
    linear-gradient(120deg,#1d3550,#12263f 68%,#1b2943) padding-box,
    linear-gradient(125deg,#e1cca48c,#779ab769 38%,#637b9b45 64%,#c1ac825e) border-box !important;
  color: #f5f7fc !important; -webkit-text-fill-color: #f5f7fc !important;
  font: 760 clamp(12.5px,3.55vw,14px)/1.32 Inter,system-ui,-apple-system,"Segoe UI",sans-serif !important;
  letter-spacing: .045em !important; text-transform: uppercase !important; text-align: left !important;
  text-shadow: none !important; text-decoration: none !important; white-space: normal !important;
  word-break: normal !important; overflow-wrap: normal !important;
  box-shadow: inset 0 1px 0 #f1f7ff24,inset 0 -1px 0 #040d1a70,0 5px 12px #020b1a24 !important;
  transform: none !important; isolation: isolate;
}
${n} > a:not(.av-menu-booking)::before,
${n} > details > summary::before {
  content: "" !important; display: block !important; visibility: visible !important; position: absolute !important;
  inset: 50% auto auto 10px !important; transform: translateY(-50%) !important;
  box-sizing: border-box !important; width: 32px !important; height: 32px !important;
  border: 1px solid #d7bc8859 !important; border-radius: 10px 3px 10px 3px !important;
  background:
    var(--av-lux-icon,var(--av-royal-icon,url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23ecd7ad%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m12%202%202.4%207.6L22%2012l-7.6%202.4L12%2022l-2.4-7.6L2%2012l7.6-2.4Z%22%2F%3E%3C%2Fsvg%3E"))) center/20px 20px no-repeat,
    linear-gradient(145deg,#fff3cf12,#779ac50b) !important;
  box-shadow: inset 0 1px 0 #f8eaca1c !important; filter: none !important; opacity: 1 !important; pointer-events: none !important;
}
${n} > a:not(.av-menu-booking)::after { content: none !important; display: none !important; }
${n} > details > summary { list-style: none !important; cursor: pointer; }
${n} > details > summary::-webkit-details-marker { display: none !important; }
${n} > details > summary::marker { content: ""; }
${n} > details > summary::after {
  content: "+" !important; position: static !important; display: grid !important; place-items: center !important;
  box-sizing: border-box !important; flex: 0 0 27px !important; width: 27px !important; height: 27px !important;
  margin: 0 0 0 auto !important; padding: 0 !important; border: 1px solid #d9c29859 !important;
  border-radius: 9px !important; background: linear-gradient(150deg,#ecdab313,#07152d50) !important;
  color: #f2dfb6 !important; -webkit-text-fill-color: #f2dfb6 !important;
  font: 500 21px/1 system-ui,sans-serif !important; text-shadow: none !important; transform: none !important;
  box-shadow: inset 0 1px 0 #f1e4c71a !important;
}
${n} > details[open] > summary::after { content: "\2212" !important; }
${n} > details[open] > summary {
  border-color: #dec69cbd !important;
  background: linear-gradient(120deg,#294764,#1a304b 65%,#25364f) padding-box,
    linear-gradient(125deg,#eedbb7b3,#9eabb66b 56%,#ccb28494) border-box !important;
  box-shadow: inset 0 1px 0 #fff0cf26,0 0 16px #dbbd7d15 !important;
}
${n} > a[href*="oferte"] { --av-lux-icon: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23ecd7ad%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M3%204h9l9%209-8%208L3%2011Z%22%2F%3E%3Ccircle%20cx%3D%227.5%22%20cy%3D%228%22%20r%3D%221%22%2F%3E%3C%2Fsvg%3E"); }
${n} > details:has(> .av-menu-group-links > a[href="/astrologie/"]) { --av-lux-icon: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23ecd7ad%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%2212%22%20r%3D%229%22%2F%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%2212%22%20r%3D%225%22%2F%3E%3Cpath%20d%3D%22M12%203v4m0%2010v4M3%2012h4m10%200h4M5.5%205.5l4%204m5%205%204%204%22%2F%3E%3Ccircle%20cx%3D%2218%22%20cy%3D%226%22%20r%3D%221.5%22%20fill%3D%22%23ecd7ad%22%2F%3E%3C%2Fsvg%3E"); }
${n} > details:has(> .av-menu-group-links > a[href="/numerologie/"]) { --av-lux-icon: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23ecd7ad%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M9%203%206%2021M18%203l-3%2018M3%208h18M2%2016h18%22%2F%3E%3C%2Fsvg%3E"); }
${n} > details:has(> .av-menu-group-links > a[href="/instrumente-astrologie/"]) { --av-lux-icon: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23ecd7ad%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%2212%22%20r%3D%229%22%2F%3E%3Cpath%20d%3D%22m16%208-2.5%205.5L8%2016l2.5-5.5ZM12%201v2m0%2018v2M1%2012h2m18%200h2%22%2F%3E%3C%2Fsvg%3E"); }
${n} > details:has(> .av-menu-group-links > a[href="/studii-de-caz/"]) { --av-lux-icon: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23ecd7ad%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M3%205h5c3%200%204%202%204%204v12c0-2-2-3-4-3H3Zm18%200h-5c-3%200-4%202-4%204v12c0-2%202-3%204-3h5Z%22%2F%3E%3C%2Fsvg%3E"); }
${n} > details:has(> .av-menu-group-links > a[href="/despre-astrovip/"]) { --av-lux-icon: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23ecd7ad%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%227%22%20r%3D%224%22%2F%3E%3Cpath%20d%3D%22M4%2021c0-4.5%203-7%208-7s8%202.5%208%207%22%2F%3E%3C%2Fsvg%3E"); }
${n} > .av-menu-contact-group { --av-lux-icon: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23ecd7ad%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M3%205h18v14H3Zm0%201%209%207%209-7%22%2F%3E%3C%2Fsvg%3E"); }
${n} > .av-menu-more { --av-lux-icon: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23ecd7ad%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M3%205h5c3%200%204%202%204%204v12c0-2-2-3-4-3H3Zm18%200h-5c-3%200-4%202-4%204v12c0-2%202-3%204-3h5Z%22%2F%3E%3C%2Fsvg%3E"); }
${n} > details[open] > :is(.av-menu-group-links,.av-menu-more-links) {
  display: grid !important; grid-template-columns: minmax(0,1fr) !important; gap: 6px !important;
  margin: 7px 0 9px !important; padding: 7px 7px 7px 10px !important;
  border: 0 !important; border-left: 1px solid #cfb88770 !important; border-radius: 0 10px 10px 0 !important;
  background: linear-gradient(120deg,#070f2266,#1e314735) !important; box-shadow: none !important;
}
${n} > details[open] > :is(.av-menu-group-links,.av-menu-more-links) > a {
  box-sizing: border-box !important; display: flex !important; align-items: center !important;
  min-height: 44px !important; padding: 10px 12px !important; gap: 0 !important;
  border: 1px solid #7d9bb84f !important; border-radius: 10px 3px 10px 3px !important;
  background: linear-gradient(115deg,#314a6461,#172b44b3) !important;
  color: #edf4ff !important; -webkit-text-fill-color: #edf4ff !important;
  font: 700 12.5px/1.4 Inter,system-ui,sans-serif !important; letter-spacing: .025em !important;
  text-transform: uppercase !important; text-shadow: none !important; text-align: left !important;
  white-space: normal !important; overflow-wrap: anywhere !important;
  box-shadow: inset 0 1px 0 #e3f3ff0d !important;
}
${n} > details[open] > :is(.av-menu-group-links,.av-menu-more-links) > a::after {
  content: none !important; display: none !important;
}
${n} > details[open] > :is(.av-menu-group-links,.av-menu-more-links) :is(a,a *) {
  color: #edf4ff !important; -webkit-text-fill-color: #edf4ff !important; text-shadow: none !important;
}
${n} :is(a,summary,button):focus-visible {
  outline: 2px solid #f5dfb1 !important; outline-offset: -3px !important;
}
${n} > a:not(.av-menu-booking):active,
${n} > details > summary:active { filter: brightness(1.12); }
${n}::after { height: 34px !important; margin-top: 7px !important; opacity: .7 !important; }
}
@media (max-width:820px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference) {
${n} > a:not(.av-menu-booking),
${n} > details > summary { transition: box-shadow .18s ease,transform .18s ease !important; }
${n} > a:not(.av-menu-booking):hover,
${n} > details > summary:hover {
  transform: translateY(-1px) !important;
  box-shadow: inset 0 1px 0 #fff1d438,0 7px 18px #01081759,0 0 15px #8db4d524 !important;
}
}
@media (max-width:820px) and (prefers-reduced-motion:reduce) {
${n} :is(a,summary) { transition: none !important; animation: none !important; transform: none !important; }
${n} > details[open] > :is(.av-menu-group-links,.av-menu-more-links) { animation: none !important; }
}
@media (max-width:820px) and (forced-colors:active) {
${n}, ${n} a, ${n} summary { border: 1px solid CanvasText !important; background: Canvas !important; box-shadow: none !important; color: CanvasText !important; -webkit-text-fill-color: CanvasText !important; }
${n} > a::before, ${n} > details > summary::before { display: none !important; }
}
}
</style>`;
