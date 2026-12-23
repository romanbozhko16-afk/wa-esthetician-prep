export type DomainId = 'scientific-concepts' | 'skin-care-services';

export type TopicId =
  | 'microbiology-infection'
  | 'safety-wa-law'
  | 'anatomy-physiology'
  | 'skin-histology'
  | 'skin-disorders'
  | 'hair-chemistry'
  | 'consultation-analysis'
  | 'facial-procedures'
  | 'massage-masks-care'
  | 'electrical-advanced'
  | 'hair-removal-makeup';

export type LanguageMode = 'bilingual' | 'en' | 'ru';

export interface Question {
  id: string;
  domain: DomainId;
  topic: TopicId;
  difficulty: 'core' | 'tricky';
  questionEn: string;
  questionRu: string;
  optionsEn: [string, string, string, string];
  optionsRu: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanationRu: string;
  memoryHookRu: string;
  sourceTag: string; // e.g., "NIC CIB · Infection Control", "WA RCW 18.16"
}

export interface TopicMeta {
  id: TopicId;
  domain: DomainId;
  titleEn: string;
  titleRu: string;
  shortRu: string;
  descriptionRu: string;
  examCount: number;
}

export interface ExamAttempt {
  id: string;
  completedAt: string;
  totalQuestions: number;
  correctCount: number;
  percentage: number;
  passed: boolean;
  timeSpentSeconds: number;
  domainScores: Record<DomainId, { correct: number; total: number }>;
  topicScores: Record<TopicId, { correct: number; total: number }>;
  answers: Record<string, number>;
  questionIds: string[];
}

export interface ActiveMockSession {
  questionIds: string[];
  answers: Record<string, number>;
  flagged: string[];
  currentIndex: number;
  remainingSeconds: number;
  startedAt: string;
}

export interface StudyProgress {
  answeredCorrectly: Record<string, number>; // questionId -> streak count
  missedIds: string[]; // currently unresolved mistakes
  bookmarkedIds: string[];
  totalAnswered: number;
  totalCorrect: number;
  examHistory: ExamAttempt[];
  activeMock: ActiveMockSession | null;
  languageMode: LanguageMode;
  lastStudiedDate: string | null;
  streakDays: number;
}
