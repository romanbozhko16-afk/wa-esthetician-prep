import { useCallback, useEffect, useState } from 'react';
import {
  buildNicMockQuestionIds,
  NIC_QUESTIONS,
  QUESTION_MAP,
} from '../data/questions';
import type {
  ActiveMockSession,
  ExamAttempt,
  LanguageMode,
  MockVariantId,
  StudyProgress,
  TopicId,
} from '../types';

const STORAGE_KEY = 'wa_esthetician_prep_v2';
const EXAM_DURATION_SECONDS = 90 * 60; // Official NIC 90 minutes

const INITIAL_PROGRESS: StudyProgress = {
  answeredCorrectly: {},
  missedIds: [],
  bookmarkedIds: [],
  checkedKitItems: [],
  completedPracticalSteps: [],
  totalAnswered: 0,
  totalCorrect: 0,
  examHistory: [],
  activeMock: null,
  languageMode: 'prov-en',
  lastStudiedDate: null,
  streakDays: 0,
};

function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function updateStreak(prev: StudyProgress): { lastStudiedDate: string; streakDays: number } {
  const today = getTodayIso();
  if (prev.lastStudiedDate === today) {
    return { lastStudiedDate: today, streakDays: Math.max(1, prev.streakDays) };
  }
  if (prev.lastStudiedDate) {
    const prevDate = new Date(prev.lastStudiedDate + 'T00:00:00Z');
    const currDate = new Date(today + 'T00:00:00Z');
    const diffDays = Math.round((currDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) {
      return { lastStudiedDate: today, streakDays: prev.streakDays + 1 };
    }
  }
  return { lastStudiedDate: today, streakDays: 1 };
}

function loadProgress(): StudyProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudyProgress>;
    const validModes: LanguageMode[] = ['prov-en', 'bilingual', 'ru'];
    return {
      ...INITIAL_PROGRESS,
      ...parsed,
      languageMode: validModes.includes(parsed.languageMode as LanguageMode)
        ? (parsed.languageMode as LanguageMode)
        : 'prov-en',
      answeredCorrectly: parsed.answeredCorrectly ?? {},
      missedIds: Array.isArray(parsed.missedIds) ? parsed.missedIds : [],
      bookmarkedIds: Array.isArray(parsed.bookmarkedIds) ? parsed.bookmarkedIds : [],
      checkedKitItems: Array.isArray(parsed.checkedKitItems) ? parsed.checkedKitItems : [],
      completedPracticalSteps: Array.isArray(parsed.completedPracticalSteps)
        ? parsed.completedPracticalSteps
        : [],
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
    };
  } catch {
    return INITIAL_PROGRESS;
  }
}

export function useStudyStore() {
  const [progress, setProgress] = useState<StudyProgress>(loadProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const setLanguageMode = useCallback((mode: LanguageMode) => {
    setProgress((prev) => ({ ...prev, languageMode: mode }));
  }, []);

  const recordStudyAnswer = useCallback((questionId: string, isCorrect: boolean) => {
    setProgress((prev) => {
      const streak = updateStreak(prev);
      const nextCorrectMap = { ...prev.answeredCorrectly };
      let nextMissed = [...prev.missedIds];

      if (isCorrect) {
        nextCorrectMap[questionId] = (nextCorrectMap[questionId] ?? 0) + 1;
        nextMissed = nextMissed.filter((id) => id !== questionId);
      } else if (!nextMissed.includes(questionId)) {
        nextMissed.push(questionId);
      }

      return {
        ...prev,
        ...streak,
        answeredCorrectly: nextCorrectMap,
        missedIds: nextMissed,
        totalAnswered: prev.totalAnswered + 1,
        totalCorrect: prev.totalCorrect + (isCorrect ? 1 : 0),
      };
    });
  }, []);

  const toggleBookmark = useCallback((questionId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedIds.includes(questionId);
      return {
        ...prev,
        bookmarkedIds: exists
          ? prev.bookmarkedIds.filter((id) => id !== questionId)
          : [...prev.bookmarkedIds, questionId],
      };
    });
  }, []);

  const toggleKitItem = useCallback((itemId: string) => {
    setProgress((prev) => {
      const exists = prev.checkedKitItems.includes(itemId);
      return {
        ...prev,
        checkedKitItems: exists
          ? prev.checkedKitItems.filter((id) => id !== itemId)
          : [...prev.checkedKitItems, itemId],
      };
    });
  }, []);

  const togglePracticalStep = useCallback((stepId: string) => {
    setProgress((prev) => {
      const exists = prev.completedPracticalSteps.includes(stepId);
      return {
        ...prev,
        completedPracticalSteps: exists
          ? prev.completedPracticalSteps.filter((id) => id !== stepId)
          : [...prev.completedPracticalSteps, stepId],
      };
    });
  }, []);

  const startNewMockExam = useCallback((variantId: MockVariantId) => {
    setProgress((prev) => {
      const questionIds = buildNicMockQuestionIds(variantId, prev);
      const session: ActiveMockSession = {
        variantId,
        questionIds,
        answers: {},
        flagged: [],
        currentIndex: 0,
        remainingSeconds: EXAM_DURATION_SECONDS,
        startedAt: new Date().toISOString(),
      };
      return { ...prev, activeMock: session };
    });
  }, []);

  const updateMockSession = useCallback(
    (updater: (session: ActiveMockSession) => ActiveMockSession | null) => {
      setProgress((prev) => {
        if (!prev.activeMock) return prev;
        return { ...prev, activeMock: updater(prev.activeMock) };
      });
    },
    []
  );

  const finishMockExam = useCallback((): ExamAttempt | null => {
    let createdAttempt: ExamAttempt | null = null;
    setProgress((prev) => {
      const mock = prev.activeMock;
      if (!mock) return prev;

      const domainScores: Record<'scientific-concepts' | 'skin-care-services', { correct: number; total: number }> = {
        'scientific-concepts': { correct: 0, total: 0 },
        'skin-care-services': { correct: 0, total: 0 },
      };

      const topicScores: Partial<Record<TopicId, { correct: number; total: number }>> = {};
      let correctCount = 0;
      const nextMissed = new Set(prev.missedIds);
      const nextCorrectMap = { ...prev.answeredCorrectly };

      for (const qId of mock.questionIds) {
        const q = QUESTION_MAP[qId];
        if (!q || q.domain === 'wa-state-bonus') continue;

        domainScores[q.domain].total += 1;
        if (!topicScores[q.topic]) {
          topicScores[q.topic] = { correct: 0, total: 0 };
        }
        topicScores[q.topic]!.total += 1;

        const chosen = mock.answers[qId];
        const isRight = chosen === q.correctIndex;
        if (isRight) {
          correctCount += 1;
          domainScores[q.domain].correct += 1;
          topicScores[q.topic]!.correct += 1;
          nextCorrectMap[qId] = (nextCorrectMap[qId] ?? 0) + 1;
          nextMissed.delete(qId);
        } else {
          nextMissed.add(qId);
        }
      }

      const totalQuestions = mock.questionIds.length;
      const percentage = Math.round((correctCount / totalQuestions) * 100);
      const timeSpentSeconds = Math.max(0, EXAM_DURATION_SECONDS - mock.remainingSeconds);

      const attempt: ExamAttempt = {
        id: `exam-${Date.now()}`,
        variantId: mock.variantId,
        examLanguage: prev.languageMode,
        completedAt: new Date().toISOString(),
        totalQuestions,
        correctCount,
        percentage,
        passed: percentage >= 75,
        certQualifying: percentage >= 85 && prev.languageMode === 'prov-en',
        timeSpentSeconds,
        domainScores,
        topicScores,
        answers: { ...mock.answers },
        questionIds: [...mock.questionIds],
      };

      createdAttempt = attempt;
      const streak = updateStreak(prev);

      return {
        ...prev,
        ...streak,
        answeredCorrectly: nextCorrectMap,
        missedIds: Array.from(nextMissed),
        totalAnswered: prev.totalAnswered + Object.keys(mock.answers).length,
        totalCorrect: prev.totalCorrect + correctCount,
        examHistory: [attempt, ...prev.examHistory].slice(0, 25),
        activeMock: null,
      };
    });
    return createdAttempt;
  }, []);

  const abandonMockExam = useCallback(() => {
    setProgress((prev) => ({ ...prev, activeMock: null }));
  }, []);

  const resetAllProgress = useCallback(() => {
    setProgress(INITIAL_PROGRESS);
  }, []);

  // Compute strict NIC mastery (out of 330 pure NIC questions)
  const masteredNicCount = NIC_QUESTIONS.filter(
    (q) => (progress.answeredCorrectly[q.id] ?? 0) >= 1
  ).length;
  const nicMasteryPercent = Math.round((masteredNicCount / NIC_QUESTIONS.length) * 100);

  // Strict Prov Exam-Ready certification: how many of the 3 unique NIC variants passed at >= 85%
  const passedVariants85 = (['set-1', 'set-2', 'set-3'] as const).filter((v) =>
    progress.examHistory.some((e) => e.variantId === v && e.percentage >= 85)
  );
  const passedVariantsProvEn85 = (['set-1', 'set-2', 'set-3'] as const).filter((v) =>
    progress.examHistory.some((e) => e.variantId === v && e.certQualifying)
  );

  return {
    progress,
    masteredNicCount,
    nicMasteryPercent,
    passedVariants85,
    passedVariantsProvEn85,
    setLanguageMode,
    recordStudyAnswer,
    toggleBookmark,
    toggleKitItem,
    togglePracticalStep,
    startNewMockExam,
    updateMockSession,
    finishMockExam,
    abandonMockExam,
    resetAllProgress,
  };
}
