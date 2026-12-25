import type { DomainId, MockVariantId, Question, StudyProgress, TopicId } from '../types';
import { BANK_01_MICROBIOLOGY } from './bank/01_microbiology';
import { BANK_02_SAFETY_OSHA } from './bank/02_safety_osha';
import { BANK_03_ANATOMY } from './bank/03_anatomy';
import { BANK_04_HISTOLOGY } from './bank/04_histology';
import { BANK_05_DISORDERS } from './bank/05_disorders';
import { BANK_06_HAIR_CHEMISTRY } from './bank/06_hair_chemistry';
import { BANK_07_CONSULTATION } from './bank/07_consultation';
import { BANK_08_FACIALS } from './bank/08_facials';
import { BANK_09_MASSAGE_MASKS } from './bank/09_massage_masks';
import { BANK_10_ELECTRICAL_ADVANCED } from './bank/10_electrical_advanced';
import { BANK_11_HAIR_REMOVAL_MAKEUP } from './bank/11_hair_removal_makeup_body';
import { BANK_12_WA_STATE_LAW } from './bank/12_wa_state_law';

const RAW_QUESTIONS: Question[] = [
  ...BANK_01_MICROBIOLOGY,
  ...BANK_02_SAFETY_OSHA,
  ...BANK_03_ANATOMY,
  ...BANK_04_HISTOLOGY,
  ...BANK_05_DISORDERS,
  ...BANK_06_HAIR_CHEMISTRY,
  ...BANK_07_CONSULTATION,
  ...BANK_08_FACIALS,
  ...BANK_09_MASSAGE_MASKS,
  ...BANK_10_ELECTRICAL_ADVANCED,
  ...BANK_11_HAIR_REMOVAL_MAKEUP,
  ...BANK_12_WA_STATE_LAW,
];

/**
 * Deterministic option permutation per question so correct answer keys
 * are balanced ~25% across A, B, C, and D without position bias.
 */
function balanceOptionPositions(list: Question[]): Question[] {
  return list.map((q, idx) => {
    const targetPos = (idx * 3 + 1) % 4;
    if (targetPos === q.correctIndex) return q;

    const nextEn = [...q.optionsEn] as [string, string, string, string];
    const nextRu = [...q.optionsRu] as [string, string, string, string];

    // Swap correctIndex with targetPos
    [nextEn[q.correctIndex], nextEn[targetPos]] = [nextEn[targetPos], nextEn[q.correctIndex]];
    [nextRu[q.correctIndex], nextRu[targetPos]] = [nextRu[targetPos], nextRu[q.correctIndex]];

    return {
      ...q,
      optionsEn: nextEn,
      optionsRu: nextRu,
      correctIndex: targetPos as 0 | 1 | 2 | 3,
    };
  });
}

export const QUESTIONS: Question[] = balanceOptionPositions(RAW_QUESTIONS);

export const NIC_QUESTIONS: Question[] = QUESTIONS.filter(
  (q) => q.examSet !== 'bonus'
);

export const WA_BONUS_QUESTIONS: Question[] = QUESTIONS.filter(
  (q) => q.examSet === 'bonus'
);

export const QUESTION_MAP: Record<string, Question> = Object.fromEntries(
  QUESTIONS.map((q) => [q.id, q])
);

export function getQuestionsByTopic(topic: TopicId): Question[] {
  return QUESTIONS.filter((q) => q.topic === topic);
}

export function getQuestionsByDomain(domain: DomainId): Question[] {
  return QUESTIONS.filter((q) => q.domain === domain);
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Builds a 110-question pure NIC National Esthetics Theory mock exam:
 * Strictly 61 Scientific Concepts (55%) + 49 Skin Care & Services (45%) = 110 items.
 * - 'set-1', 'set-2', 'set-3': 3 completely non-overlapping 110-question exams!
 * - 'adaptive': prioritizes missed & unseen questions while preserving exact 61/49 NIC proportions.
 */
export function buildNicMockQuestionIds(
  variant: MockVariantId,
  progress?: StudyProgress
): string[] {
  if (variant === 'set-1' || variant === 'set-2' || variant === 'set-3') {
    const setNum = variant === 'set-1' ? 1 : variant === 'set-2' ? 2 : 3;
    const setIds = NIC_QUESTIONS.filter((q) => q.examSet === setNum).map((q) => q.id);
    return shuffle(setIds);
  }

  // Adaptive 110: exact 61 Scientific + 49 Services, prioritizing missed -> unseen -> mastered
  const rankQuestions = (pool: Question[], count: number): string[] => {
    const missedSet = new Set(progress?.missedIds ?? []);
    const masteredMap = progress?.answeredCorrectly ?? {};

    const missed = shuffle(pool.filter((q) => missedSet.has(q.id)));
    const unseen = shuffle(
      pool.filter((q) => !missedSet.has(q.id) && (masteredMap[q.id] ?? 0) === 0)
    );
    const mastered = shuffle(
      pool.filter((q) => !missedSet.has(q.id) && (masteredMap[q.id] ?? 0) > 0)
    );

    return [...missed, ...unseen, ...mastered].slice(0, count).map((q) => q.id);
  };

  const sciPool = NIC_QUESTIONS.filter((q) => q.domain === 'scientific-concepts');
  const svcPool = NIC_QUESTIONS.filter((q) => q.domain === 'skin-care-services');

  return shuffle([...rankQuestions(sciPool, 61), ...rankQuestions(svcPool, 49)]);
}
