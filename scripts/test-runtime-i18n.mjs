import test from 'node:test';
import assert from 'node:assert/strict';
import {translate, runtimeText, localPath, locale} from '../assets/i18n-runtime.mjs';
test('localized calculator routes resolve the same implementation',()=>{
 for(const lang of ['en','es','it','zh','ar','ru'])assert.equal(localPath('/'+lang+'/puncte-mijlocii/'),'/puncte-mijlocii/');
 assert.equal(localPath('/puncte-mijlocii/'),'/puncte-mijlocii/');
 assert.equal(locale('zh-Hans'),'zh');
});
test('runtime translations preserve all numeric values',()=>{
 for(const lang of ['en','es','it','zh','ar','ru']){
  const src='12°34′ ♐ Săgetător / ☉ Soare · 0.500°';
  const translated=runtimeText(src,lang);
  assert.notEqual(translated,src,lang);
  assert.deepEqual(translated.match(/\d+/g),src.match(/\d+/g));
  const stats='efectuate · 14 contacte în orb ≤ 1.0°.';
  assert.deepEqual(runtimeText(stats,lang).match(/\d+/g),stats.match(/\d+/g));
  assert.notEqual(translate('Număr de destin',lang),'Număr de destin');
 }
 assert.equal(runtimeText('12°34′ ♐ Săgetător','ro'),'12°34′ ♐ Săgetător');
 assert.equal(translate('Rac','en'),'Cancer');
 assert.equal(translate('Săgetător','zh-Hans'),'射手座');
});
import vm from 'node:vm';
import fs from 'node:fs/promises';
test('numerology localized demo keeps original numbers and translates result',async()=>{
 const code=(await fs.readFile(new URL('../assets/numerology-localized.mjs',import.meta.url),'utf8')).replace(/^import[^;]+;/,'');
 const elements=new Map();
 function get(id){if(!elements.has(id))elements.set(id,{value:'',addEventListener(type,fn){this[type]=fn}});return elements.get(id)}
 let baseline;
 for(const lang of ['ro','en','es','it','zh','ar','ru']){
  elements.clear();
  vm.runInNewContext(code,{document:{getElementById:get},tr:x=>translate(x,lang),alert:msg=>{throw Error(msg)},Date});
  get('demo').click();
  const result=get('result').innerHTML;
  const nums=[...result.matchAll(/<strong>(\d+)<\/strong>/g)].map(m=>m[1]);
  assert.equal(nums.length,3,lang);
  assert.equal(nums[0],'4'); // 1990-07-14 -> 31 -> 4
  if(lang==='ro')baseline=nums;
  else assert.deepEqual(nums,baseline);
  assert.ok(result.includes(translate('Calea Vieții',lang)),lang);
 }
});
