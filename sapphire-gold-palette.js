// AstroVip Sapphire Gold — single site-wide interface palette, based on the approved Hero CTA.
// Keep the exact CTA endpoints and vary luminance for shadows, contrast and metallic highlights.
// Warm white (Catalin, 2 Jan 2027): every white on the site becomes #FAF7F1.
const GOLD = [255,202,66], AMBER = [255,166,9];
const WARM_WHITE = [250,247,241]; // #FAF7F1
const WARM_WHITE_HEX = '#FAF7F1';
// Pure white and near-neutral near-whites used as "white" (e.g. #f5f9ff hero title,
// #f8fbff, #fffdf7). Deliberately NOT matched: ice-blue tints (#eef8ff, min<245),
// light grays (#eeeeee) and cream/gold highlights (#fff0c7, channel spread>12),
// which are distinct palette colors, not white.
function recolorWhite(r,g,b) {
  const min=Math.min(r,g,b),max=Math.max(r,g,b);
  return min>=245 && max-min<=12 ? WARM_WHITE : null;
}
const GOLD_GRADIENT = 'linear-gradient(180deg,#ffca42,#ffa609)';
function recolor(r,g,b) {
  const max=Math.max(r,g,b)/255,min=Math.min(r,g,b)/255,d=max-min,l=(max+min)/2;
  if (!d || l<.14) return null;
  const h=(max===r/255 ? ((g-b)/255/d+6)%6 : max===g/255 ? (b-r)/255/d+2 : (r-g)/255/d+4)*60;
  const s=d/(1-Math.abs(2*l-1));
  // Only decorative yellow/gold; do not recolor reds, oranges, greens, blues, or gray/white.
  if(h<32||h>66||s<.23||l>.945) return null;
  if (r===255 && ((g===202&&b===66)||(g===166&&b===9))) return [r,g,b];
  if(l>=.55&&l<.79&&max>=.80) return GOLD;
  if(l>=.46&&l<.55&&max>=.88&&s>.72) return AMBER;
  // Preserve luminance & saturation of muted/dark accents and pale metallic highlights.
  const hue=43.17, chroma=(1-Math.abs(2*l-1))*s,x=chroma*(1-Math.abs(hue/60%2-1)),m=l-chroma/2;
  return [chroma,x,0].map(v=>Math.round((v+m)*255));
}
const hex = n=>n.toString(16).padStart(2,'0');
function colorToken(t) {
  if(t[0]==='#') {
    let v=t.slice(1);if(v.length===3||v.length===4)v=[...v].map(c=>c+c).join('');
    if(v.length!==6&&v.length!==8)return t;
    const rgb=[0,2,4].map(i=>parseInt(v.slice(i,i+2),16));
    const c=recolorWhite(...rgb)||recolor(...rgb);
    return c?'#'+c.map(hex).join('')+v.slice(6):t;
  }
  const m=t.match(/^rgba?\(\s*(\d+(?:\.\d+)?%?)\s*[, ]\s*(\d+(?:\.\d+)?%?)\s*[, ]\s*(\d+(?:\.\d+)?%?)([\s\S]*)\)$/i);
  if(!m)return t;
  const n=m.slice(1,4).map(x=>x.endsWith('%')?Math.round(parseFloat(x)*2.55):Math.round(parseFloat(x)));
  if(n.some(x=>x<0||x>255))return t;
  const c=recolorWhite(...n)||recolor(...n); if(!c)return t;
  // Keep comma syntax or CSS modern space/slash syntax and original alpha.
  const separator=t.includes(',')?',':' ';
  return t.slice(0,t.indexOf('(')+1)+c.join(separator)+m[4]+')';
}
// Tokenize strings, data URLs, comments, and named selectors before considering colors.
const TOKENS=/\/\*[\s\S]*?\*\/|url\(\s*(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[^)]*)\s*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|linear-gradient\((?:rgba?\([^()]*\)|[^()])*\)|rgba?\([^()]*\)|#[\da-f]{8}(?![\w-])|#[\da-f]{6}(?![\w-])|#[\da-f]{4}(?![\w-])|#[\da-f]{3}(?![\w-])|(?<![-\w])white(?![-\w])|[{};]/gi;
function normalizedGradient(token) {
  const colors = [...token.matchAll(/#[\da-f]{8}(?![\w-])|#[\da-f]{6}(?![\w-])|#[\da-f]{4}(?![\w-])|#[\da-f]{3}(?![\w-])|rgba?\([^()]*\)/gi)].map(m=>m[0]);
  if (colors.length<2 || /\b(?:transparent|var|currentcolor)\b/i.test(token)) return null;
  // Only fully opaque, exclusively gold gradients (the previous CTA fills). Mixed blue/gold and dark gradients keep their structure.
  const isGold = c => {
    if(c.startsWith('#')) {let v=c.slice(1);if(v.length===3)v=[...v].map(x=>x+x).join('');if(v.length!==6)return false;const rgb=[0,2,4].map(i=>parseInt(v.slice(i,i+2),16));return Math.min(...rgb)>=0 && Math.max(...rgb)>=158 && !!recolor(...rgb);}
    const m=c.match(/^rgb\(\s*(\d+)\s*[, ]\s*(\d+)\s*[, ]\s*(\d+)\s*\)$/i);return !!m&&Math.max(...m.slice(1).map(Number))>=158&&!!recolor(...m.slice(1).map(Number));
  };
  if(!colors.every(isGold))return null;
  return GOLD_GRADIENT;
}
export function normalizeGold(css,inline=false) {
  let last=0,start=0,inValue=inline,depth=0;
  return css.replace(TOKENS,(token,offset)=>{
    const between=css.slice(last,offset);last=offset+token.length;
    if((inline||depth>0)&&!inValue&&between.includes(':'))inValue=true;
    if(token==='{'){depth++;inValue=false;start=last;return token;}
    if(token==='}'){depth=Math.max(0,depth-1);inValue=false;start=last;return token;}
    if(token===';'){inValue=inline;start=last;return token;}
    if(!inValue||(!inline&&depth===0))return token;
    // Avoid a nested :pseudo selector containing apparent hex ID colors.
    if(token[0]==='#'&&/^[^{};]*\{/.test(css.slice(last))&& !/^[\s\w-]*:/.test(css.slice(start,offset)))return token;
    if(/^linear-gradient\(/i.test(token))return normalizedGradient(token)||token.replace(/rgba?\([^()]*\)|#[\da-f]{3,8}(?![\w-])|(?<![-\w])white(?![-\w])/gi,t=>/^white$/i.test(t)?WARM_WHITE_HEX:colorToken(t));
    if(/^white$/i.test(token))return WARM_WHITE_HEX;
    return token[0]==='#'||/^rgba?\(/i.test(token)?colorToken(token):token;
  });
}
export function normalizeGoldAttribute(value) {const v=value.trim();return /^white$/i.test(v)?WARM_WHITE_HEX:colorToken(v);}
// Bumped so stylesheet URLs get a fresh av-gold cache-bust value with the warm white.
export const GOLD_RELEASE='20270102-alb-faf7f1';
