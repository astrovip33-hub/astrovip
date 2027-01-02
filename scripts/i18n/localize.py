#!/usr/bin/env python3
"""Generate static, machine-translated editions of all localized menu destinations.

The Romanian sources remain authoritative. No translation request is made at
page-view time. Generated pages are deliberately noindex until editorial QA.
"""
import argparse
import copy
import hashlib
import json
import re
import sys
import unicodedata
from pathlib import Path
from urllib.parse import urljoin, urlsplit, urlunsplit

from lxml import etree, html

ORIGIN = "https://astrovip.ro"
LANGS = ("es", "en", "it", "zh", "ar", "ru")
HTML_LANG = {"zh": "zh-Hans"}
NATIVE = {"ro": "Română", "es": "Español", "en": "English", "it": "Italiano", "zh": "中文", "ar": "العربية", "ru": "Русский"}
FLAGS = {"ro":"ro","es":"es","en":"us","it":"it","zh":"cn","ar":"sa","ru":"ru"}
UI = {
    "es": ("Menú", "Página en rumano", "Traducción automática del original rumano. Los resultados interactivos conservan su idioma original."),
    "en": ("Menu", "Page in Romanian", "Automatically translated from Romanian. Interactive results retain their original language."),
    "it": ("Menu", "Pagina in rumeno", "Traduzione automatica dall’originale rumeno. I risultati interattivi mantengono la lingua originale."),
    "zh": ("菜单", "罗马尼亚语页面", "由罗马尼亚语原文自动翻译。交互式工具的结果保留原始语言。"),
    "ar": ("القائمة", "صفحة باللغة الرومانية", "ترجمة آلية من النص الروماني الأصلي. تحتفظ النتائج التفاعلية بلغتها الأصلية."),
    "ru": ("Меню", "Страница на румынском", "Автоматический перевод с румынского. Результаты интерактивных инструментов сохраняют исходный язык."),
}
# Daily horoscopes are translated snapshots, not a live translation service.
# Keep the date in the heading, correct the introductory copy and link to
# the Romanian edition that is regenerated daily.
DAILY_COPY = {
    "en": ("Horoscope for all 12 zodiac signs: love, money, career, health and energy.", "This translation reflects the date shown above. The Romanian edition is updated daily.", "Read the current horoscope in Romanian"),
    "es": ("Horóscopo para los 12 signos del zodiaco: amor, dinero, carrera, salud y energía.", "Esta traducción corresponde a la fecha indicada arriba. La edición en rumano se actualiza a diario.", "Leer el horóscopo actual en rumano"),
    "it": ("Oroscopo per tutti i 12 segni zodiacali: amore, denaro, carriera, salute ed energia.", "Questa traduzione si riferisce alla data indicata sopra. L’edizione in romeno viene aggiornata ogni giorno.", "Leggi l’oroscopo aggiornato in romeno"),
    "zh": ("12 星座运势：爱情、财运、事业、健康与活力。", "本译文对应上方所示日期。罗马尼亚语版本每日更新。", "阅读最新的罗马尼亚语运势"),
    "ar": ("توقعات الأبراج الـ12: الحب والمال والعمل والصحة والطاقة.", "تخص هذه الترجمة التاريخ الموضح أعلاه. يجري تحديث النسخة الرومانية يوميًا.", "اقرأ توقعات اليوم بالرومانية"),
    "ru": ("Гороскоп для всех 12 знаков зодиака: любовь, деньги, карьера, здоровье и энергия.", "Этот перевод соответствует указанной выше дате. Версия на румынском обновляется ежедневно.", "Читать актуальный гороскоп на румынском"),
}

DAILY_SIGNS = {
    "en": ("Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius","Capricorn","Aquarius","Pisces"),
    "es": ("Aries","Tauro","Géminis","Cáncer","Leo","Virgo","Libra","Escorpio","Sagitario","Capricornio","Acuario","Piscis"),
    "it": ("Ariete","Toro","Gemelli","Cancro","Leone","Vergine","Bilancia","Scorpione","Sagittario","Capricorno","Acquario","Pesci"),
    "zh": ("白羊座","金牛座","双子座","巨蟹座","狮子座","处女座","天秤座","天蝎座","射手座","摩羯座","水瓶座","双鱼座"),
    "ar": ("الحمل","الثور","الجوزاء","السرطان","الأسد","العذراء","الميزان","العقرب","القوس","الجدي","الدلو","الحوت"),
    "ru": ("Овен","Телец","Близнецы","Рак","Лев","Дева","Весы","Скорпион","Стрелец","Козерог","Водолей","Рыбы"),
}
DAILY_SLUGS = ("berbec","taur","gemeni","rac","leu","fecioara","balanta","scorpion","sagetator","capricorn","varsator","pesti")
DAILY_LABELS = {
    "en": ("Horoscope · {}", "Read the full horoscope", "Full interpretation: love, money, career, health, energy, decans and planetary influences."),
    "es": ("Horóscopo · {}", "Leer el horóscopo completo", "Interpretación completa: amor, dinero, carrera, salud, energía, decanatos e influencias planetarias."),
    "it": ("Oroscopo · {}", "Leggi l’oroscopo completo", "Interpretazione completa: amore, denaro, carriera, salute, energia, decani e influenze planetarie."),
    "zh": ("运势 · {}", "阅读完整运势", "完整解读：爱情、财运、事业、健康、活力、十度区间及行星影响。"),
    "ar": ("توقعات · {}", "اقرأ التوقعات كاملة", "التفسير الكامل: الحب والمال والعمل والصحة والطاقة والعشريات وتأثيرات الكواكب."),
    "ru": ("Гороскоп · {}", "Читать полный гороскоп", "Полная интерпретация: любовь, деньги, карьера, здоровье, энергия, декады и влияние планет."),
}

def clarify_daily_signs(doc, lang):
    names=dict(zip(DAILY_SLUGS,DAILY_SIGNS[lang]))
    title,cta,description=DAILY_LABELS[lang]
    for anchor in doc.xpath('//main//a[@data-sign-link] | //main//h3/a | //main//a[contains(@class,"daily-overview__link")]'):
        slug=urlsplit(anchor.get("href","")).path.rstrip("/").rsplit("/",1)[-1]
        if slug not in names:
            continue
        name=names[slug]
        if anchor.get("data-sign-link") is not None:
            icon=anchor.find("span")
            if icon is not None:
                icon.tail=name
            else:
                anchor.text=name
        elif anchor.getparent().tag=="h3":
            anchor.text=title.format(name)
            article=anchor.getparent().getparent()
            for paragraph in article.xpath('./p[contains(@class,"fine")]'):
                paragraph.text=description
        else:
            anchor.text=cta


def clarify_daily_snapshot(doc, route, lang):
    if route != "/horoscop-azi/":
        return
    headings = doc.xpath("//main//h1")
    if not headings:
        raise RuntimeError("Daily horoscope heading not found")
    heading = headings[0]
    # The Romanian live client reloads a stale date. A static translated
    # snapshot would otherwise reload indefinitely on every subsequent day.
    for script in doc.xpath('//script[contains(@src,"/assets/horoscop-client-")]'):
        script.getparent().remove(script)
    intro, message, link = DAILY_COPY[lang]
    for old in doc.xpath('//*[@id="av-local-daily-note"]'):
        old.getparent().remove(old)
    paragraphs = heading.getparent().xpath("./p")
    if paragraphs:
        paragraph = paragraphs[0]
        paragraph.clear(keep_tail=True)
        paragraph.text = intro
    note = html.Element("p", id="av-local-daily-note", role="note")
    note.text = message + " "
    etree.SubElement(note, "a", href="/horoscop-azi/", hreflang="ro").text = link
    heading.addnext(note)
    clarify_daily_signs(doc, lang)

SKIP_TAGS = {"script", "style", "code", "pre", "kbd", "samp", "math", "svg", "noscript", "textarea"}
TRANSLATED_ATTRS = ("title", "alt", "aria-label", "aria-description", "placeholder")
NUM = re.compile(r"[0-9]+")
SPLIT_NUM = re.compile(r"(\d+(?:[.,:/°′″'’–-]\d+)*\s*(?:%|°|′|″|lei|RON)?)", re.I)
WORD = re.compile(r"[^\W\d_]", re.UNICODE)


def parse(text):
    return html.document_fromstring(text, parser=html.HTMLParser(encoding="utf-8", remove_comments=False))


def serialize(doc):
    return html.tostring(doc, encoding="unicode", method="html", doctype="<!doctype html>")


def path_for(root, route):
    route = urlsplit(route).path
    return root / route.strip("/") / "index.html"


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def menu_node(doc):
    return doc.xpath('//nav[@id="av-intl-menu"]')[0]


def canonical_route(href, base="/"):
    u = urlsplit(urljoin(ORIGIN + base, href))
    if u.netloc not in ("astrovip.ro", "www.astrovip.ro"):
        return None
    p = u.path
    if p.endswith("/index.html"):
        p = p[:-10]
    if not p.endswith("/") and "." not in p.rsplit("/", 1)[-1]:
        p += "/"
    return p


def manifest(root):
    routes = set()
    homes = {}
    for lang in LANGS:
        p = root / lang / "index.html"
        homes[lang] = digest(p)
        home = parse(p.read_text(encoding="utf-8"))
        # Collect both the main menu and other homepage links (e.g. the
        # presidents, earthquake and Local Space study category pages).
        menu_node(home)  # fail if the required navigation is missing
        for a in home.xpath('//a[@hreflang="ro"]'):
            r = canonical_route(a.get("href", ""))
            if not r or r == "/":
                continue
            routes.add(r)
    # Include previously translated routes even when only some editions have
    # already been published. A partially translated site must not lose pages.
    old = root / "scripts/i18n_routes.json"
    if old.is_file():
        routes.update(json.loads(old.read_text(encoding="utf-8"))["routes"])
    if not routes:
        raise RuntimeError("No Romanian menu routes found")
    missing = [r for r in sorted(routes) if not path_for(root, r).is_file()]
    if missing:
        raise RuntimeError("Missing Romanian source pages: " + ", ".join(missing))
    return {"routes": sorted(routes), "source_sha256": {r:digest(path_for(root,r)) for r in sorted(routes)}, "home_sha256": homes}


def is_text(value):
    if not value or not WORD.search(value):
        return False
    s = value.strip()
    if s in ("AstroVip", "ASTROVIP", "© AstroVip", "WhatsApp", "Email", "Facebook", "Instagram", "TikTok", "YouTube", "LinkedIn", "Stripe", "Google", "MC", "ASC", "IC", "DESC", "UTC", "GMT"):
        return False
    if re.fullmatch(r"https?://\S+|\S+@\S+|[#@][\w.-]+", s):
        return False
    return True


def blocked(node):
    if not isinstance(node.tag, str):
        return True
    return any(str(x.tag).lower() in SKIP_TAGS or x.get("translate") == "no" for x in (node, *node.iterancestors()))


def units(doc):
    """Include actual text nodes and user-facing attribute strings; never mutate executable code."""
    for node in doc.iter():
        if not isinstance(node.tag, str):
            continue
        if not blocked(node):
            if is_text(node.text):
                yield node, "text", node.text
            for name in TRANSLATED_ATTRS:
                v = node.get(name)
                if is_text(v):
                    yield node, name, v
            if node.tag == "input" and node.get("type") in ("submit", "button", "reset") and is_text(node.get("value")):
                yield node, "value", node.get("value")
            if node.tag == "meta":
                key = node.get("name", node.get("property", "")).lower()
                if key in ("description", "og:title", "og:description", "twitter:title", "twitter:description", "keywords") and is_text(node.get("content")):
                    yield node, "content", node.get("content")
        if node.getparent() is not None and not blocked(node.getparent()) and is_text(node.tail):
            yield node, "tail", node.tail


def core(value):
    return re.sub(r"\s+", " ", value).strip()


def same_numbers(a, b):
    return NUM.findall(a) == NUM.findall(b)


# Narrow, reviewed glossary for recurrent machine-translation errors found in
# actual AstroVip editions. Do not replace the word Christmas in other contexts.
NATAL_TERMS = {
    "en": [(r"\bChristmas\s+(?:map|chart|card)\b", "natal chart"),
           (r"\b(?:birth|native)\s+(?:map|card)\b", "natal chart"),
           (r"\bsun arks?\b", "solar arcs"),
           (r"\bfree computers\b", "free calculators"),
           (r"\bastrological computers\b", "astrological calculators"),
           (r"\bfunctional computers\b", "functional calculators"),
           (r"\bopen the computer\b", "open the calculator"),
           (r"\bthe right computer\b", "the right calculator"),
           (r"\bAstroVip computers\b", "AstroVip calculators"),
           (r"\bdedicated computer engines\b", "dedicated calculation engines"),
           (r"\blabel a guide as a computer\b", "label a guide as a calculator")],
    "es": [(r"\b(?:mapa|carta)\s+de\s+Navidad\b", "carta natal")],
    "it": [(r"\b(?:mappa|carta)\s+di\s+Natale\b", "tema natale")],
    "ru": [(r"\bРождественская карта\b", "натальная карта"),
           (r"\bРождественской карты\b", "натальной карты"),
           (r"\bРождественскую карту\b", "натальную карту")],
    "ar": [(r"خريطة عيد الميلاد", "خريطة الميلاد الفلكية")],
}

CURRENCY_TERMS = [(r"(\d[\d.,]*)\s*(?:Rías|рублей|руб\.?|ليرة|جنيه|lire|libras|lei)(?![^\W\d_])", r"\1 RON")]
ZODIAC_TERMS = {
    "en": [(r"\ball the Zodies\b", "all the zodiac signs"),
           (r"\ball the 12 zodiac\b", "all 12 zodiac signs"),
           (r"\b12 Zodiac\b", "12 zodiac signs"),
           (r"\bsolar zodia\b", "solar sign")],
    "es": [(r"\btodos los zodios\b", "todos los signos del zodiaco"),
           (r"\blos 12 zodiacos\b", "los 12 signos del zodiaco"),
           (r"\bzodías\b", "signos del zodiaco")],
    "it": [(r"\btutti gli astroVip\b", "tutti i segni zodiacali AstroVip"),
           (r"\bzodiachi\b", "segni zodiacali")],
    "ar": [(r"جميع النجوم", "جميع الأبراج"), (r"12 النجوم", "الأبراج الـ12")],
    "ru": [(r"все зодиаки", "все знаки зодиака"), (r"12 звезд", "12 знаков зодиака")],
}
def repair_astrology_terms(lang, value):
    value = value.replace("Smith Smith", "Cătălin Smaranda")
    for pattern, replacement in CURRENCY_TERMS + ZODIAC_TERMS.get(lang, ()):
        value = re.sub(pattern, replacement, value)
    for pattern, replacement in NATAL_TERMS.get(lang, ()):
        def preserve_case(match):
            original = match.group(0)
            if original.isupper():
                return replacement.upper()
            if lang == "en" and original.istitle():
                return replacement.title()
            return replacement[:1].upper() + replacement[1:] if original[:1].isupper() else replacement
        value = re.sub(pattern, preserve_case, value, flags=re.I)
    return value


def domain_glossary(lang):
    # Reviewed translations of standalone chart labels and combinations.
    # A model occasionally hallucinates an Arabic digit inside these labels.
    if lang != "zh":
        return {}
    glossary = {"Pătratul Vedic":"吠陀数字方格","Placidus":"普拉西德斯","Koch":"科赫宫位制",
                "Ascendent":"上升星座","Soare":"太阳","Lună":"月亮","Mijlocul Cerului":"天顶",
                "Harta natală":"本命星盘","Hartă natală":"本命星盘","Arce Solare":"太阳弧推运",
                "Puncte Mijlocii":"中点","Puncte mijlocii":"中点","Revoluție Solară":"太阳返照",
                "Revoluție Lunară":"月亮返照"}
    glossary.update({
        "cap · față":"头部 · 面部","gât · zona cervicală":"颈部 · 颈椎区域",
        "brațe · mâini · respirație":"手臂 · 手部 · 呼吸","torace · stomac":"胸部 · 胃",
        "inimă · spate":"心脏 · 背部","abdomen · digestie":"腹部 · 消化",
        "zona lombară · rinichi":"腰部 · 肾脏","aparat reproducător":"生殖系统",
        "șolduri · coapse":"髋部 · 大腿","genunchi · structură":"膝部 · 结构",
        "gambe · circulație":"小腿 · 循环","picioare":"足部",
        "Astrologie Medicală":"医学占星术（历史传统）",
        "această pagină nu oferă diagnostic, tratament, prognostic medical sau recomandări de sănătate. Astrologia medicală este prezentată exclusiv ca tradiție istorică și sistem simbolic. Pentru orice problemă de sănătate, investigație, tratament sau urgență, adresează-te unui profesionist medical.":"本页面不提供诊断、治疗、医学预后或健康建议。医学占星术仅作为历史传统和象征体系呈现。任何健康问题、检查、治疗或紧急情况，请咨询医疗专业人员。",

        "Această pagină nu oferă diagnostic, tratament, prognostic medical sau recomandări de sănătate.":"本页面不提供诊断、治疗、医学预后或健康建议。",
        "aceste corespondențe sunt prezentate ca":"这些对应关系仅作为",
    })
    for roman,han in zip(("I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"),("一","二","三","四","五","六","七","八","九","十","十一","十二")):
        glossary["Casa "+roman]="第"+han+"宫"
        glossary["Casa a "+roman+"-a"]="第"+han+"宫"
    romanian=("Berbec","Taur","Gemeni","Rac","Leu","Fecioară","Balanță","Scorpion","Săgetător","Capricorn","Vărsător","Pești")
    for sign, translated in zip(romanian,DAILY_SIGNS["zh"]):
        glossary[sign]=translated
        for prefix, target in (("Ascendent","上升星座"),("Soare","太阳"),("Lună","月亮"),("MC","天顶"),("Venus","金星"),("Marte","火星"),("Mercur","水星"),("Jupiter","木星"),("Saturn","土星"),("Uranus","天王星"),("Neptun","海王星"),("Pluto","冥王星")):
            glossary[prefix+" în "+sign]=target+"位于"+translated
    return glossary


class Model:
    def __init__(self, path, lang):
        import ctranslate2
        import transformers
        self.lang = lang
        self.translator = ctranslate2.Translator(str(path), device="cpu", compute_type="int8", inter_threads=1, intra_threads=4)
        self.tokenizer = transformers.AutoTokenizer.from_pretrained("facebook/m2m100_418M", trust_remote_code=False)
        self.tokenizer.src_lang = "ro"
        self.prefix = [self.tokenizer.lang_code_to_token[lang]]
        # Only used when ordinary decoding changed or invented a digit.
        # Forbid every vocabulary token containing an ASCII digit, not just
        # individual digit tokens (the model also has multi-digit tokens).
        self.digit_tokens = [[token] for token in self.tokenizer.get_vocab() if NUM.search(token)]

    def _batch(self, items, *, forbid_digits=False, safe_numbers=False):
        tokens = [self.tokenizer.convert_ids_to_tokens(self.tokenizer.encode(x, add_special_tokens=True)) for x in items]
        if any(len(x)>500 for x in tokens):
            raise RuntimeError("Text unit exceeded safe tokenizer length")
        options = {"suppress_sequences": self.digit_tokens} if forbid_digits else {}
        # On numerical validation failures, inspect multiple beam candidates
        # rather than treating an empty first choice as the only translation.
        if safe_numbers:
            options["num_hypotheses"] = 4
        result = self.translator.translate_batch(tokens, target_prefix=[self.prefix]*len(items), beam_size=4 if safe_numbers else 2, max_batch_size=16, max_decoding_length=700, repetition_penalty=1.05, **options)
        out=[]
        for source,r in zip(items,result):
            candidates=[self.tokenizer.decode(self.tokenizer.convert_tokens_to_ids(h[1:]), skip_special_tokens=True).strip() for h in r.hypotheses]
            out.append(next((v for v in candidates if v and same_numbers(source,v)), candidates[0] if candidates else "") if safe_numbers else candidates[0])
        return out

    def segments(self, value):
        if len(self.tokenizer.encode(value)) <= 450:
            return [value]
        words = value.split()
        chunks, chunk = [], []
        for word in words:
            trial = " ".join(chunk + [word])
            if chunk and len(self.tokenizer.encode(trial)) > 350:
                chunks.append(" ".join(chunk))
                chunk = []
            chunk.append(word)
        if chunk:
            chunks.append(" ".join(chunk))
        return chunks

    def translate(self, values):
        protected = (("Cătălin Smaranda", "ZXQNAMEQXZ"), ("AstroVip", "ZXQBRANDQXZ"))
        originals = values
        values = []
        for v in originals:
            for name, token in protected:
                v = v.replace(name, token)
            values.append(v)
        # Domain glossary for terms reported by the zh numeric-safety gate.
        # These are reviewed translations, not relaxed numerical validation.
        glossary = domain_glossary(self.lang)
        if self.lang == "zh":
            # Local Space map references are place names, not numerical facts.
            # Translate the label while preserving the original toponym.
            for value in values:
                match = re.fullmatch(r"→ (.+?) · reper (.+)", value)
                if match:
                    glossary[value] = "→ " + match.group(1) + " · 参考地点：" + match.group(2)
        pieces, lengths = [], []
        for value in values:
            parts = [] if value in glossary else self.segments(value)
            pieces.extend(parts)
            lengths.append(len(parts))
        outputs=[]
        for i in range(0,len(pieces),16):
            outputs.extend(self._batch(pieces[i:i+16]))
        out, i = [],0
        for value, n in zip(values,lengths):
            translated = glossary.get(value, " ".join(outputs[i:i+n]).strip())
            i += n
            if not translated or not same_numbers(value,translated):
                # Translate around numeric data rather than letting an MT model
                # modify dates, degrees, money, or other factual quantities.
                fragments = SPLIT_NUM.split(value)
                for j in range(0,len(fragments),2):
                    part=fragments[j]
                    if not is_text(part):
                        continue
                    # A second ordinary translation simply repeats the same
                    # invalid hypothesis (e.g. VII becomes 7 or a model adds
                    # an unrelated number). Decode digit-free text without
                    # digit tokens; literal numeric fragments remain untouched.
                    if core(part) in glossary:
                        result=glossary[core(part)]
                    else:
                        segments=self.segments(core(part))
                        result=" ".join(self._batch(segments, safe_numbers=True)).strip()
                        if not result or NUM.search(result):
                            result=" ".join(self._batch(segments, forbid_digits=True, safe_numbers=True)).strip()
                    if not result or NUM.search(result):
                        raise RuntimeError("Numeric preservation failed: " + value[:100])
                    fragments[j]=part[:len(part)-len(part.lstrip())]+result+part[len(part.rstrip()):]
                translated="".join(fragments).strip()
            for name, token in protected:
                translated = translated.replace(token, name)
            translated = repair_astrology_terms(self.lang, translated)
            if not translated or not same_numbers(value,translated):
                raise RuntimeError("Translation failed invariant: " + value[:100])
            out.append(translated)
        return out


def normalize_url(value, source, lang, routes, localize=False):
    if not value or value.startswith(("#","data:","blob:","mailto:","tel:","javascript:")):
        return value
    u=urlsplit(urljoin(ORIGIN+source,value))
    if u.netloc not in ("astrovip.ro","www.astrovip.ro"):
        return value
    p=u.path
    if localize:
        route=canonical_route(value,source)
        if route == "/":
            p=f"/{lang}/"
        elif route in routes:
            p=f"/{lang}"+route
    return urlunsplit(("","",p,u.query,u.fragment))


def rewrite_links(doc, source, lang, routes):
    for node in doc.xpath('//*[@href or @src or @poster or @data-src or @srcset or @action]'):
        for attr in ("href","src","poster","data-src","action"):
            val=node.get(attr)
            if not val:
                continue
            # Only navigation anchors are changed to another language. Assets
            # and backend endpoints remain the same.
            if node.tag=="a" and attr=="href":
                target=canonical_route(val,source)
                if target and target not in routes and target != "/" and target.endswith("/") and not re.match(r"^/(?:en|es|it|zh|ar|ru)(?:/|$)",target):
                    node.set("hreflang","ro")
                    node.set("title",UI[lang][1])
                elif target in routes or target=="/":
                    node.attrib.pop("hreflang",None)
                node.set(attr,normalize_url(val,source,lang,routes,True))
            else:
                node.set(attr,normalize_url(val,source,lang,routes))
        if node.get("srcset") and not node.get("srcset").startswith("data:"):
            srcset=[]
            for candidate in node.get("srcset").split(","):
                bits=candidate.strip().split(maxsplit=1)
                if bits:
                    srcset.append(normalize_url(bits[0],source,lang,routes)+(" "+bits[1] if len(bits)>1 else ""))
            node.set("srcset",", ".join(srcset))


def local_menu(home, lang, route, routes):
    nav=copy.deepcopy(menu_node(home))
    nav.attrib.pop("inert",None)
    nav.set("id","av-local-menu")
    nav.set("class","av-local-menu")
    for region in nav.xpath('.//*[contains(concat(" ",normalize-space(@class)," ")," av-pro-menu-head ") or contains(concat(" ",normalize-space(@class)," ")," av-intl-language-note ")]'):
        region.getparent().remove(region)
    for a in nav.xpath('.//a[@href]'):
        v=a.get("href")
        if a.get("hreflang")=="ro":
            target=canonical_route(v)
            if target not in routes:
                raise RuntimeError("Menu route not generated: "+v)
            a.set("href",normalize_url(v,"/",lang,routes,True))
            a.attrib.pop("hreflang",None)
            a.attrib.pop("title",None)
        elif v.startswith("#"):
            a.set("href",f"/{lang}/"+v)
        elif a.get("lang") in (*LANGS,"ro","zh-Hans"):
            language=a.get("lang").split("-")[0]
            a.set("href",route if language=="ro" else "/"+language+route)
    return nav


def header_for(home,lang,route,routes):
    header=html.Element("header",id="av-local-header",role="banner")
    header.set("dir","rtl" if lang=="ar" else "ltr")
    brand=etree.SubElement(header,"a",href=f"/{lang}/",attrib={"class":"av-local-brand","aria-label":"AstroVip"})
    brand.text="AstroVip"
    flags=etree.SubElement(header,"nav",attrib={"class":"av-local-flags","aria-label":{"es":"Idiomas","en":"Languages","it":"Lingue","zh":"语言","ar":"اللغات","ru":"Языки"}[lang]})
    for code in ("es","en","it","zh","ar","ru","ro"):
        a=etree.SubElement(flags,"a",href=route if code=="ro" else "/"+code+route,lang=HTML_LANG.get(code,code),title=NATIVE[code],attrib={"aria-label":NATIVE[code],"data-lang":code})
        if code==lang:
            a.set("aria-current","page")
        image=etree.SubElement(a,"img",src="/assets/flag-"+FLAGS[code]+".svg",alt="",width="24",height="16",decoding="async")
    dropdown=etree.SubElement(header,"details",attrib={"class":"av-local-dropdown"})
    summary=etree.SubElement(dropdown,"summary",attrib={"aria-label":UI[lang][0]})
    summary.text=UI[lang][0]
    dropdown.append(local_menu(home,lang,route,routes))
    return header


def build_page(source_text, home, route, lang, routes, translate):
    doc=parse(source_text)
    doc.set("lang",HTML_LANG.get(lang,lang))
    doc.set("dir","rtl" if lang=="ar" else "ltr")
    todo=list(units(doc))
    mapped=translate(list(dict.fromkeys(core(v) for _,_,v in todo)))
    for node, attr, old in todo:
        result=mapped[core(old)]
        if not result or not same_numbers(core(old),result):
            raise RuntimeError("Missing/invalid translated text in "+route)
        new=old[:len(old)-len(old.lstrip())]+result+old[len(old.rstrip()):]
        if attr in ("text","tail"):
            setattr(node,attr,new)
        else:
            node.set(attr,new)
    rewrite_links(doc,route,lang,routes)
    clarify_daily_snapshot(doc,route,lang)
    head=doc.find("head")
    canonical=ORIGIN+"/"+lang+route
    for node in head.xpath('./link[@rel="canonical" or @hreflang] | ./meta[translate(@name,"ABCDEFGHIJKLMNOPQRSTUVWXYZ","abcdefghijklmnopqrstuvwxyz")="robots"]'):
        node.getparent().remove(node)
    etree.SubElement(head,"meta",name="robots",content="noindex,follow")
    etree.SubElement(head,"link",rel="canonical",href=canonical)
    etree.SubElement(head,"link",rel="stylesheet",href="/assets/i18n-internal-nav.css?v=1")
    for meta in head.xpath('./meta[@property="og:url"]'):
        meta.set("content",canonical)
    for meta in head.xpath('./meta[@property="og:locale"]'):
        meta.set("content",{"en":"en_US","es":"es_ES","it":"it_IT","zh":"zh_CN","ar":"ar_SA","ru":"ru_RU"}[lang])
    # Do not publish Romanian structured claims under a translated URL.
    for script in doc.xpath('//script[@type="application/ld+json"]'):
        script.getparent().remove(script)
    body=doc.find("body")
    new=header_for(home,lang,route,routes)
    candidates=body.xpath('.//header[.//nav and .//a[contains(@class,"brand") or contains(@class,"logo")]]')
    if candidates:
        first=candidates[0]
        first.getparent().replace(first,new)
    else:
        body.insert(0,new)
    note=html.Element("p",attrib={"class":"av-local-translation-note"})
    note.text=UI[lang][2]
    new.addnext(note)
    return serialize(doc),len(todo)


def collect(args):
    data=manifest(args.root)
    args.output.mkdir(parents=True,exist_ok=True)
    (args.output/"manifest.json").write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding="utf-8")
    print("Validated",len(data["routes"]),"Romanian menu routes")


def render(args):
    data=json.loads(args.manifest.read_text(encoding="utf-8"))
    routes=set(data["routes"])
    home=parse((args.root/args.lang/"index.html").read_text(encoding="utf-8"))
    model=Model(args.model,args.lang)
    dictionary={}
    def translate(values):
        missing=[s for s in values if s not in dictionary]
        if missing:
            dictionary.update(zip(missing,model.translate(missing)))
        return {s:dictionary[s] for s in values}
    for index,route in enumerate(data["routes"]):
        if index % args.shards != args.shard:
            continue
        src=path_for(args.root,route)
        if digest(src)!=data["source_sha256"][route]:
            raise RuntimeError("Source changed during build: "+route)
        target=path_for(args.output/args.lang,route)
        if getattr(args,"reuse_existing",False) and target.is_file():
            try:
                doc=parse(target.read_text(encoding="utf-8"))
                if (doc.get("lang")==HTML_LANG.get(args.lang,args.lang)
                        and doc.xpath('//nav[@id="av-local-menu"]')
                        and doc.xpath('//meta[@name="robots"]/@content')==["noindex,follow"]
                        and doc.xpath('//link[@rel="canonical"]/@href')==[ORIGIN+"/"+args.lang+route]):
                    print(args.lang,route,"reused validated snapshot",flush=True)
                    continue
            except (OSError,ValueError,etree.ParserError):
                pass
        rendered,count=build_page(src.read_text(encoding="utf-8"),home,route,args.lang,routes,translate)
        target.parent.mkdir(parents=True,exist_ok=True)
        target.write_text(rendered,encoding="utf-8")
        print(args.lang,route,count,flush=True)


def assemble(args):
    data=json.loads(args.manifest.read_text(encoding="utf-8"))
    routes=set(data["routes"])
    for route,value in data["source_sha256"].items():
        if digest(path_for(args.root,route))!=value:
            raise RuntimeError("Romanian content changed; regenerate before publication: "+route)
    # A missing or invalid shard must never change that language's menu.
    # Validate entire editions before any writes; strict remains the default.
    ready = []
    errors = {}
    for lang in LANGS:
        try:
            for route in sorted(routes):
                p=path_for(args.output/lang,route)
                if not p.is_file():
                    raise RuntimeError("Missing translation: "+str(p))
                doc=parse(p.read_text(encoding="utf-8"))
                if doc.get("lang")!=HTML_LANG.get(lang,lang) or not doc.xpath('//nav[@id="av-local-menu"]'):
                    raise RuntimeError("Invalid generated document: "+str(p))
                if doc.xpath('//meta[@name="robots"]/@content')!=["noindex,follow"]:
                    raise RuntimeError("Wrong indexing policy: "+str(p))
                if doc.xpath('//link[@rel="canonical"]/@href')!=[ORIGIN+"/"+lang+route]:
                    raise RuntimeError("Wrong canonical URL: "+str(p))
            # A targeted language publication only depends on that language's
            # homepage. Other editions can finish and update their menus while
            # this one waits in the concurrency queue. Do not overwrite a
            # changed homepage of any edition we actually intend to publish.
            if digest(args.root/lang/"index.html") != data["home_sha256"][lang]:
                raise RuntimeError("Localized homepage changed: "+lang)
            ready.append(lang)
        except (RuntimeError, ValueError, OSError, etree.ParserError) as error:
            errors[lang] = str(error)
    for lang, error in errors.items():
        print("Edition not published:", lang, error, file=sys.stderr)
    if errors and not args.allow_partial:
        raise RuntimeError("Incomplete translations: "+", ".join(errors))
    if not ready:
        raise RuntimeError("No complete language edition available")
    # Other-language switches go to that language's home if the destination
    # isn't present. Previously complete pages may continue to deep-link.
    available=set(ready)
    for lang in LANGS:
        if all(path_for(args.root/lang, route).is_file() for route in routes):
            available.add(lang)
    for lang in ready:
        for route in sorted(routes):
            target=path_for(args.root/lang,route)
            target.parent.mkdir(parents=True,exist_ok=True)
            generated=parse(path_for(args.output/lang,route).read_text(encoding="utf-8"))
            for node, attr, value in units(generated):
                corrected=repair_astrology_terms(lang,value)
                if corrected==value:
                    continue
                if not same_numbers(value,corrected):
                    raise RuntimeError("Glossary altered numeric data: "+route)
                if attr in ("text","tail"):
                    setattr(node,attr,corrected)
                else:
                    node.set(attr,corrected)
            for link in generated.xpath('//*[@id="av-local-header"]//a[@lang]'):
                code=link.get("lang").split("-")[0]
                if code in LANGS and code not in available:
                    link.set("href", "/"+code+"/")
            target.write_text(serialize(generated),encoding="utf-8")
        p=args.root/lang/"index.html"
        source=p.read_text(encoding="utf-8")
        # Preserve the approved homepage markup, spacing and exact styling.
        pattern=re.compile(r'<a\b[^>]*\bhref="([^"]+)"[^>]*\bhreflang="ro"[^>]*>',re.I)
        rewired = 0
        def rewire(match):
            nonlocal rewired
            href=match.group(1)
            target=canonical_route(href)
            if target not in routes:
                # A previously generated manifest may cover only menu
                # destinations. Preserve explicitly Romanian extra links
                # until their full translation is present in a newer run.
                return match.group(0)
            rewired += 1
            tag=match.group(0).replace('href="'+href+'"','href="'+normalize_url(href,"/",lang,routes,True)+'"',1)
            tag=re.sub(r'\s+hreflang="ro"','',tag)
            tag=re.sub(r'\s+title="[^"]*"','',tag)
            return tag
        source=pattern.sub(rewire,source)
        if not parse(source).xpath('//a[@hreflang="ro"]'):
            source=re.sub(r'<p class="av-intl-language-note">.*?</p>','',source,flags=re.S)
        p.write_text(source,encoding="utf-8")
        print("Navigation rewired",lang,rewired)
    (args.root/"scripts/i18n_routes.json").write_text(json.dumps({"routes":sorted(routes)},ensure_ascii=False,indent=2)+"\n",encoding="utf-8")


def main():
    parser=argparse.ArgumentParser()
    parser.add_argument("command",choices=["collect","render","assemble"])
    parser.add_argument("--root",type=Path,default=Path("."))
    parser.add_argument("--output",type=Path,required=True)
    parser.add_argument("--manifest",type=Path)
    parser.add_argument("--lang",choices=LANGS)
    parser.add_argument("--shard",type=int,default=0)
    parser.add_argument("--shards",type=int,default=1)
    parser.add_argument("--model",type=Path)
    parser.add_argument("--allow-partial",action="store_true",help="Assemble only fully validated language editions; leave other menus untouched")
    parser.add_argument("--reuse-existing",action="store_true",help="Reuse pages copied only from an independently verified matching source manifest")
    args=parser.parse_args()
    {"collect":collect,"render":render,"assemble":assemble}[args.command](args)


if __name__=="__main__":
    main()
