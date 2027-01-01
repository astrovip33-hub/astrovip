"""Regression coverage for independent validated language editions (no MT or network)."""
import importlib.util
import json
import tempfile
import unittest
from pathlib import Path
from types import SimpleNamespace
from lxml import html

script = Path(__file__).parent / "i18n/localize.py"
spec = importlib.util.spec_from_file_location("av_localize", script)
loc = importlib.util.module_from_spec(spec)
spec.loader.exec_module(loc)

class LocalizationTests(unittest.TestCase):
    def test_partial_edition_is_atomic_and_links_to_existing_routes(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp)/"repo"; output=Path(tmp)/"out"
            routes=["/astrologie/","/numerologie/"]
            for route in routes:
                p=loc.path_for(root,route);p.parent.mkdir(parents=True)
                p.write_text("<html><body>Română 33</body></html>",encoding="utf-8")
            (root/"scripts").mkdir()
            home='<html><body><nav id="av-intl-menu"><a href="/astrologie/" hreflang="ro">Astrology</a><a href="/numerologie/" hreflang="ro">Numerology</a></nav></body></html>'
            for lang in loc.LANGS:
                p=root/lang/"index.html";p.parent.mkdir(parents=True)
                p.write_text(home,encoding="utf-8")
            manifest=Path(tmp)/"manifest.json";manifest.write_text(json.dumps(loc.manifest(root)),encoding="utf-8")
            for lang,selected in [("en",routes),("es",routes[:1])]:
                for route in selected:
                    p=loc.path_for(output/lang,route);p.parent.mkdir(parents=True)
                    p.write_text(f'<html lang="{lang}"><head><meta name="robots" content="noindex,follow"><link rel="canonical" href="https://astrovip.ro/{lang}{route}"></head><body><header id="av-local-header"><a lang="es" href="/es{route}">ES</a><a lang="en" href="/en{route}">EN</a></header><nav id="av-local-menu"></nav></body></html>',encoding="utf-8")
            args=SimpleNamespace(root=root,output=output,manifest=manifest,allow_partial=False)
            with self.assertRaises(RuntimeError):loc.assemble(args)
            self.assertEqual((root/"en/index.html").read_text(),home)
            args.allow_partial=True;loc.assemble(args)
            self.assertIn('href="/en/astrologie/"',(root/"en/index.html").read_text())
            self.assertEqual((root/"es/index.html").read_text(),home)
            page=html.parse(str(loc.path_for(root/"en",routes[0])))
            self.assertEqual(page.xpath('//a[@lang="es"]/@href'),["/es/"])
            self.assertEqual(page.xpath('//a[@lang="en"]/@href'),["/en/astrologie/"])
            self.assertEqual(loc.manifest(root)["routes"],routes)
            self.assertFalse(loc.path_for(root/"es",routes[0]).exists())
    def test_older_manifest_does_not_remove_untranslated_extra_link(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp)/"repo";output=Path(tmp)/"out"
            for route in ["/astrologie/","/extra/"]:
                p=loc.path_for(root,route);p.parent.mkdir(parents=True)
                p.write_text("<html><body>Română</body></html>",encoding="utf-8")
            (root/"scripts").mkdir()
            home='<html><body><nav id="av-intl-menu"><a href="/astrologie/" hreflang="ro">Astrology</a></nav><p class="av-intl-language-note">Some pages in Romanian.</p><a href="/extra/" hreflang="ro">Extra</a></body></html>'
            for lang in loc.LANGS:
                p=root/lang/"index.html";p.parent.mkdir(parents=True)
                p.write_text(home,encoding="utf-8")
            manifest_data=loc.manifest(root); self.assertIn("/extra/",manifest_data["routes"])
            manifest_data["routes"].remove("/extra/")
            del manifest_data["source_sha256"]["/extra/"]
            manifest=Path(tmp)/"manifest.json";manifest.write_text(json.dumps(manifest_data),encoding="utf-8")
            p=loc.path_for(output/"en","/astrologie/");p.parent.mkdir(parents=True)
            p.write_text('<html lang="en"><head><meta name="robots" content="noindex,follow"><link rel="canonical" href="https://astrovip.ro/en/astrologie/"></head><body><nav id="av-local-menu"></nav></body></html>',encoding="utf-8")
            loc.assemble(SimpleNamespace(root=root,output=output,manifest=manifest,allow_partial=True))
            result=(root/"en/index.html").read_text()
            self.assertIn('href="/en/astrologie/"',result)
            self.assertIn('href="/extra/" hreflang="ro"',result)
            self.assertIn('av-intl-language-note',result)
    def test_natal_chart_glossary_preserves_other_text(self):
        cases=[("en","Christmas Map 33","Natal Chart 33"),("es","Mapa de Navidad 33","Carta natal 33"),("it","Mappa di Natale 33","Tema natale 33"),("ru","Рождественской карты 33","Натальной карты 33"),("ar","خريطة عيد الميلاد 33","خريطة الميلاد الفلكية 33")]
        for lang,original,expected in cases:
            self.assertEqual(loc.repair_astrology_terms(lang,original),expected)
            self.assertTrue(loc.same_numbers(original,expected))
        self.assertEqual(loc.repair_astrology_terms("en","Christmas holiday"),"Christmas holiday")

    def test_chinese_glossary_does_not_invent_digits(self):
        model=loc.Model.__new__(loc.Model);model.lang="zh"
        model.segments=lambda value:[value]
        model._batch=lambda items,**kw: ["文本" for _ in items]
        result=model.translate(["Pătratul Vedic","Placidus"])
        self.assertEqual(result,["吠陀数字方格","普拉西德斯"])
        self.assertTrue(all(loc.same_numbers(source,target) for source,target in zip(["Pătratul Vedic","Placidus"],result)))

    def test_daily_snapshot_notice_preserves_date_and_current_source_link(self):
        for lang in loc.LANGS:
            doc=loc.parse('<html><body><main><div><h1>31 December 2026</h1><p>Old daily update claim.</p></div></main><script type="module" src="/assets/horoscop-client-20261021.js"></script></body></html>')
            loc.clarify_daily_snapshot(doc,"/horoscop-azi/",lang)
            loc.clarify_daily_snapshot(doc,"/horoscop-azi/",lang)
            self.assertEqual(doc.xpath("//h1/text()"),["31 December 2026"])
            self.assertEqual(doc.xpath('//*[@id="av-local-daily-note"]/a/@href'),["/horoscop-azi/"])
            self.assertEqual(len(doc.xpath('//*[@id="av-local-daily-note"]')),1)
            self.assertNotIn("Old daily update claim",loc.serialize(doc))
            self.assertNotIn("horoscop-client-",loc.serialize(doc))

    def test_daily_zodiac_signs_are_editorially_correct(self):
        for lang in loc.LANGS:
            source='<html><body><main><a href="/horoscop-azi/rac/" data-sign-link="3"><span>♋</span>Wrong</a><article><h3><a href="/horoscop-azi/rac/">Wrong</a></h3><p class="fine">Wrong</p><a class="daily-overview__link" href="/horoscop-azi/rac/">Wrong</a></article></main></body></html>'
            doc=loc.parse(source); loc.clarify_daily_signs(doc,lang)
            self.assertEqual(doc.xpath('//a[@data-sign-link]')[0].text_content(),"♋"+loc.DAILY_SIGNS[lang][3])
            self.assertNotIn("Wrong",loc.serialize(doc))

    def test_chinese_ascendant_label_preserves_numbers(self):
        glossary=loc.domain_glossary("zh")
        self.assertEqual(glossary["Ascendent în Săgetător"],"上升星座位于射手座")
        self.assertTrue(all(loc.same_numbers(source,target) for source,target in glossary.items()))
        self.assertEqual(len([s for s in glossary if s.startswith("Ascendent în ")]),12)

    def test_chinese_place_name_glossary(self):
        model=loc.Model.__new__(loc.Model);model.lang="zh"
        model.segments=lambda value:[value]
        model._batch=lambda items,**kw: ["文本" for _ in items]
        result=model.translate(["→ Călărași · reper Ferma Baciu"])
        self.assertEqual(result,["→ Călărași · 参考地点：Ferma Baciu"])

    def test_partial_edition_allows_unrelated_homepage_change(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp)/"repo";output=Path(tmp)/"out";route="/astrologie/"
            p=loc.path_for(root,route);p.parent.mkdir(parents=True)
            p.write_text("<html><body>Română</body></html>",encoding="utf-8")
            (root/"scripts").mkdir()
            home='<html><body><nav id="av-intl-menu"><a href="/astrologie/" hreflang="ro">Astrology</a></nav></body></html>'
            for lang in loc.LANGS:
                p=root/lang/"index.html";p.parent.mkdir(parents=True);p.write_text(home,encoding="utf-8")
            manifest=Path(tmp)/"manifest.json";manifest.write_text(json.dumps(loc.manifest(root)),encoding="utf-8")
            changed=home.replace("Astrology","Astrología")
            (root/"es/index.html").write_text(changed,encoding="utf-8")
            p=loc.path_for(output/"en",route);p.parent.mkdir(parents=True)
            p.write_text('<html lang="en"><head><meta name="robots" content="noindex,follow"><link rel="canonical" href="https://astrovip.ro/en/astrologie/"></head><body><nav id="av-local-menu"></nav></body></html>',encoding="utf-8")
            loc.assemble(SimpleNamespace(root=root,output=output,manifest=manifest,allow_partial=True))
            self.assertIn('href="/en/astrologie/"',(root/"en/index.html").read_text())
            self.assertEqual((root/"es/index.html").read_text(),changed)

    def test_chinese_anatomical_labels_and_roman_house_numbers(self):
        glossary=loc.domain_glossary("zh")
        self.assertEqual(glossary["torace · stomac"],"胸部 · 胃")
        self.assertEqual(glossary["Casa a VI-a"],"第六宫")
        self.assertTrue(all(loc.same_numbers(source,target) for source,target in glossary.items()))

    def test_numeric_retry_can_use_alternative_beam_without_weakening_gate(self):
        model=loc.Model.__new__(loc.Model);model.lang="zh"
        model.segments=lambda value:[value]
        attempts=[]
        def batch(items,**kwargs):
            attempts.append(kwargs)
            return ["文本" if kwargs.get("safe_numbers") else "文本7" for _ in items]
        model._batch=batch
        result=model.translate(["Mișcare simbolică"])
        self.assertEqual(result,["文本"])
        self.assertTrue(any(x.get("safe_numbers") for x in attempts))
        self.assertTrue(loc.same_numbers("Mișcare simbolică",result[0]))

if __name__=="__main__": unittest.main()
