import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const groups = [
  [
    "home-header-footer-consolidated-20261229.css",
    [
      "header-polish-current-20261216.css",
      "header-brand-current-20261216.css",
      "footer-orbit-20261026-home-clean-20261111.css"
    ]
  ],
  [
    "home-footer-consolidated-20261229.css",
    [
      "footer-lux-compact-20261113.css",
      "footer-lux-fidelity-20261113.css",
      "av-footer-luxury-20261114.css"
    ]
  ]
];
let home=readFileSync('index.html','utf8');
for(const [dest,files] of groups){
 const css=files.map(f=>`/* Source: ${f} */\n`+readFileSync('assets/'+f,'utf8').replace(/^\uFEFF/,'')).join('\n\n')+'\n';
 writeFileSync('assets/'+dest,css);
 const hash=createHash('sha256').update(css).digest('hex').slice(0,12);
 const marker='/assets/'+dest+'?v=';
 const start=home.indexOf(marker);
 if(start<0)throw new Error('Missing stylesheet link '+dest);
 const end=home.indexOf('"',start);
 home=home.slice(0,start)+marker+hash+home.slice(end);
}
writeFileSync('index.html',home);
