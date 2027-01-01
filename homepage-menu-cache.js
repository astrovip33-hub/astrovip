// Cache only resolved, public navigation markup within the current Worker isolate.
export function createCanonicalMenuCache({ttlMs=60_000, now=Date.now, limit=4}={}){
  const values=new Map();
  return async function getCanonicalMenu(assets,url){
    const origin=url.origin, stamp=now(), cached=values.get(origin);
    if(cached && stamp-cached.at<ttlMs)return cached.menu;
    const canonical=await assets.fetch(new Request(new URL('/index.html',origin)));
    if(!canonical.ok)return null;
    const source=await canonical.text();
    const match=source.match(/<nav aria-label="Navigare principală" class="menu" id="menu">([\s\S]*?)<\/nav>/);
    if(!match)return null;
    const menu={markup:match[1].replace(/<a href="(?:\/|#contact|\/#contact)">[^<]*<\/a>/g,'')};
    values.set(origin,{at:now(),menu});
    if(values.size>limit)values.delete(values.keys().next().value);
    return menu;
  };
}
export const getCanonicalMenu=createCanonicalMenuCache();
