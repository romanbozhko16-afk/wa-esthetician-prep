import type { DomainId, TopicMeta } from '../types';

export const DOMAINS: Record<
  DomainId,
  {
    id: DomainId;
    titleEn: string;
    titleRu: string;
    weightPercent: number;
    perExamCount: number;
    totalBankCount: number;
    summaryRu: string;
  }
> = {
  'scientific-concepts': {
    id: 'scientific-concepts',
    titleEn: 'Scientific Concepts',
    titleRu: 'Научные основы',
    weightPercent: 55,
    perExamCount: 61,
    totalBankCount: 183,
    summaryRu:
      'Микробиология, инфекционный контроль, OSHA/EPA/SDS, анатомия костей/мышц/нервов, гистология кожи, дерматология, волосы и косметическая химия.',
  },
  'skin-care-services': {
    id: 'skin-care-services',
    titleEn: 'Skin Care & Services',
    titleRu: 'Уход и процедуры',
    weightPercent: 45,
    perExamCount: 49,
    totalBankCount: 147,
    summaryRu:
      'Консультация, анализ кожи, противопоказания, протоколы чистки и пилингов, массаж, маски, аппаратная физика и токи, депиляция, макияж, тело и ресницы/брови.',
  },
  'wa-state-bonus': {
    id: 'wa-state-bonus',
    titleEn: 'Washington State DOL & Prov Rules',
    titleRu: 'Законы штата Вашингтон и правила Prov (отдельный модуль)',
    weightPercent: 0,
    perExamCount: 0,
    totalBankCount: 20,
    summaryRu:
      'Не входят в национальные 110 вопросов NIC, но обязательны для лицензии, практики и работы в салоне штата Вашингтон (RCW 18.16, WAC 308-20, Prov 2026).',
  },
};

export const TOPICS: TopicMeta[] = [
  {
    id: 'microbiology-infection',
    domain: 'scientific-concepts',
    titleEn: 'Microbiology, Pathogens & Infection Control',
    titleRu: 'Микробиология, патогены и инфекционный контроль',
    shortRu: 'Микробы и дезинфекция',
    descriptionRu:
      'Бактерии (кокки, бациллы, спириллы), вирусы, грибки, паразиты, биоплёнки, иммунитет, 3 уровня обработки, автоклав и протокол крови OSHA.',
    perExamCount: 12,
    totalBankCount: 36,
  },
  {
    id: 'safety-osha-sds',
    domain: 'scientific-concepts',
    titleEn: 'Safety, OSHA, EPA, SDS & Chemical Handling',
    titleRu: 'Безопасность, OSHA, EPA, SDS и работа с химикатами',
    shortRu: 'OSHA, EPA и SDS',
    descriptionRu:
      'Полномочия EPA/OSHA/FDA/CDC, 16 разделов SDS, время контакта, разведение дезинфектантов, хранение инструментов и электробезопасность (GFCI).',
    perExamCount: 7,
    totalBankCount: 21,
  },
  {
    id: 'anatomy-physiology',
    domain: 'scientific-concepts',
    titleEn: 'Human Anatomy & Physiology',
    titleRu: 'Анатомия и физиология человека',
    shortRu: 'Кости, мышцы, нервы',
    descriptionRu:
      'Клетки, митоз, анаболизм/катаболизм, ткани, 8 костей черепа и 14 костей лица, мышцы лица/шеи/плеч, нервы V/VII/XI, сосуды и системы организма.',
    perExamCount: 11,
    totalBankCount: 33,
  },
  {
    id: 'skin-histology',
    domain: 'scientific-concepts',
    titleEn: 'Skin Histology & Physiology',
    titleRu: 'Гистология и физиология кожи',
    shortRu: 'Слои кожи и железы',
    descriptionRu:
      '5 слоёв эпидермиса, десмосомы, клетки Меркеля и Лангерганса, сосочковая и сетчатая дерма, коллаген/эластин/GAGs, железы и 6 функций кожи.',
    perExamCount: 10,
    totalBankCount: 30,
  },
  {
    id: 'skin-disorders',
    domain: 'scientific-concepts',
    titleEn: 'Skin Disorders, Diseases & Lesions',
    titleRu: 'Заболевания кожи, сыпь и рак кожи',
    shortRu: 'Болезни и элементы сыпи',
    descriptionRu:
      'Все первичные и вторичные элементы, акне I-IV, розацеа, дерматиты, псориаз, заразные болезни (tinea, impetigo, herpes), пигментация и ABCDE.',
    perExamCount: 13,
    totalBankCount: 39,
  },
  {
    id: 'hair-chemistry',
    domain: 'scientific-concepts',
    titleEn: 'Hair Biology & Cosmetic Chemistry',
    titleRu: 'Биология волос и косметическая химия',
    shortRu: 'Волосы, pH и составы',
    descriptionRu:
      'Слои волоса (cuticle/cortex/medulla), lanugo/vellus/terminal, фазы роста, шкала pH, растворы/суспензии/эмульсии, ПАВы, антиоксиданты и FDA-этикетки.',
    perExamCount: 8,
    totalBankCount: 24,
  },
  {
    id: 'consultation-analysis',
    domain: 'skin-care-services',
    titleEn: 'Consultation, Skin Analysis & Contraindications',
    titleRu: 'Консультация, анализ кожи и противопоказания',
    shortRu: 'Анализ, Fitzpatrick, риски',
    descriptionRu:
      'Документация, драпировка, шкалы Fitzpatrick I-VI, Glogau и Rubin, сухость vs обезвоженность, абсолютные и относительные противопоказания, патч-тест.',
    perExamCount: 9,
    totalBankCount: 27,
  },
  {
    id: 'facial-procedures',
    domain: 'skin-care-services',
    titleEn: 'Facial Protocols, Steaming, Exfoliation & Extractions',
    titleRu: 'Протоколы ухода, пар, пилинги и экстракция',
    shortRu: 'Уход, AHA/BHA и чистка',
    descriptionRu:
      'Порядок классического ухода, демакияж, вапоризатор и озон, AHA/BHA/энзимы и нейтрализация, гоммаж, техника и противопоказания экстракций.',
    perExamCount: 10,
    totalBankCount: 30,
  },
  {
    id: 'massage-masks-care',
    domain: 'skin-care-services',
    titleEn: 'Massage, Masks, Finishing & Home Care',
    titleRu: 'Массаж, маски, завершение и домашний уход',
    shortRu: 'Массаж, маски и SPF',
    descriptionRu:
      '5 приёмов массажа, направление Insertion -> Origin, Жаке и лимфодренаж, глина/гель/крем/парафин/гипс, минеральный vs химический SPF и UVA/UVB.',
    perExamCount: 9,
    totalBankCount: 27,
  },
  {
    id: 'electrical-advanced',
    domain: 'skin-care-services',
    titleEn: 'Electrical Physics, Devices & Advanced Treatments',
    titleRu: 'Электричество, аппараты и продвинутые методики',
    shortRu: 'Токи, аппараты и LED',
    descriptionRu:
      'Вольт/Ампер/Ом/Ватт, DC/AC, лампа Вуда, гальваника (дезинкрустация и ионофорез), дарсонваль (аргон/неон, прямой/непрямой), микротоки, LED, дермапланинг, наноинфузия.',
    perExamCount: 11,
    totalBankCount: 33,
  },
  {
    id: 'hair-removal-makeup',
    domain: 'skin-care-services',
    titleEn: 'Hair Removal, Makeup, Body, Lash/Brow & Wellness',
    titleRu: 'Депиляция, макияж, тело, ресницы/брови и велнес',
    shortRu: 'Воск, макияж, тело, брови',
    descriptionRu:
      'Воск, пинцет, шугаринг, электроэпиляция, цветовой круг и формы лица, гигиена макияжа, обёртывания, талассотерапия, DHA, ресницы/брови, ароматерапия и pre/post-op.',
    perExamCount: 10,
    totalBankCount: 30,
  },
  {
    id: 'wa-state-law',
    domain: 'wa-state-bonus',
    titleEn: 'Washington State RCW 18.16, WAC 308-20 & Prov Rules',
    titleRu: 'Законы штата Вашингтон (RCW/WAC) и правила Prov',
    shortRu: 'Законы WA и Prov',
    descriptionRu:
      '750/1200 часов, возраст 17 лет, продление без CE, Esthetician vs Master Esthetician, FDA OTC vs рецептурные аппараты, 10% bleach и правила сдачи в Prov.',
    perExamCount: 0,
    totalBankCount: 20,
  },
];

export const NIC_TOPICS = TOPICS.filter((t) => t.domain !== 'wa-state-bonus');

export const TOPIC_MAP: Record<string, TopicMeta> = Object.fromEntries(
  TOPICS.map((t) => [t.id, t])
);
