import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const engine=await readFile(new URL('../assets/vendor/astronomy-engine-2.1.19.min.js',import.meta.url),'utf8');
const candidate=await readFile(new URL('../assets/home-planetary-strip-live.js',import.meta.url),'utf8');
const baselinePath=process.env.AV_BASELINE_ORBIT;
const fixed=Date.parse('2026-12-31T19:00:00Z');
class FixedDate extends Date {constructor(...a){super(...(a.length?a:[fixed]))}static now(){return fixed}}
async function render(script){
 let html='',timerCount=0,meta='';
 const track={firstElementChild:{getBoundingClientRect:()=>({width:1000})},style:{setProperty(){}}};
 const strip={set innerHTML(value){html=value},querySelector:()=>track,hasAttribute:()=>true};
 const document={readyState:'complete',hidden:false,querySelector:()=>null,getElementById:()=>null,querySelectorAll(selector){return selector==='[data-av-home-planets]'?[strip]:selector==='[data-av-home-planets-meta]'?[{set textContent(v){meta=v}}]:[]},addEventListener(){}};
 const box={Date:FixedDate,console,document,setTimeout:(fn,delay)=>{timerCount++;return setTimeout(fn,delay)},requestIdleCallback:fn=>setTimeout(fn,0)};
 box.window=box;vm.createContext(box);vm.runInContext(engine,box);vm.runInContext(script,box);
 for(let i=0;i<100&&!html;i++)await new Promise(r=>setTimeout(r,10));
 return {html,meta,timerCount};
}
test('planet positions, signs, angles and timing remain populated with yielded tasks', async()=>{
 const result=await render(candidate);
 assert.match(result.html,/ASC/);assert.match(result.html,/MC/);
 for(const planet of ['Soare','Lună','Mercur','Venus','Marte','Jupiter','Saturn','Uranus','Neptun','Pluto'])assert.ok(result.html.includes(planet),planet);
 assert.match(result.meta,/București/);
 assert.ok(result.timerCount>=9,'calculations should yield between planets');
 if(baselinePath){const reference=await render(await readFile(baselinePath,'utf8'));assert.equal(result.html,reference.html);assert.equal(result.meta,reference.meta)}
});
