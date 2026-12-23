import type { DomainId, TopicMeta } from '../types';

export const DOMAINS: Record<
  DomainId,
  {
    id: DomainId;
    titleEn: string;
    titleRu: string;
    weightPercent: number;
    questionCount: number;
    summaryRu: string;
  }
> = {
  'scientific-concepts': {
    id: 'scientific-concepts',
    titleEn: 'Scientific Concepts',
    titleRu: 'Научные основы',
    weightPercent: 55,
    questionCount: 61,
    summaryRu:
      'Микробиология, инфекционный контроль, законы штата Вашингтон, анатомия, гистология кожи, болезни и химия.',
  },
  'skin-care-services': {
    id: 'skin-care-services',
    titleEn: 'Skin Care & Services',
    titleRu: 'Уход и процедуры',
    weightPercent: 45,
    questionCount: 49,
    summaryRu:
      'Консультация, анализ кожи, протокол чистки и пилингов, массаж, маски, аппараты, депиляция и макияж.',
  },
};

export const TOPICS: TopicMeta[] = [
  {
    id: 'microbiology-infection',
    domain: 'scientific-concepts',
    titleEn: 'Microbiology & Infection Control',
    titleRu: 'Микробиология и инфекционный контроль',
    shortRu: 'Дезинфекция и микробы',
    descriptionRu:
      'Бактерии, вирусы, грибки, паразиты, 3 уровня обработки, EPA/OSHA, SDS и протокол контакта с кровью.',
    examCount: 14,
  },
  {
    id: 'safety-wa-law',
    domain: 'scientific-concepts',
    titleEn: 'Safety & Washington State Law',
    titleRu: 'Безопасность и законы штата Вашингтон',
    shortRu: 'Законы WA (RCW/WAC)',
    descriptionRu:
      'RCW 18.16 и WAC 308-20: 750 часов, продление лицензии, границы полномочий и запрещённые процедуры.',
    examCount: 8,
  },
  {
    id: 'anatomy-physiology',
    domain: 'scientific-concepts',
    titleEn: 'Human Anatomy & Physiology',
    titleRu: 'Анатомия и физиология человека',
    shortRu: 'Анатомия и нервы',
    descriptionRu:
      'Клетки, ткани, системы организма, черепные нервы (V, VII, XI), мышцы и кости лица.',
    examCount: 10,
  },
  {
    id: 'skin-histology',
    domain: 'scientific-concepts',
    titleEn: 'Skin Histology & Physiology',
    titleRu: 'Гистология и физиология кожи',
    shortRu: 'Слои кожи и железы',
    descriptionRu:
      '5 слоёв эпидермиса, дерма, гиподерма, сальные и потовые железы, 6 функций кожи и кислотная мантия.',
    examCount: 11,
  },
  {
    id: 'skin-disorders',
    domain: 'scientific-concepts',
    titleEn: 'Skin Disorders, Diseases & Lesions',
    titleRu: 'Заболевания кожи и элементы сыпи',
    shortRu: 'Болезни и поражения',
    descriptionRu:
      'Первичные и вторичные элементы, акне, розацеа, дерматиты, пигментация, рак кожи (ABCDE) и заразные болезни.',
    examCount: 11,
  },
  {
    id: 'hair-chemistry',
    domain: 'scientific-concepts',
    titleEn: 'Hair Biology & Basic Chemistry',
    titleRu: 'Волосы и косметическая химия',
    shortRu: 'Волосы и химия pH',
    descriptionRu:
      'Фазы роста волос (Anagen, Catagen, Telogen), гирсутизм, шкала pH, ПАВы, эмульсии и маркировка INCI.',
    examCount: 7,
  },
  {
    id: 'consultation-analysis',
    domain: 'skin-care-services',
    titleEn: 'Consultation, Skin Analysis & Contraindications',
    titleRu: 'Консультация, анализ кожи и противопоказания',
    shortRu: 'Анализ кожи и Fitzpatrick',
    descriptionRu:
      'Анкета клиента, фототипы Fitzpatrick I-VI, типы и состояния кожи, драпировка и противопоказания.',
    examCount: 10,
  },
  {
    id: 'facial-procedures',
    domain: 'skin-care-services',
    titleEn: 'Facial Procedures, Steaming, Exfoliation & Extractions',
    titleRu: 'Протокол ухода, вапоризация, эксфолиация и чистка',
    shortRu: 'Чистка, пар и пилинги',
    descriptionRu:
      'Последовательность процедур, работа с вапоризатором, AHA/BHA/энзимы, механический пилинг и экстракция.',
    examCount: 12,
  },
  {
    id: 'massage-masks-care',
    domain: 'skin-care-services',
    titleEn: 'Massage, Masks, Conclusion & Home Care',
    titleRu: 'Массаж, маски, завершение и домашний уход',
    shortRu: 'Массаж, маски и SPF',
    descriptionRu:
      '5 классических приёмов массажа, направление движений, виды масок, сыворотки и солнцезащита.',
    examCount: 9,
  },
  {
    id: 'electrical-advanced',
    domain: 'skin-care-services',
    titleEn: 'Electrical Equipment & Advanced Treatments',
    titleRu: 'Аппаратная косметология и продвинутые методики',
    shortRu: 'Аппараты, токи и LED',
    descriptionRu:
      'Лампа Вуда, гальваника (дезинкрустация и ионофорез), дарсонваль, микротоки, LED, дермапланинг и микродермабразия.',
    examCount: 9,
  },
  {
    id: 'hair-removal-makeup',
    domain: 'skin-care-services',
    titleEn: 'Hair Removal, Makeup, Body & Lash/Brow',
    titleRu: 'Депиляция, макияж, уход за телом, ресницы и брови',
    shortRu: 'Воск, макияж и брови',
    descriptionRu:
      'Мягкий и горячий воск, коррекция пинцетом, цветокоррекция, гигиена кистей, ламинирование и окрашивание.',
    examCount: 9,
  },
];

export const TOPIC_MAP: Record<string, TopicMeta> = Object.fromEntries(
  TOPICS.map((t) => [t.id, t])
);
