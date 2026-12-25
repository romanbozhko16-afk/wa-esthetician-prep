export interface PracticalSection {
  id: string;
  number: number;
  titleEn: string;
  titleRu: string;
  duration: string;
  isWaExtra?: boolean;
  warningRu: string;
  checkpoints: { id: string; textEn: string; textRu: string }[];
}

export interface KitItem {
  id: string;
  category: 'Universal & Sanitation' | 'Facial & Exfoliation' | 'Waxing, Makeup & Extras';
  nameEn: string;
  noteRu: string;
  critical?: boolean;
}

export const WA_PRACTICAL_SECTIONS: PracticalSection[] = [
  {
    id: 'sec-1',
    number: 1,
    titleEn: 'Work Area Preparation and Set Up of Supplies',
    titleRu: 'Подготовка рабочего места и универсальных материалов',
    duration: '10 мин',
    warningRu: 'Не доставай манекен до отдельной команды проктора! Используй ТОЛЬКО настоящие EPA-салфетки в заводской банке (спреи запрещены).',
    checkpoints: [
      { id: 's1-1', textEn: 'Disinfect work surface completely with EPA wipes (bactericidal, fungicidal, virucidal) while wearing gloves', textRu: 'Надеть перчатки и полностью протереть стол салфетками EPA (бактерицид/фунгицид/вирулицид)' },
      { id: 's1-2', textEn: 'Sanitize hands thoroughly with real labeled hand sanitizer', textRu: 'Обработать руки настоящим санитайзером в заводской упаковке' },
      { id: 's1-3', textEn: 'Set up 3 labeled bags: "Items to be Disinfected", "Soiled Linens", "Trash"', textRu: 'Разложить 3 подписанных пакета: Items to be Disinfected, Soiled Linens, Trash' },
      { id: 's1-4', textEn: 'Verify all products are labeled in English (no step-order numbers, no "single-use" labels)', textRu: 'Убедиться, что все флаконы подписаны на английском без цифр порядка и без меток "single-use"' },
      { id: 's1-5', textEn: 'Keep closed supply kit under workstation; nothing ever returns to the kit once removed', textRu: 'Держать закрытый чемодан под столом; вынутое из чемодана назад не возвращать' },
    ],
  },
  {
    id: 'sec-2',
    number: 2,
    titleEn: 'Client Preparation and Basic Facial',
    titleRu: 'Подготовка клиента и базовый уход (Basic Facial)',
    duration: '25 мин',
    warningRu: 'Маска ОБЯЗАТЕЛЬНО цветная (colored, NOT clear)! В массаже нужно показать ровно 4 разных приёма (effleurage, petrissage, tapotement, friction или vibration).',
    checkpoints: [
      { id: 's2-1', textEn: 'Apply clean body drape and head drape securing hair off the mannequin face', textRu: 'Надеть чистую драпировку на тело и повязку/полотенце на голову манекена' },
      { id: 's2-2', textEn: 'Cleanse entire face smoothly without dripping, remove completely', textRu: 'Очистить всё лицо (глаза/губы -> лицо), полностью смыть очиститель' },
      { id: 's2-3', textEn: 'Perform manual exfoliation over entire face excluding eyes and lips', textRu: 'Выполнить механическую эксфолиацию по всему лицу, обходя глаза и губы' },
      { id: 's2-4', textEn: 'Test wet steam towel on inner wrist, wrap face keeping nostrils uncovered, remove residual exfoliant', textRu: 'Проверить тёплое полотенце на своём запястье, уложить с открытыми ноздрями, полностью снять пилинг' },
      { id: 's2-5', textEn: 'Demonstrate 4 distinct facial massage movements (maintain smooth contact and drape)', textRu: 'Показать 4 разных приёма массажа (плавный ритм, не сбивая драпировку)' },
      { id: 's2-6', textEn: 'Apply COLORED facial mask evenly (avoid eyes/lips), remove completely, finish with toner and moisturizer', textRu: 'Нанести ЦВЕТНУЮ маску (без глаз/губ), полностью снять, завершить тоником и кремом' },
    ],
  },
  {
    id: 'sec-3',
    number: 3,
    titleEn: 'Work Area & New Client Preparation',
    titleRu: 'Уборка после 1-го клиента и подготовка к новому клиенту',
    duration: '15 мин',
    warningRu: 'Все дополнительные секции (воск, макияж, микродермабразия, ресницы) выполняются на «Клиенте #2».',
    checkpoints: [
      { id: 's3-1', textEn: 'Break down work area and sort all used items into Trash / Soiled Linens / To be Disinfected', textRu: 'Разобрать стол и рассортировать всё использованное по 3 контейнерам' },
      { id: 's3-2', textEn: 'Wear gloves and completely disinfect work area with EPA wipes', textRu: 'Надеть перчатки и заново продезинфицировать стол салфетками EPA' },
      { id: 's3-3', textEn: 'Sanitize hands and set up clean supplies for Waxing, Tweezing, Makeup, and WA extras', textRu: 'Обработать руки и выставить чистые материалы для воска, пинцета, макияжа и доп. секций' },
      { id: 's3-4', textEn: 'Drape New Client cleanly with fresh head and body coverings', textRu: 'Надеть свежую чистую драпировку на нового клиента' },
    ],
  },
  {
    id: 'sec-4',
    number: 4,
    titleEn: 'Hair Removal of the Eyebrow (Simulated Soft Wax & Tweezing)',
    titleRu: 'Коррекция одной брови: имитация мягкого воска и пинцет',
    duration: 'Без лимита времени',
    warningRu: 'Жди индивидуальной команды экзаменатора! Воск: наносим ПО росту, срываем ПРОТИВ роста. Пинцет: тянем ПО росту волос (3 волоска).',
    checkpoints: [
      { id: 's4-1', textEn: 'Put on disposable gloves, cleanse eyebrow with pre-epilation antiseptic and dry', textRu: 'Надеть перчатки, обработать одну бровь антисептиком до эпиляции и просушить' },
      { id: 's4-2', textEn: 'Test simulated soft wax temperature on inner wrist using a disposable spatula (discard spatula!)', textRu: 'Проверить температуру имитации воска на своём запястье одноразовым шпателем и сразу выбросить шпатель' },
      { id: 's4-3', textEn: 'Apply thin layer of simulated wax WITH hair growth along entire length of one eyebrow', textRu: 'Нанести тонкий слой воска новым шпателем ПО росту вдоль всей одной брови' },
      { id: 's4-4', textEn: 'Smooth wax strip, hold skin taut, pull strip quickly AGAINST hair growth parallel to skin, apply pressure', textRu: 'Пригладить полоску, натянуть кожу, резко снять ПРОТИВ роста параллельно коже и сразу прижать рукой' },
      { id: 's4-5', textEn: 'On examiner cue: hold skin taut and tweeze 3 hairs IN direction of hair growth, then apply post-epilation lotion', textRu: 'По команде экзаменатора: натянуть кожу, выщипнуть 3 волоска ПО росту и нанести лосьон после эпиляции' },
    ],
  },
  {
    id: 'sec-5',
    number: 5,
    titleEn: 'Facial Makeup',
    titleRu: 'Макияж лица (строгий порядок 5 шагов)',
    duration: '20 мин',
    warningRu: 'Обязательная опора руки (bracing) у глаз и губ! Все кремовые продукты только шпателем на пустую палитру, никаких двойных окунаний.',
    checkpoints: [
      { id: 's5-1', textEn: 'Dispense foundation onto palette with disposable spatula and apply evenly across face', textRu: 'Отбрать тональный крем шпателем на палитру и равномерно нанести на лицо' },
      { id: 's5-2', textEn: 'Apply blush neatly using clean applicator without double-dipping', textRu: 'Нанести румяна чистым аппликатором без повторного окунания' },
      { id: 's5-3', textEn: 'Sharpen eyeliner pencil, BRACE hand over tissue, and apply eyeliner', textRu: 'Заточить карандаш для глаз, зафиксировать руку (bracing) и нанести подводку' },
      { id: 's5-4', textEn: 'Use fresh disposable mascara wand (1 dip only), BRACE hand, apply mascara', textRu: 'Взять новый одноразовый ёршик (1 окунание), с опорой руки нанести тушь' },
      { id: 's5-5', textEn: 'Dispense lip color onto palette, BRACE hand, apply lip color cleanly', textRu: 'Отбрать помаду шпателем на палитру, с опорой руки нанести цвет на губы' },
    ],
  },
  {
    id: 'sec-6',
    number: 6,
    titleEn: 'Blood Exposure Procedure (OSHA 1910.1030)',
    titleRu: 'Протокол контакта с кровью (порез на подбородке клиента)',
    duration: '10 мин',
    warningRu: 'Сценарий: мелкий порез подбородка, кровь не попала на тебя и на стол. Достать всё из First Aid Kit, перчатки, антисептик, повязка, утилизация.',
    checkpoints: [
      { id: 's6-1', textEn: 'Stop service immediately, sanitize hands, and put on disposable gloves', textRu: 'Немедленно остановить процедуру, обработать руки и надеть перчатки' },
      { id: 's6-2', textEn: 'Remove clean supplies from labeled First Aid Kit', textRu: 'Достать материалы из подписанной аптечки (First Aid Kit)' },
      { id: 's6-3', textEn: 'Clean injured chin area with antiseptic (without touching bare skin)', textRu: 'Очистить область пореза на подбородке антисептиком' },
      { id: 's6-4', textEn: 'Cover wound securely with an absorbent adhesive bandage/dressing', textRu: 'Надёжно закрыть рану впитывающим пластырем/повязкой' },
      { id: 's6-5', textEn: 'Double-bag/dispose all contaminated supplies and gloves into Trash, then sanitize hands', textRu: 'Утилизировать все загрязнённые расходники и перчатки в Trash и обработать руки' },
    ],
  },
  {
    id: 'sec-7',
    number: 7,
    titleEn: 'Particle Microdermabrasion on the Forehead',
    titleRu: 'Кристаллическая микродермабразия на лбу (Доп. секция WA)',
    duration: '10 мин',
    isWaExtra: true,
    warningRu: 'Специфическая секция штата Вашингтон! Обязательно защита глаз клиента, натяжение кожи двумя руками и перекрёстные плавные проходы без задержки на месте.',
    checkpoints: [
      { id: 's7-1', textEn: 'Sanitize hands, put on gloves and protective mask/eyewear; place protective eye pads on client', textRu: 'Обработать руки, надеть перчатки/маску/очки и защитить глаза клиента' },
      { id: 's7-2', textEn: 'Cleanse and thoroughly dry the forehead (skin must be dry for microdermabrasion)', textRu: 'Очистить и насухо просушить лоб (кожа должна быть сухой!)' },
      { id: 's7-3', textEn: 'Hold forehead skin taut and demonstrate even overlapping passes with simulated wand', textRu: 'Натянуть кожу лба и выполнить ровные плавные проходы манипулой (горизонтально и вертикально)' },
      { id: 's7-4', textEn: 'Brush away simulated crystals away from eyes, apply soothing toner and moisturizer/SPF', textRu: 'Смести остатки от глаз, нанести успокаивающий тоник и крем/SPF' },
      { id: 's7-5', textEn: 'Place wand tip in "Items to be Disinfected", discard disposables, sanitize hands', textRu: 'Убрать насадку в Items to be Disinfected, выбросить расходники, обработать руки' },
    ],
  },
  {
    id: 'sec-8',
    number: 8,
    titleEn: 'Eyelash Enhancement',
    titleRu: 'Усиление / накладные ресницы (Доп. секция WA)',
    duration: '10 мин',
    isWaExtra: true,
    warningRu: 'Специфическая секция штата Вашингтон! Помни: у манекена по требованиям NIC должны быть уши, если выполняется Eyelash Enhancement, а при работе у глаз обязателен bracing!',
    checkpoints: [
      { id: 's8-1', textEn: 'Sanitize hands, cleanse natural lash area gently and inspect eye area', textRu: 'Обработать руки, мягко очистить область ресниц и осмотреть глаза' },
      { id: 's8-2', textEn: 'Measure and trim simulated lash strip / prepare individual lash flare cleanly', textRu: 'Измерить и при необходимости подрезать ленту / подготовить пучки чистым инструментом' },
      { id: 's8-3', textEn: 'Dispense adhesive onto palette/foil (never straight from bottle onto lash band)', textRu: 'Выдавить клей на палитру/фольгу, нанести тонко на основание ресниц' },
      { id: 's8-4', textEn: 'BRACE hand cleanly and place lash enhancement accurately along lash line without touching eyelid skin', textRu: 'С опорой руки (bracing) аккуратно уложить ресницы по линии роста без попадания клея на кожу века' },
      { id: 's8-5', textEn: 'Sort metal tweezers into "Items to be Disinfected", disposables into "Trash", sanitize hands', textRu: 'Убрать металлические инструменты в To be Disinfected, расходники в Trash, обработать руки' },
    ],
  },
];

export const WA_KIT_ITEMS: KitItem[] = [
  { id: 'kit-1', category: 'Universal & Sanitation', nameEn: 'EPA-Registered Disinfectant Wipes (Original Container)', noteRu: 'ТОЛЬКО настоящие салфетки (bactericidal, fungicidal, virucidal) в заводской банке. Спреи запрещены!', critical: true },
  { id: 'kit-2', category: 'Universal & Sanitation', nameEn: 'Hand Sanitizer (Original Manufacturer Container)', noteRu: 'Настоящий санитайзер с оригинальной английской этикеткой (не имитация).', critical: true },
  { id: 'kit-3', category: 'Universal & Sanitation', nameEn: '3 Labeled Bags: "Items to be Disinfected", "Soiled Linens", "Trash"', noteRu: 'Строго эти 3 названия на английском. Без цифр порядка!', critical: true },
  { id: 'kit-4', category: 'Universal & Sanitation', nameEn: 'Labeled First Aid Kit (Antiseptic, Bandages, Gauze, Gloves)', noteRu: 'Для секции Blood Exposure (секция 6).', critical: true },
  { id: 'kit-5', category: 'Universal & Sanitation', nameEn: 'Full-Size Mannequin Head with Ears (Unmarked) + Stand/Clamp', noteRu: 'Полноразмерный чистый манекен (не mini/junior), с ушами для доп. секции ресниц.', critical: true },
  { id: 'kit-6', category: 'Universal & Sanitation', nameEn: 'Disposable Nitrile Gloves (Multiple Pairs) + Paper Towels', noteRu: 'С запасом на каждую дезинфекцию, воск, кровь и микродермабразию.' },
  { id: 'kit-7', category: 'Universal & Sanitation', nameEn: 'Closed Supply Kit (max 30" x 30", fits under station)', noteRu: 'Должен плотно закрываться (служит сухим хранилищем).' },
  { id: 'kit-8', category: 'Facial & Exfoliation', nameEn: 'Fresh Head & Body Drapes (2 complete sets: Client 1 & Client 2)', noteRu: 'По чистому комплекту на каждого из двух клиентов.' },
  { id: 'kit-9', category: 'Facial & Exfoliation', nameEn: 'Cleanser, Manual Exfoliant, Massage Cream, Toner, Moisturizer/SPF', noteRu: 'Все флаконы чётко подписаны на английском.' },
  { id: 'kit-10', category: 'Facial & Exfoliation', nameEn: 'COLORED Facial Mask (NOT Clear) + Mask Applicator', noteRu: 'Обязательно цветная глина/крем, чтобы экзаменатор видел нанесение и снятие.', critical: true },
  { id: 'kit-11', category: 'Facial & Exfoliation', nameEn: 'Pre-moistened Steam Towels (in insulated bag/container)', noteRu: 'Тёплые влажные полотенца + сухие салфетки, 4x4 марля, ватные диски, спонжи.' },
  { id: 'kit-12', category: 'Waxing, Makeup & Extras', nameEn: 'Simulated Soft Wax + Wax Strips + Disposable Wooden Spatulas', noteRu: 'Плюс Pre-Epilation Antiseptic, Post-Epilation Lotion и чистый пинцет (Tweezers).' },
  { id: 'kit-13', category: 'Waxing, Makeup & Extras', nameEn: 'Makeup Kit: Foundation, Blush, Eyeliner + Sharpener, Mascara, Lip Color', noteRu: 'Обязательно пустая палитра, одноразовые шпатели, ёршики для туши и аппликаторы.' },
  { id: 'kit-14', category: 'Waxing, Makeup & Extras', nameEn: 'WA Extra #7: Simulated Microdermabrasion Wand, Eye Pads, Mask & Glasses', noteRu: 'Для секции Particle Microdermabrasion on Forehead.' },
  { id: 'kit-15', category: 'Waxing, Makeup & Extras', nameEn: 'WA Extra #8: Lash Enhancement Strips/Flares, Simulated Adhesive, Tweezers', noteRu: 'Для секции Eyelash Enhancement (проверь наличие ушей у манекена!).' },
];

export const WA_PROV_DICTIONARY_CENTERS = [
  { city: 'Kent (Seattle area)', address: '331 Washington Ave S, Suite B-03B, Kent, WA 98032' },
  { city: 'Fife (Tacoma / Pierce)', address: '4500 Pacific Hwy E, Suite D, Fife, WA 98424' },
  { city: 'Burlington (Skagit)', address: '145 Cascade Place, Suite 106, Burlington, WA 98233' },
  { city: 'Olympia (Thurston)', address: '400 Cooper Point Rd SW, Suite 105, Olympia, WA 98502' },
  { city: 'Vancouver', address: '8802 NE 5th Ave, Suite 109, Vancouver, WA 98665' },
  { city: 'Spokane', address: '10414 W Hwy 2, Suite 8, Spokane, WA 99224' },
  { city: 'Pasco (Tri-Cities)', address: '2735 W Court St, Suite A, Pasco, WA 99301' },
  { city: 'Yakima', address: '2402 S 1st St, Suite 102, Yakima, WA 98903' },
];
