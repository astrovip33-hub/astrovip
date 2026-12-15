(()=>{'use strict';const panels=[...document.querySelectorAll('[data-av-google-summary]')];if(!panels.length)return;
const roNumber=new Intl.NumberFormat('ro-RO',{minimumFractionDigits:1,maximumFractionDigits:1});
const roDate=new Intl.DateTimeFormat('ro-RO',{dateStyle:'long',timeZone:'Europe/Bucharest'});
fetch('/assets/google-reviews-summary.json',{headers:{accept:'application/json'},cache:'no-cache'}).then(response=>{if(!response.ok)throw Error('summary unavailable');return response.json()}).then(d=>{
 if(d?.version!==1||!['google_business_profile','owner_confirmed'].includes(d.source)||d.locationId!=='16838128769710198604'||!Number.isSafeInteger(d.reviewCount)||d.reviewCount<1||typeof d.verifiedAt!=='string')return;
 if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z$/.test(d.verifiedAt))return;
 const official=d.source==='google_business_profile';if(official&&(!Number.isFinite(d.rating)||d.rating<1||d.rating>5))return;
 const stamp=Date.parse(d.verifiedAt);if(!Number.isFinite(stamp)||stamp>Date.now()+300000)return;
 for(const panel of panels){const row=panel.querySelector('[data-av-google-summary-row]');if(!row)continue;
 const r=row.querySelector('[data-av-google-rating]'),c=row.querySelector('[data-av-google-count]'),time=row.querySelector('[data-av-google-date]');
 const sep=row.querySelector('[data-av-google-separator]'),method=row.querySelector('[data-av-google-method]');
 if(!r||!c||!time||!sep||!method)continue;r.textContent=official?roNumber.format(d.rating)+'/5':'';r.hidden=!official;sep.hidden=!official;method.textContent=official?'Verificat în Google la':'Confirmat de AstroVip la';
 c.textContent=String(d.reviewCount)+(d.reviewCount===1?' recenzie pe Google':' recenzii pe Google');
 time.dateTime=d.verifiedAt;time.textContent=roDate.format(stamp);
 row.hidden=false;panel.querySelector('[data-av-google-fallback]')?.setAttribute('hidden','');}
}).catch(()=>{});})();
