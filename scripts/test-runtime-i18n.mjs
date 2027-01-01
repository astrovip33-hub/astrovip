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
