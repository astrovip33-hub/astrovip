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
['Yang','Yang','Yang','Yang','阳','يانغ','Ян'],
['Calculat','Calculated','Calculado','Calcolato','已计算','تم الحساب','Рассчитано'],
['Calea Vieții','Life path','Camino de vida','Percorso di vita','生命路径','مسار الحياة','Число жизненного пути'],
['Vibrația numelui','Name vibration','Vibración del nombre','Vibrazione del nome','姓名振动数','اهتزاز الاسم','Вибрация имени'],
['An Personal','Personal year','Año personal','Anno personale','个人年','السنة الشخصية','Личный год'],
['Metoda:','Method:','Método:','Metodo:','方法：','الطريقة:','Метод:'],
['Completează data nașterii și numele.','Enter your birth date and name.','Introduce tu fecha de nacimiento y tu nombre.','Inserisci data di nascita e nome.','请输入出生日期和姓名。','أدخل تاريخ ميلادك واسمك.','Введите дату рождения и имя.'],
['Datele introduse nu pot fi calculate.','The entered data cannot be calculated.','No se pueden calcular los datos introducidos.','Impossibile calcolare i dati inseriti.','无法计算输入的数据。','تعذر حساب البيانات المدخلة.','Не удалось рассчитать введённые данные.'],
['Inițiativă, autonomie și orientare spre începuturi.','Initiative, autonomy and a focus on new beginnings.','Iniciativa, autonomía y orientación hacia nuevos comienzos.','Iniziativa, autonomia e orientamento verso nuovi inizi.','主动性、自主性及对新开端的关注。','المبادرة والاستقلالية والتوجه نحو البدايات الجديدة.','Инициатива, самостоятельность и стремление к новым начинаниям.'],
['Cooperare, receptivitate și atenție la relații.','Cooperation, receptiveness and attention to relationships.','Cooperación, receptividad y atención a las relaciones.','Cooperazione, ricettività e attenzione alle relazioni.','合作、接纳与对关系的关注。','التعاون والتقبل والاهتمام بالعلاقات.','Сотрудничество, восприимчивость и внимание к отношениям.'],
['Expresie, comunicare și creativitate.','Expression, communication and creativity.','Expresión, comunicación y creatividad.','Espressione, comunicazione e creatività.','表达、沟通与创造力。','التعبير والتواصل والإبداع.','Самовыражение, общение и творчество.'],
['Structură, disciplină și construcție pas cu pas.','Structure, discipline and step-by-step building.','Estructura, disciplina y construcción paso a paso.','Struttura, disciplina e costruzione graduale.','结构、纪律与循序渐进的建设。','البنية والانضباط والبناء خطوة بخطوة.','Структура, дисциплина и последовательное созидание.'],
['Schimbare, mobilitate și nevoie de varietate.','Change, mobility and a need for variety.','Cambio, movilidad y necesidad de variedad.','Cambiamento, mobilità e bisogno di varietà.','变化、灵活性与多样性需求。','التغيير والتنقل والحاجة إلى التنوع.','Перемены, мобильность и потребность в разнообразии.'],
['Responsabilitate, armonie și grijă pentru ceilalți.','Responsibility, harmony and care for others.','Responsabilidad, armonía y cuidado de los demás.','Responsabilità, armonia e cura degli altri.','责任、和谐与关爱他人。','المسؤولية والانسجام ورعاية الآخرين.','Ответственность, гармония и забота о других.'],
['Analiză, introspecție și căutarea sensului.','Analysis, introspection and the search for meaning.','Análisis, introspección y búsqueda del sentido.','Analisi, introspezione e ricerca del significato.','分析、内省与寻找意义。','التحليل والتأمل والبحث عن المعنى.','Анализ, самоанализ и поиск смысла.'],
['Organizare, administrarea resurselor și rezultate concrete.','Organization, resource management and concrete results.','Organización, gestión de recursos y resultados concretos.','Organizzazione, gestione delle risorse e risultati concreti.','组织、资源管理与实际成果。','التنظيم وإدارة الموارد والنتائج الملموسة.','Организация, управление ресурсами и конкретные результаты.'],
['Sinteză, idealism și orientare către un tablou mai larg.','Synthesis, idealism and a broader outlook.','Síntesis, idealismo y orientación hacia una visión más amplia.','Sintesi, idealismo e una visione più ampia.','综合、理想主义与更广阔的视野。','التركيب والمثالية والنظرة الأوسع.','Синтез, идеализм и более широкий взгляд.'],
['Număr maestru asociat în numerologie cu intuiția și inspirația.','Master number associated in numerology with intuition and inspiration.','Número maestro asociado en numerología con la intuición y la inspiración.','Numero maestro associato in numerologia all’intuizione e all’ispirazione.','在数字命理中与直觉和灵感相关的主数字。','رقم رئيسي يرتبط في علم الأعداد بالحدس والإلهام.','Мастер-число, связанное в нумерологии с интуицией и вдохновением.'],
['Număr maestru asociat cu transformarea unei viziuni într-o structură concretă.','Master number associated with turning a vision into a concrete structure.','Número maestro asociado con convertir una visión en una estructura concreta.','Numero maestro associato alla trasformazione di una visione in una struttura concreta.','与将愿景转化为实际结构相关的主数字。','رقم رئيسي يرتبط بتحويل الرؤية إلى بنية ملموسة.','Мастер-число, связанное с воплощением видения в конкретной структуре.'],
['Număr maestru asociat cu responsabilitatea, susținerea și expresia compasiunii.','Master number associated with responsibility, support and the expression of compassion.','Número maestro asociado con la responsabilidad, el apoyo y la expresión de la compasión.','Numero maestro associato a responsabilità, sostegno ed espressione della compassione.','与责任、支持和表达同情心相关的主数字。','رقم رئيسي يرتبط بالمسؤولية والدعم والتعبير عن الرحمة.','Мастер-число, связанное с ответственностью, поддержкой и выражением сострадания.'],
['Indicator numerologic calculat din datele introduse.','Numerology indicator calculated from the entered data.','Indicador numerológico calculado a partir de los datos introducidos.','Indicatore numerologico calcolato dai dati inseriti.','根据输入数据计算的数字命理指标。','مؤشر عددي محسوب من البيانات المدخلة.','Нумерологический показатель, рассчитанный по введённым данным.'],
['data nașterii este redusă numeric, iar numele este convertit prin sistemul pitagoreic. Numerele maestru 11, 22 și 33 sunt păstrate în reducerea finală.','the birth date is reduced numerically and the name is converted using the Pythagorean system. Master numbers 11, 22 and 33 are preserved in the final reduction.','la fecha de nacimiento se reduce numéricamente y el nombre se convierte mediante el sistema pitagórico. Los números maestros 11, 22 y 33 se conservan en la reducción final.','la data di nascita è ridotta numericamente e il nome è convertito con il sistema pitagorico. I numeri maestri 11, 22 e 33 sono mantenuti nella riduzione finale.','出生日期按数字归约，姓名按毕达哥拉斯体系转换。主数字 11、22 和 33 在最终归约中保留。','يُختزل تاريخ الميلاد عدديًا ويُحوّل الاسم بالنظام الفيثاغوري. تُحفظ الأرقام الرئيسية 11 و22 و33 في الاختزال النهائي.','дата рождения численно сокращается, а имя преобразуется по пифагорейской системе. Мастер-числа 11, 22 и 33 сохраняются в итоговой редукции.']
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
