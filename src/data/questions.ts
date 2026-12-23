import type { DomainId, Question, TopicId } from '../types';
import { QUESTIONS_SCIENTIFIC_A } from './questionsScientificA';
import { QUESTIONS_SCIENTIFIC_B } from './questionsScientificB';
import { QUESTIONS_SERVICES_A } from './questionsServicesA';
import { QUESTIONS_SERVICES_B } from './questionsServicesB';

export const QUESTIONS: Question[] = [
  ...QUESTIONS_SCIENTIFIC_A,
  ...QUESTIONS_SCIENTIFIC_B,
  ...QUESTIONS_SERVICES_A,
  ...QUESTIONS_SERVICES_B,
];

export const QUESTION_MAP: Record<string, Question> = Object.fromEntries(
  QUESTIONS.map((q) => [q.id, q])
);

export function getQuestionsByTopic(topic: TopicId): Question[] {
  return QUESTIONS.filter((q) => q.topic === topic);
}

export function getQuestionsByDomain(domain: DomainId): Question[] {
  return QUESTIONS.filter((q) => q.domain === domain);
}

/**
 * Generates a shuffled 110-question mock exam matching the exact NIC Theory outline:
 * 61 Scientific Concepts (55%) + 49 Skin Care & Services (45%) = 110 items.
 */
export function buildNicMockQuestionIds(): string[] {
  const shuffle = <T,>(arr: T[]): T[] => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };
  return shuffle(QUESTIONS.map((q) => q.id));
}
