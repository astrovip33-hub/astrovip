import{translate as tr}from"/assets/i18n-runtime.mjs?v=20270101-runtime2";

(function(){
'use strict';
const $=id=>document.getElementById(id);
const meanings={
1:'Inițiativă, autonomie și orientare spre începuturi.',
2:'Cooperare, receptivitate și atenție la relații.',
3:'Expresie, comunicare și creativitate.',
4:'Structură, disciplină și construcție pas cu pas.',
5:'Schimbare, mobilitate și nevoie de varietate.',
6:'Responsabilitate, armonie și grijă pentru ceilalți.',
7:'Analiză, introspecție și căutarea sensului.',
8:'Organizare, administrarea resurselor și rezultate concrete.',
9:'Sinteză, idealism și orientare către un tablou mai larg.',
11:'Număr maestru asociat în numerologie cu intuiția și inspirația.',
22:'Număr maestru asociat cu transformarea unei viziuni într-o structură concretă.',
33:'Număr maestru asociat cu responsabilitatea, susținerea și expresia compasiunii.'
};
function reduce(n){
  n=Math.abs(Number(n)||0);
  while(n>9 && n!==11 && n!==22 && n!==33){
    n=String(n).split('').reduce((a,d)=>a+Number(d),0);
  }
  return n;
}
function lifePath(date){
  const digits=date.replace(/\D/g,'');
  return reduce(digits.split('').reduce((a,d)=>a+Number(d),0));
}
function normalizeName(s){
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace(/[^A-Z]/g,'');
}
function nameNumber(name){
  const letters=normalizeName(name);
  if(!letters) return 0;
  let sum=0;
  for(const ch of letters){sum+=((ch.charCodeAt(0)-65)%9)+1;}
  return reduce(sum);
}
function personalYear(date){
  const d=new Date(date+'T12:00:00');
  if(isNaN(d)) return 0;
  const y=new Date().getFullYear();
  const raw=String(d.getDate())+String(d.getMonth()+1)+String(y);
  return reduce(raw.split('').reduce((a,x)=>a+Number(x),0));
}
function label(n){return tr(meanings[n]||'Indicator numerologic calculat din datele introduse.')}
function calculate(){
  const date=$('birthDate').value,name=$('fullName').value.trim();
  if(!date||!name) throw Error(tr('Completează data nașterii și numele.'));
  const life=lifePath(date), vibration=nameNumber(name), year=personalYear(date);
  if(!life||!vibration||!year) throw Error(tr('Datele introduse nu pot fi calculate.'));
  $('status').textContent=tr('Calculat');
  $('result').innerHTML='<div class="num-result"><article><small>'+tr('Calea Vieții')+'</small><strong>'+life+'</strong><span>'+label(life)+'</span></article><article><small>'+tr('Vibrația numelui')+'</small><strong>'+vibration+'</strong><span>'+label(vibration)+'</span></article><article><small>'+tr('An Personal')+' '+new Date().getFullYear()+'</small><strong>'+year+'</strong><span>'+label(year)+'</span></article></div><div class="num-explain"><b>'+tr('Metoda:')+'</b> '+tr('data nașterii este redusă numeric, iar numele este convertit prin sistemul pitagoreic. Numerele maestru 11, 22 și 33 sunt păstrate în reducerea finală.')+'</div>';
}
$('numForm').addEventListener('submit',e=>{e.preventDefault();try{calculate()}catch(err){alert(err.message)}});
$('demo').addEventListener('click',()=>{$('birthDate').value='1990-07-14';$('fullName').value='Maria Popescu';calculate()});
})();

