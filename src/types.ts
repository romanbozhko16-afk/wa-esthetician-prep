export type DomainId =
  | 'scientific-concepts'
  | 'skin-care-services'
  | 'wa-state-bonus';

export type TopicId =
  | 'microbiology-infection'
  | 'safety-osha-sds'
  | 'anatomy-physiology'
  | 'skin-histology'
  | 'skin-disorders'
  | 'hair-chemistry'
  | 'consultation-analysis'
  | 'facial-procedures'
  | 'massage-masks-care'
  | 'electrical-advanced'
  | 'hair-removal-makeup'
  | 'wa-state-law';

export type LanguageMode = 'prov-en' | 'bilingual' | 'ru';

export type ExamSetId = 1 | 2 | 3 | 'bonus';

export type MockVariantId = 'set-1' | 'set-2' | 'set-3' | 'adaptive';

export interface Question {
  id: string;
  domain: DomainId;
  topic: TopicId;
  examSet: ExamSetId;
  difficulty: 'standard' | 'hard';
  questionEn: string;
  questionRu: string;
  optionsEn: [string, string, string, string];
  optionsRu: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanationRu: string;
  memoryHookRu: string;
  sourceTag: string;
}

export interface TopicMeta {
  id: TopicId;
  domain: DomainId;
  titleEn: string;
  titleRu: string;
  shortRu: string;
  descriptionRu: string;
  perExamCount: number; // how many items appear in each 110-Q NIC exam (0 for bonus)
  totalBankCount: number;
}

export interface ExamAttempt {
  id: string;
  variantId: MockVariantId;
  examLanguage: LanguageMode;
  completedAt: string;
  totalQuestions: number;
  correctCount: number;
  percentage: number;
  passed: boolean;
  certQualifying: boolean; // >= 85% in Prov EN mode
  timeSpentSeconds: number;
  domainScores: Record<'scientific-concepts' | 'skin-care-services', { correct: number; total: number }>;
  topicScores: Partial<Record<TopicId, { correct: number; total: number }>>;
  answers: Record<string, number>;
  questionIds: string[];
}

export interface ActiveMockSession {
  variantId: MockVariantId;
  questionIds: string[];
  answers: Record<string, number>;
  flagged: string[];
  currentIndex: number;
  remainingSeconds: number;
  startedAt: string;
}

export interface StudyProgress {
  answeredCorrectly: Record<string, number>;
  missedIds: string[];
  bookmarkedIds: string[];
  checkedKitItems: string[];
  completedPracticalSteps: string[];
  totalAnswered: number;
  totalCorrect: number;
  examHistory: ExamAttempt[];
  activeMock: ActiveMockSession | null;
  languageMode: LanguageMode;
  lastStudiedDate: string | null;
  streakDays: number;
}
