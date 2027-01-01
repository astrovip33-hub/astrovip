// Reviewed runtime labels for AstroVip calculators. Numeric values and
// calculation keys stay untouched; Romanian pages are not modified.
const codes=['en','es','it','zh','ar','ru'];
const rows=[
['Berbec','Aries','Aries','Ariete','白羊座','الحمل','Овен'],
['Taur','Taurus','Tauro','Toro','金牛座','الثور','Телец'],
['Gemeni','Gemini','Géminis','Gemelli','双子座','الجوزاء','Близнецы'],
['Rac','Cancer','Cáncer','Cancro','巨蟹座','السرطان','Рак'],
['Leu','Leo','Leo','Leone','狮子座','الأسد','Лев'],
['Fecioară','Virgo','Virgo','Vergine','处女座','العذراء','Дева'],
['Balanță','Libra','Libra','Bilancia','天秤座','الميزان','Весы'],
['Scorpion','Scorpio','Escorpio','Scorpione','天蝎座','العقرب','Скорпион'],
['Săgetător','Sagittarius','Sagitario','Sagittario','射手座','القوس','Стрелец'],
['Capricorn','Capricorn','Capricornio','Capricorno','摩羯座','الجدي','Козерог'],
['Vărsător','Aquarius','Acuario','Acquario','水瓶座','الدلو','Водолей'],
['Pești','Pisces','Piscis','Pesci','双鱼座','الحوت','Рыбы'],
['Soare','Sun','Sol','Sole','太阳','الشمس','Солнце'],
['Lună','Moon','Luna','Luna','月亮','القمر','Луна'],
['Mercur','Mercury','Mercurio','Mercurio','水星','عطارد','Меркурий'],
['Venus','Venus','Venus','Venere','金星','الزهرة','Венера'],
['Marte','Mars','Marte','Marte','火星','المريخ','Марс'],
['Jupiter','Jupiter','Júpiter','Giove','木星','المشتري','Юпитер'],
['Saturn','Saturn','Saturno','Saturno','土星','زحل','Сатурн'],
['Uranus','Uranus','Urano','Urano','天王星','أورانوس','Уран'],
['Neptun','Neptune','Neptuno','Nettuno','海王星','نبتون','Нептун'],
['Pluto','Pluto','Plutón','Plutone','冥王星','بلوتو','Плутон'],
['Ascendent','Ascendant','Ascendente','Ascendente','上升星座','الطالع','Асцендент'],
['Mijlocul Cerului','Midheaven','Medio Cielo','Medio Cielo','天顶','وسط السماء','Середина Неба'],
['Conjuncție','Conjunction','Conjunción','Congiunzione','合相','اقتران','Соединение'],
['Semicareu','Semisquare','Semicuadratura','Semiquadratura','半刑相','نصف تربيع','Полуквадрат'],
['Careu','Square','Cuadratura','Quadratura','刑相','تربيع','Квадрат'],
['Sesquicareu','Sesquiquadrate','Sesquicuadratura','Sesquiquadratura','补八分相','تربيع ونصف','Полутораквадрат'],
['Quindecile','Quindecile','Quindecilio','Quindecile','昆德西尔相位','كوينديسيل','Квиндециль'],
['Opoziție','Opposition','Oposición','Opposizione','对冲','مقابلة','Оппозиция'],
['Data nașterii','Date of birth','Fecha de nacimiento','Data di nascita','出生日期','تاريخ الميلاد','Дата рождения'],
['Ora nașterii','Time of birth','Hora de nacimiento','Ora di nascita','出生时间','وقت الميلاد','Время рождения'],
['Fus orar','Time zone','Zona horaria','Fuso orario','时区','المنطقة الزمنية','Часовой пояс'],
['Localitate','Location','Localidad','Località','地点','المكان','Место'],
['Latitudine','Latitude','Latitud','Latitudine','纬度','خط العرض','Широта'],
['Longitudine','Longitude','Longitud','Longitudine','经度','خط الطول','Долгота'],
['Harta natală','Natal chart','Carta natal','Tema natale','本命星盘','خريطة الميلاد','Натальная карта'],
['Calculator Puncte Mijlocii','Midpoint calculator','Calculadora de puntos medios','Calcolatore dei punti medi','中点计算器','حاسبة النقاط الوسطى','Калькулятор средних точек'],
['AstroVip · 66 midpoint-uri · 792 verificări','AstroVip · 66 midpoints · 792 checks','AstroVip · 66 puntos medios · 792 comprobaciones','AstroVip · 66 punti medi · 792 verifiche','AstroVip · 66 个中点 · 792 次检查','AstroVip · 66 نقطة وسطى · 792 تحققًا','AstroVip · 66 средних точек · 792 проверки'],
['Calculează automat cele 66 de puncte mijlocii formate din 10 planete + ASC + MC și verifică 792 de contacte midpoint–factor pe aspectele AstroVip 0° / 45° / 90° / 135° / 165° / 180°.','Automatically calculates the 66 midpoints from 10 planets + ASC + MC and checks 792 midpoint–factor contacts at AstroVip aspects 0° / 45° / 90° / 135° / 165° / 180°.','Calcula automáticamente los 66 puntos medios de 10 planetas + ASC + MC y verifica 792 contactos punto medio–factor en los aspectos AstroVip 0° / 45° / 90° / 135° / 165° / 180°.','Calcola automaticamente i 66 punti medi di 10 pianeti + ASC + MC e verifica 792 contatti punto medio–fattore negli aspetti AstroVip 0° / 45° / 90° / 135° / 165° / 180°.','自动计算 10 颗行星 + ASC + MC 的 66 个中点，并检查 792 个中点与因子在 AstroVip 相位 0° / 45° / 90° / 135° / 165° / 180° 的接触。','يحسب تلقائيًا 66 نقطة وسطى من 10 كواكب + ASC + MC ويتحقق من 792 اتصالًا عند زوايا AstroVip 0° / 45° / 90° / 135° / 165° / 180°。','Автоматически рассчитывает 66 средних точек для 10 планет + ASC + MC и проверяет 792 контакта при аспектах AstroVip 0° / 45° / 90° / 135° / 165° / 180°.'],
['Orb contacte','Contact orb','Orbe de contactos','Orbe dei contatti','接触容许度','هامش الاتصالات','Орбис контактов'],
['CALCULEAZĂ 66 MIDPOINT-URI','CALCULATE 66 MIDPOINTS','CALCULAR 66 PUNTOS MEDIOS','CALCOLA 66 PUNTI MEDI','计算 66 个中点','احسب 66 نقطة وسطى','РАССЧИТАТЬ 66 СРЕДНИХ ТОЧЕК'],
['Folosește profilul meu','Use my profile','Usar mi perfil','Usa il mio profilo','使用我的资料','استخدم ملفي الشخصي','Использовать мой профиль'],
['Include automat combinațiile UR/PL, JU/PL, NE/PL, SO/LU și ASC/MC.','Automatically includes UR/PL, JU/PL, NE/PL, SO/LU and ASC/MC.','Incluye automáticamente UR/PL, JU/PL, NE/PL, SO/LU y ASC/MC.','Include automaticamente UR/PL, JU/PL, NE/PL, SO/LU e ASC/MC.','自动包含 UR/PL、JU/PL、NE/PL、SO/LU 和 ASC/MC。','يشمل تلقائيًا UR/PL وJU/PL وNE/PL وSO/LU وASC/MC.','Автоматически включает UR/PL, JU/PL, NE/PL, SO/LU и ASC/MC.'],
['Se calculează midpoint-urile…','Calculating midpoints…','Calculando puntos medios…','Calcolo dei punti medi…','正在计算中点…','جارٍ حساب النقاط الوسطى…','Расчёт средних точек…'],
['66 midpoint-uri','66 midpoints','66 puntos medios','66 punti medi','66 个中点','66 نقطة وسطى','66 средних точек'],
['792 verificări','792 checks','792 comprobaciones','792 verifiche','792 次检查','792 تحققًا','792 проверки'],
['calculate ·','calculated ·','calculados ·','calcolati ·','已计算 ·','محسوبة ·','рассчитано ·'],
['PRIORITAR','PRIORITY','PRIORITARIO','PRIORITARIO','重点','أولوية','ПРИОРИТЕТ'],
['Cele 66 de puncte mijlocii','The 66 midpoints','Los 66 puntos medios','I 66 punti medi','66 个中点','النقاط الوسطى الـ66','66 средних точек'],
['Midpoint','Midpoint','Punto medio','Punto medio','中点','نقطة وسطى','Средняя точка'],
['Poziție','Position','Posición','Posizione','位置','الموقع','Положение'],
['Contacte midpoint–factor','Midpoint–factor contacts','Contactos punto medio–factor','Contatti punto medio–fattore','中点与因子接触','اتصالات النقاط الوسطى والعوامل','Контакты средняя точка–фактор'],
['Aspect','Aspect','Aspecto','Aspetto','相位','زاوية','Аспект'],
['Factor natal','Natal factor','Factor natal','Fattore natale','本命因子','عامل الميلاد','Натальный фактор'],
['Orb','Orb','Orbe','Orbe','容许度','الهامش','Орбис'],
['Niciun contact în orbul ales.','No contacts within the selected orb.','No hay contactos dentro del orbe elegido.','Nessun contatto nell’orbe scelto.','所选容许度内无接触。','لا اتصالات ضمن الهامش المحدد.','Нет контактов в выбранном орбисе.'],
['Calcul finalizat · 66 midpoint-uri · 792 verificări','Calculation complete · 66 midpoints · 792 checks','Cálculo finalizado · 66 puntos medios · 792 comprobaciones','Calcolo completato · 66 punti medi · 792 verifiche','计算完成 · 66 个中点 · 792 次检查','اكتمل الحساب · 66 نقطة وسطى · 792 تحققًا','Расчёт завершён · 66 средних точек · 792 проверки'],
['Calculul nu a putut fi realizat.','Calculation could not be completed.','No se pudo completar el cálculo.','Impossibile completare il calcolo.','无法完成计算。','تعذر إكمال الحساب.','Не удалось завершить расчёт.'],
['Completează data și ora.','Enter the date and time.','Introduce la fecha y la hora.','Inserisci data e ora.','请输入日期和时间。','أدخل التاريخ والوقت.','Введите дату и время.'],
['Coordonatele geografice nu sunt valide.','Invalid geographic coordinates.','Coordenadas geográficas no válidas.','Coordinate geografiche non valide.','地理坐标无效。','الإحداثيات الجغرافية غير صالحة.','Недопустимые географические координаты.'],
['Data introdusă nu este validă.','The date is invalid.','La fecha no es válida.','La data non è valida.','日期无效。','التاريخ غير صالح.','Недопустимая дата.'],
['Nou în AstroVip Tools','New in AstroVip Tools','Nuevo en AstroVip Tools','Novità in AstroVip Tools','AstroVip 工具新功能','جديد في أدوات AstroVip','Новое в AstroVip Tools'],
['Calculatoare avansate','Advanced calculators','Calculadoras avanzadas','Calcolatori avanzati','高级计算器','حاسبات متقدمة','Расширенные калькуляторы'],
['Instrumentele folosesc aceeași infrastructură AstroVip pentru poziții planetare și case Koch.','The tools use the same AstroVip infrastructure for planetary positions and Koch houses.','Las herramientas usan la misma infraestructura AstroVip para posiciones planetarias y casas Koch.','Gli strumenti usano la stessa infrastruttura AstroVip per le posizioni planetarie e le case Koch.','这些工具使用相同的 AstroVip 行星位置和科赫宫位计算系统。','تستخدم الأدوات بنية AstroVip نفسها لمواقع الكواكب وبيوت كوخ.','Инструменты используют единую инфраструктуру AstroVip для положений планет и домов Коха.'],
['Hartă Compozită','Composite chart','Carta compuesta','Tema composito','组合星盘','الخريطة المركبة','Композитная карта'],
['Hartă Davison','Davison chart','Carta Davison','Tema Davison','戴维森星盘','خريطة دافيسون','Карта Дэвисона'],
['66 Puncte Mijlocii','66 midpoints','66 puntos medios','66 punti medi','66 个中点','66 نقطة وسطى','66 средних точек'],
['Revoluție Lunară','Lunar return','Revolución lunar','Rivoluzione lunare','月亮返照','عودة القمر','Лунар'],
['Calendar Tranzite','Transit calendar','Calendario de tránsitos','Calendario dei transiti','行运日历','تقويم العبور','Календарь транзитов'],
['Arce Solare','Solar arcs','Arcos solares','Archi solari','太阳弧','الأقواس الشمسية','Солнечные дуги'],
['Progresii','Progressions','Progresiones','Progressioni','推运','التقدمات','Прогрессии'],
['Revoluție Solară','Solar return','Revolución solar','Rivoluzione solare','太阳返照','عودة الشمس','Соляр'],
['16 Lots Arabe','16 Arabic lots','16 partes árabes','16 parti arabe','16 个阿拉伯点','16 سهمًا عربيًا','16 арабских жребиев'],
['Stele Fixe','Fixed stars','Estrellas fijas','Stelle fisse','恒星','النجوم الثابتة','Неподвижные звёзды'],
['Retrogradări','Retrogrades','Retrogradaciones','Retrogradazioni','逆行','التراجعات','Ретроградности'],
['Rezultat','Result','Resultado','Risultato','结果','النتيجة','Результат'],
['Introdu date valide.','Enter valid data.','Introduce datos válidos.','Inserisci dati validi.','请输入有效数据。','أدخل بيانات صالحة.','Введите корректные данные.'],
['Introdu data nașterii.','Enter your birth date.','Introduce tu fecha de nacimiento.','Inserisci la data di nascita.','请输入出生日期。','أدخل تاريخ ميلادك.','Введите дату рождения.'],
['inițiativă și autonomie','initiative and autonomy','iniciativa y autonomía','iniziativa e autonomia','主动性与自主性','المبادرة والاستقلالية','инициатива и самостоятельность'],
['cooperare și sensibilitate','cooperation and sensitivity','cooperación y sensibilidad','cooperazione e sensibilità','合作与敏感','التعاون والحساسية','сотрудничество и чуткость'],
['expresie și creativitate','expression and creativity','expresión y creatividad','espressione e creatività','表达与创造力','التعبير والإبداع','самовыражение и творчество'],
['structură și stabilitate','structure and stability','estructura y estabilidad','struttura e stabilità','结构与稳定','البنية والاستقرار','структура и устойчивость'],
['schimbare și mobilitate','change and mobility','cambio y movilidad','cambiamento e mobilità','变化与灵活性','التغيير والتنقل','изменения и мобильность'],
['responsabilitate și armonie','responsibility and harmony','responsabilidad y armonía','responsabilità e armonia','责任与和谐','المسؤولية والانسجام','ответственность и гармония'],
['analiză și introspecție','analysis and introspection','análisis e introspección','analisi e introspezione','分析与内省','التحليل والتأمل','анализ и самоанализ'],
['organizare și administrare','organization and management','organización y gestión','organizzazione e gestione','组织与管理','التنظيم والإدارة','организация и управление'],
['sinteză și orientare umanitară','synthesis and humanitarian orientation','síntesis y orientación humanitaria','sintesi e orientamento umanitario','综合与人道关怀','التركيب والتوجه الإنساني','синтез и гуманитарная направленность'],
['intuiție și inspirație','intuition and inspiration','intuición e inspiración','intuizione e ispirazione','直觉与灵感','الحدس والإلهام','интуиция и вдохновение'],
['construcție și pragmatism','building and pragmatism','construcción y pragmatismo','costruzione e pragmatismo','建设与务实','البناء والواقعية','созидание и прагматизм'],
['responsabilitate și serviciu','responsibility and service','responsabilidad y servicio','responsabilità e servizio','责任与服务','المسؤولية والخدمة','ответственность и служение'],
['interpretare simbolică','symbolic interpretation','interpretación simbólica','interpretazione simbolica','象征性解读','تفسير رمزي','символическая интерпретация'],
['Număr psihic','Psychic number','Número psíquico','Numero psichico','心理数字','الرقم النفسي','Психическое число'],
['Număr de destin','Destiny number','Número de destino','Numero del destino','命运数字','رقم المصير','Число судьбы'],
['Număr de nume','Name number','Número del nombre','Numero del nome','姓名数字','رقم الاسم','Число имени'],
['An personal','Personal year','Año personal','Anno personale','个人年','السنة الشخصية','Личный год'],
['An lunar','Lunar year','Año lunar','Anno lunare','农历年','السنة القمرية','Лунный год'],
['Semn','Sign','Signo','Segno','生肖','البرج','Знак'],
['Element','Element','Elemento','Elemento','五行','العنصر','Стихия'],
['Polaritate','Polarity','Polaridad','Polarità','阴阳','القطبية','Полярность'],
['Ascendent pe oră','Hour sign','Signo de la hora','Segno dell’ora','时辰生肖','برج الساعة','Знак часа'],
['Profil','Profile','Perfil','Profilo','资料','الملف الشخصي','Профиль'],
['Șobolan','Rat','Rata','Topo','鼠','الفأر','Крыса'],
['Bivol','Ox','Buey','Bue','牛','الثور','Бык'],
['Tigru','Tiger','Tigre','Tigre','虎','النمر','Тигр'],
['Iepure','Rabbit','Conejo','Coniglio','兔','الأرنب','Кролик'],
['Dragon','Dragon','Dragón','Drago','龙','التنين','Дракон'],
['Șarpe','Snake','Serpiente','Serpente','蛇','الثعبان','Змея'],
['Cal','Horse','Caballo','Cavallo','马','الحصان','Лошадь'],
['Capră','Goat','Cabra','Capra','羊','الماعز','Коза'],
['Maimuță','Monkey','Mono','Scimmia','猴','القرد','Обезьяна'],
['Cocoș','Rooster','Gallo','Gallo','鸡','الديك','Петух'],
['Câine','Dog','Perro','Cane','狗','الكلب','Собака'],
['Mistreț','Pig','Cerdo','Maiale','猪','الخنزير','Свинья'],
['Lemn','Wood','Madera','Legno','木','الخشب','Дерево'],
['Foc','Fire','Fuego','Fuoco','火','النار','Огонь'],
['Pământ','Earth','Tierra','Terra','土','الأرض','Земля'],
['Metal','Metal','Metal','Metallo','金','المعدن','Металл'],
['Apă','Water','Agua','Acqua','水','الماء','Вода'],
['Yin','Yin','Yin','Yin','阴','ين','Инь'],
['Yang','Yang','Yang','Yang','阳','يانغ','Ян']
];
const dictionary=new Map(rows.map(([key,...values])=>[key,values]));
export function locale(lang=typeof document==='undefined'?'ro':document.documentElement.lang){return String(lang||'ro').toLowerCase().split('-')[0]}
export function localPath(path){return String(path).replace(/^\/(?:en|es|it|zh|ar|ru)(?=\/)/,'').replace(/\/+$/,'/')||'/'}
export function translate(text,lang=locale()){const i=codes.indexOf(locale(lang));return i<0?text:(dictionary.get(String(text))?.[i]??text)}
const termKeys=rows.slice(0,30).map(r=>r[0]).sort((a,b)=>b.length-a.length);
const termPattern=new RegExp('(?<![\\p{L}\\p{N}])('+termKeys.join('|')+')(?![\\p{L}\\p{N}])','gu');
export function runtimeText(text,lang=locale()){
 const value=String(text);if(!codes.includes(locale(lang)))return value;
 const core=value.trim(),exact=translate(core,lang);
 const summary=core.match(/^efectuate · (\d+) contacte în orb ≤ ([\d.]+)°\.$/);
 if(summary){
  const formats=['completed · {} contacts within orb ≤ {}°.','realizadas · {} contactos en orbe ≤ {}°.','eseguite · {} contatti entro l’orbe ≤ {}°.','已完成 · {} 个接触，容许度 ≤ {}°。','مكتملة · {} اتصالًا ضمن هامش ≤ {}°.','выполнено · {} контактов в орбисе ≤ {}°.'];
  const translated=formats[codes.indexOf(locale(lang))].replace('{}',summary[1]).replace('{}',summary[2]);
  return value.replace(core,translated);
 }
 if(exact!==core)return value.replace(core,exact);
 // Numeric result rows may contain zodiac and planet labels. Translate only
 // these known standalone terms, not IDs, links, input values or user names.
 return value.replace(termPattern,term=>translate(term,lang));
}
export function localizeTree(root,lang=locale(),terms=false){
 if(!root||!codes.includes(locale(lang)))return;
 const doc=root.ownerDocument||document,walker=doc.createTreeWalker(root,4);
 for(let node=walker.nextNode();node;node=walker.nextNode()){
  if(node.parentElement?.closest('script,style,input,textarea,code,pre,[translate=no]'))continue;
  const old=node.nodeValue,core=old.trim();
  if(!core)continue;
  const next=terms?runtimeText(old,lang):old.replace(core,translate(core,lang));
  if(next!==old)node.nodeValue=next;
 }
}
