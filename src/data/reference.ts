export interface ReferenceSheet {
  id: string;
  tag: string;
  titleRu: string;
  subtitleEn: string;
  rows: { label: string; detail: string; tip?: string }[];
}

export interface GlossaryItem {
  termEn: string;
  termRu: string;
  category: string;
  definitionRu: string;
}

export const REFERENCE_SHEETS: ReferenceSheet[] = [
  {
    id: 'wa-law',
    tag: 'WA DOL · RCW 18.16 / WAC 308-20',
    titleRu: 'Законы штата Вашингтон: главные цифры',
    subtitleEn: 'Washington State Esthetician Licensure & Scope',
    rows: [
      {
        label: 'Обучение (Esthetician)',
        detail: '750 часов в школе DOL (или 800 ч по программе apprenticeship).',
        tip: 'Master Esthetician = 1 200 часов (750 + 450).',
      },
      {
        label: 'Минимальный возраст',
        detail: '17 лет (RCW 18.16).',
      },
      {
        label: 'Экзамен (D.L. Roope / NIC)',
        detail: 'Письменный: 110 вопросов (100 оцениваемых + 10 тестовых), 90 минут, проходной балл 75%. Плюс практический экзамен.',
      },
      {
        label: 'Продление лицензии',
        detail: 'Каждые 2 года через SAW/DOL. Дополнительные часы (CE) в Вашингтоне НЕ требуются.',
        tip: 'Окно продления открывается за 120 дней.',
      },
      {
        label: 'Размещение лицензии',
        detail: 'Лицензия салона, личная лицензия и Consumer Notice должны висеть на видном месте (plain view, WAC 308-20-550).',
      },
      {
        label: 'Строго запрещено',
        detail: 'Любые инъекции (Ботокс, филлеры), медицинские диагнозы, рецептурные препараты и вскрытие кожи ланцетами (для базовой лицензии).',
      },
    ],
  },
  {
    id: 'epidermis',
    tag: 'NIC · Skin Histology',
    titleRu: '5 слоёв эпидермиса (сверху вниз)',
    subtitleEn: 'Mnemonic: Come Let’s Get Sun Burned',
    rows: [
      {
        label: '1. Stratum Corneum',
        detail: 'Роговой слой (horny layer). 15-20 рядов плоских мёртвых корнеоцитов. Защитный барьер, здесь идёт десквамация.',
      },
      {
        label: '2. Stratum Lucidum',
        detail: 'Блестящий прозрачный слой. Есть ТОЛЬКО на ладонях и подошвах стоп.',
      },
      {
        label: '3. Stratum Granulosum',
        detail: 'Зернистый слой. Клетки заполняются кератином, теряют ядра и начинают ороговевать.',
      },
      {
        label: '4. Stratum Spinosum',
        detail: 'Шиповатый слой (самый толстый живой слой). Здесь живут иммунные клетки Лангерганса (Langerhans cells).',
      },
      {
        label: '5. Stratum Germinativum (Basale)',
        detail: 'Базальный / зародышевый слой. Активное деление клеток (mitosis) + здесь находятся меланоциты.',
      },
    ],
  },
  {
    id: 'infection-blood',
    tag: 'NIC · Infection Control',
    titleRu: '3 уровня обработки и протокол крови',
    subtitleEn: 'Decontamination Hierarchy & Blood Exposure',
    rows: [
      {
        label: 'Уровень 1: Sanitation (Cleaning)',
        detail: 'Мыло + вода, антисептики на коже. Снижает число микробов, но не убивает все патогены. Обязателен ПЕРЕД дезинфекцией.',
      },
      {
        label: 'Уровень 2: Disinfection',
        detail: 'EPA hospital-grade дезинфектант (полное погружение непористых инструментов строго по времени контакта). Убивает бактерии, вирусы, грибки, но НЕ споры.',
      },
      {
        label: 'Уровень 3: Sterilization',
        detail: 'Автоклав (пар под давлением). Уничтожает ВСЮ микробную жизнь, включая споры. Проверяется еженедельным spore test.',
      },
      {
        label: 'Кровь (Blood Exposure): Шаг 1',
        detail: 'НЕМЕДЛЕННО остановить процедуру (Stop the service)!',
        tip: 'Это самый частый вопрос-ловушка на NIC.',
      },
      {
        label: 'Кровь: Шаги 2-5',
        detail: 'Надеть перчатки -> прижать рану чистой салфеткой/антисептиком -> закрыть пластырем -> выбросить всё пористое в двойной пакет (double-bag).',
      },
      {
        label: 'Кровь: Шаги 6-7',
        detail: 'Непористые инструменты вымыть и замочить в EPA-дезинфектанте (HIV/HBV/tuberculocidal) -> снять перчатки и тщательно вымыть руки.',
      },
    ],
  },
  {
    id: 'woods-galvanic',
    tag: 'NIC · Electrical & Analysis',
    titleRu: 'Лампа Вуда, Гальваника, Дарсонваль и LED',
    subtitleEn: 'High-Yield Device Matrix',
    rows: [
      {
        label: 'Wood’s Lamp (Цвета)',
        detail: 'Blue-white = норма. Light violet/purple = обезвожена. Bright white = толстый роговой слой. Yellow/orange = жир/комедоны. Brown = пигментация.',
      },
      {
        label: 'Galvanic: Desincrustation',
        detail: 'Direct Current (DC), минус (-) Cathode + щелочной раствор -> размягчает и омыляет себум (saponification) перед чисткой.',
      },
      {
        label: 'Galvanic: Iontophoresis',
        detail: 'Direct Current (DC) -> внедрение водорастворимых сывороток в кожу. Плюс (+) Anode успокаивает и сужает поры (cataphoresis).',
      },
      {
        label: 'High Frequency (Tesla)',
        detail: 'Alternating Current (AC). Argon (фиолетовый) = бактерицидный для акне. Neon (оранжево-красный) = прогрев и антиэйдж.',
      },
      {
        label: 'LED-терапия',
        detail: 'Blue = бактерии акне. Red = коллаген и заживление. Green = гиперпигментация. Yellow = покраснение и лимфа.',
      },
      {
        label: 'Противопоказания к токам',
        detail: 'Кардиостимулятор (pacemaker), беременность, эпилепсия, металлические импланты, открытые раны.',
      },
    ],
  },
  {
    id: 'fitzpatrick-massage',
    tag: 'NIC · Skin Care & Services',
    titleRu: 'Фитцпатрик, 5 приёмов массажа и Воск',
    subtitleEn: 'Clinical Decision Cheatsheet',
    rows: [
      {
        label: 'Fitzpatrick I-II',
        detail: 'Очень светлая кожа, всегда/часто обгорает, почти не загорает. Низкий риск PIH, высокий риск ожогов и фотостарения.',
      },
      {
        label: 'Fitzpatrick III-IV',
        detail: 'Средние и оливковые тона, загорают хорошо, обгорают умеренно или редко. Умеренный риск PIH.',
      },
      {
        label: 'Fitzpatrick V-VI',
        detail: 'Тёмно-коричневая и глубоко пигментированная кожа, почти не обгорает. ВЫСОКИЙ риск поствоспалительной гиперпигментации (PIH) от агрессивных пилингов.',
      },
      {
        label: '5 приёмов массажа',
        detail: '1) Effleurage (поглаживание, старт/финиш), 2) Petrissage (разминание + Dr. Jacquet щипки), 3) Friction (глубокое растирание), 4) Tapotement (поколачивание, макс. стимуляция), 5) Vibration (вибрация).',
        tip: 'Направление всегда: Insertion -> Origin!',
      },
      {
        label: 'Воск vs Пинцет',
        detail: 'Мягкий воск: наносим ПО росту, снимаем ПРОТИВ роста параллельно коже. Пинцет: тянем ПО росту волос!',
      },
    ],
  },
];

export const GLOSSARY: GlossaryItem[] = [
  { termEn: 'Acid Mantle', termRu: 'Кислотная мантия', category: 'Гистология', definitionRu: 'Защитная гидролипидная плёнка на поверхности кожи со слабокислым pH 4.5-5.5.' },
  { termEn: 'Alipidic', termRu: 'Сухая (нехватка липидов)', category: 'Анализ кожи', definitionRu: 'Тип кожи, который производит недостаточно себума (масла). Не путать с Dehydrated (нехватка воды).' },
  { termEn: 'Anagen', termRu: 'Анаген', category: 'Волосы', definitionRu: 'Первая фаза цикла роста волос: период активного роста.' },
  { termEn: 'Autoclave', termRu: 'Автоклав', category: 'Дезинфекция', definitionRu: 'Аппарат паровой стерилизации под давлением, уничтожающий все микробы и споры.' },
  { termEn: 'Bromhidrosis', termRu: 'Бромгидроз', category: 'Болезни', definitionRu: 'Нарушение потовых желёз, сопровождающееся резким неприятным запахом пота.' },
  { termEn: 'Catagen', termRu: 'Катаген', category: 'Волосы', definitionRu: 'Короткая переходная фаза роста волоса, когда он отделяется от сосочка.' },
  { termEn: 'Comedone', termRu: 'Комедон', category: 'Болезни', definitionRu: 'Закупоренный себумом и клетками фолликул (open = чёрная точка, closed = белая точка).' },
  { termEn: 'Contraindication', termRu: 'Противопоказание', category: 'Консультация', definitionRu: 'Состояние, заболевание или препарат (например, Accutane, герпес, кардиостимулятор), запрещающие процедуру.' },
  { termEn: 'Desincrustation', termRu: 'Дезинкрустация', category: 'Аппараты', definitionRu: 'Гальваническая процедура с отрицательным полюсом (-) и щелочным раствором для омыления себума.' },
  { termEn: 'Desquamation', termRu: 'Десквамация', category: 'Гистология', definitionRu: 'Естественное отшелушивание омертвевших клеток рогового слоя эпидермиса.' },
  { termEn: 'Effleurage', termRu: 'Эффлераж', category: 'Массаж', definitionRu: 'Лёгкие успокаивающие поглаживания, которыми начинают и заканчивают массаж.' },
  { termEn: 'Erythema', termRu: 'Эритема', category: 'Анализ кожи', definitionRu: 'Покраснение кожи, вызванное расширением капилляров и притоком крови.' },
  { termEn: 'Fifth Cranial Nerve (Trigeminal)', termRu: 'Пятый черепной нерв (Тройничный)', category: 'Анатомия', definitionRu: 'Главный ЧУВСТВИТЕЛЬНЫЙ (sensory) нерв лица.' },
  { termEn: 'Seventh Cranial Nerve (Facial)', termRu: 'Седьмой черепной нерв (Лицевой)', category: 'Анатомия', definitionRu: 'Главный ДВИГАТЕЛЬНЫЙ (motor) нерв мимики лица.' },
  { termEn: 'Fissure', termRu: 'Трещина', category: 'Болезни', definitionRu: 'Вторичный элемент кожи: линейный разрыв эпидермиса/дермы (например, на сухих губах).' },
  { termEn: 'Gommage', termRu: 'Гоммаж', category: 'Процедуры', definitionRu: 'Крем-скатка для механической эксфолиации, который подсыхает и скатывается пальцами.' },
  { termEn: 'Hirsutism', termRu: 'Гирсутизм', category: 'Волосы', definitionRu: 'Избыточный рост жёстких волос по мужскому типу у женщин из-за гормональных нарушений.' },
  { termEn: 'Humectant', termRu: 'Гумектант (увлажнитель)', category: 'Химия', definitionRu: 'Ингредиент (гиалуроновая кислота, глицерин), притягивающий и удерживающий воду в коже.' },
  { termEn: 'Hypertrichosis', termRu: 'Гипертрихоз', category: 'Волосы', definitionRu: 'Избыточный рост волос на любом участке тела НЕ гормонального происхождения.' },
  { termEn: 'Iontophoresis', termRu: 'Ионофорез', category: 'Аппараты', definitionRu: 'Введение водорастворимых активных веществ в кожу с помощью постоянного гальванического тока.' },
  { termEn: 'Langerhans Cells', termRu: 'Клетки Лангерганса', category: 'Гистология', definitionRu: 'Иммунные защитные клетки кожи в шиповатом слое (Stratum spinosum).' },
  { termEn: 'Macule', termRu: 'Макула', category: 'Болезни', definitionRu: 'Первичный элемент: плоское окрашенное пятно на коже (например, веснушка).' },
  { termEn: 'Milia', termRu: 'Милиумы', category: 'Болезни', definitionRu: 'Мелкие плотные белые кератиновые кисты под эпидермисом без открытого протока.' },
  { termEn: 'Papule', termRu: 'Папула', category: 'Болезни', definitionRu: 'Первичный элемент: небольшой плотный возвышающийся бугорок без гноя.' },
  { termEn: 'Petrissage', termRu: 'Петриссаж', category: 'Массаж', definitionRu: 'Разминающие и щипковые движения (включая массаж по Жаке), стимулирующие глубокие ткани.' },
  { termEn: 'PIH (Post-Inflammatory Hyperpigmentation)', termRu: 'Поствоспалительная гиперпигментация', category: 'Анализ кожи', definitionRu: 'Тёмные пятна после воспалений или травм; высокий риск у фототипов Fitzpatrick IV-VI.' },
  { termEn: 'Saponification', termRu: 'Омыление', category: 'Аппараты', definitionRu: 'Химический процесс превращения твёрдого себума в мягкую мыльную эмульсию при дезинкрустации.' },
  { termEn: 'SDS (Safety Data Sheet)', termRu: 'Паспорт безопасности', category: 'Безопасность', definitionRu: 'Обязательный 16-раздельный документ OSHA с правилами хранения, рисками и первой помощью для химикатов.' },
  { termEn: 'Telangiectasia', termRu: 'Телеангиэктазия (купероз)', category: 'Болезни', definitionRu: 'Стойко расширенные поверхностные капилляры под кожей.' },
  { termEn: 'Telogen', termRu: 'Телоген', category: 'Волосы', definitionRu: 'Заключительная фаза покоя и выпадения волоса.' },
  { termEn: 'Tinea', termRu: 'Лишай (дерматофития)', category: 'Микробиология', definitionRu: 'Заразная грибковая инфекция кожи/ногтей (ringworm). Абсолютное противопоказание.' },
  { termEn: 'Vitiligo', termRu: 'Витилиго', category: 'Болезни', definitionRu: 'Аутоиммунная потеря меланоцитов, проявляющаяся гладкими белыми пятнами на коже.' },
];
