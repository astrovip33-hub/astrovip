// Floating brand statement for the existing mobile observatory hero.
export const FLOATING_MOTTO_REVISION = 'royal-float-20261210-v1';
export const FLOATING_MOTTO_HTML = '<p class="avobs-subtitle" data-av-floating-motto="' + FLOATING_MOTTO_REVISION + '"><span class="avobs-motto-analysis">Analiza mea.</span> <strong>Deciziile tale.</strong></p>';
const m = 'html.av-ultra-home-production body:not(.guide-page) #astrovip-hero #av-observatory-mobile .avobs-subtitle[data-av-floating-motto]';

export const FLOATING_MOTTO_STYLE = String.raw`<style id="av-floating-motto-style" data-design="${FLOATING_MOTTO_REVISION}">
@media (max-width:820px) {
${m} {
  box-sizing: border-box !important; position: relative !important; isolation: isolate;
  display: grid !important; justify-items: center !important; gap: 5px !important;
  width: fit-content !important; min-width: min(280px,100%) !important; max-width: 100% !important;
  margin: 16px auto 0 !important; padding: 13px 20px 14px !important;
  border: 1px solid transparent !important; border-radius: 22px 7px 22px 7px !important;
  background:
    radial-gradient(ellipse at 50% 0,#e4f4ff15,transparent 70%) padding-box,
    linear-gradient(140deg,#163650ef,#0b1c34f5 65%,#14213bef) padding-box,
    linear-gradient(115deg,#e8d2a4b3,#93c9e36b 30%,#aca9d75c 64%,#e8c68b9e) border-box !important;
  box-shadow: inset 0 1px 0 #f7f0dd24,0 12px 25px #01081766,0 0 20px #719fc51c !important;
  color: #eef5ff !important; -webkit-text-fill-color: #eef5ff !important;
  text-align: center !important; text-shadow: none !important;
  font: 700 12px/1.3 Inter,system-ui,sans-serif !important;
  letter-spacing: .2em !important; text-transform: uppercase !important;
  transform: none; animation: none;
}
${m}::before {
  content: "" !important; position: absolute !important; pointer-events: none !important;
  top: -1px !important; left: 18% !important; width: 64% !important; height: 1px !important;
  background: linear-gradient(90deg,transparent,#fff0c7cc,#b3e6fca1,transparent) !important;
}
${m}::after {
  content: "" !important; position: absolute !important; pointer-events: none !important;
  inset: auto 17% -12px !important; height: 7px !important; border-radius: 50% !important;
  background: radial-gradient(ellipse,#af8e5052,#31608324 45%,transparent 73%) !important;
  opacity: .8 !important;
}
${m} .avobs-motto-analysis {
  display: block !important; padding: 0 !important; margin: 0 !important;
  color: #e6eefb !important; -webkit-text-fill-color: #e6eefb !important;
  font: 700 clamp(10.5px,3vw,12px)/1.3 Inter,system-ui,sans-serif !important;
  letter-spacing: .2em !important; text-transform: uppercase !important; white-space: nowrap !important;
}
${m} strong {
  display: block !important; padding: 0 !important; margin: 0 !important;
  color: #f3d9a5 !important; -webkit-text-fill-color: #f3d9a5 !important;
  background: none !important; font: 600 clamp(21px,6.6vw,26px)/1.1 Georgia,"Times New Roman",serif !important;
  letter-spacing: .045em !important; text-transform: uppercase !important; white-space: nowrap !important;
  text-shadow: 0 1px 0 #684825,0 0 17px #e8c27d24 !important;
}
html.av-ultra-home-production body:not(.guide-page) #astrovip-hero #av-observatory-mobile .avobs-cta { margin-top: 16px !important; }
}
@media (max-width:820px) and (prefers-reduced-motion:no-preference) {
${m} { animation: av-motto-levitate 6.8s ease-in-out infinite; }
}
@media (max-width:820px) and (prefers-reduced-motion:reduce) {
${m} { animation: none !important; transform: none !important; }
}
@media (max-width:820px) and (forced-colors:active) {
${m} { border-color: CanvasText !important; background: Canvas !important; box-shadow: none !important; animation: none !important; transform: none !important; }
${m} :is(span,strong) { color: CanvasText !important; -webkit-text-fill-color: CanvasText !important; text-shadow: none !important; }
${m}::before, ${m}::after { display: none !important; }
}
@keyframes av-motto-levitate { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
</style>`;
