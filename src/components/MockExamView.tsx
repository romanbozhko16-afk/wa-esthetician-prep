import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckSquare,
  Clock,
  Grid,
  Play,
  RotateCcw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { QUESTION_MAP } from '../data/questions';
import { DOMAINS, NIC_TOPICS } from '../data/topics';
import type {
  ActiveMockSession,
  ExamAttempt,
  LanguageMode,
  MockVariantId,
  StudyProgress,
} from '../types';
import { QuestionCard } from './QuestionCard';

interface MockExamViewProps {
  progress: StudyProgress;
  languageMode: LanguageMode;
  onStartNew: (variantId: MockVariantId) => void;
  onUpdateSession: (
    updater: (session: ActiveMockSession) => ActiveMockSession | null
  ) => void;
  onFinishExam: () => ExamAttempt | null;
  onAbandonExam: () => void;
  onToggleBookmark: (questionId: string) => void;
  onBackHome: () => void;
}

const VARIANT_META: {
  id: MockVariantId;
  titleRu: string;
  subtitleRu: string;
  tag: string;
}[] = [
  {
    id: 'set-1',
    titleRu: 'Экзамен · Вариант 1',
    subtitleRu: 'Уникальный пакет #1 (61 Научные основы + 49 Уход и процедуры). Без повторов с Вариантами 2 и 3.',
    tag: 'NIC 110 · Set 1',
  },
  {
    id: 'set-2',
    titleRu: 'Экзамен · Вариант 2',
    subtitleRu: 'Уникальный пакет #2 (61 Научные основы + 49 Уход и процедуры). 100% новые вопросы.',
    tag: 'NIC 110 · Set 2',
  },
  {
    id: 'set-3',
    titleRu: 'Экзамен · Вариант 3',
    subtitleRu: 'Уникальный пакет #3 (61 Научные основы + 49 Уход и процедуры). Максимальная глубина и ловушки.',
    tag: 'NIC 110 · Set 3',
  },
  {
    id: 'adaptive',
    titleRu: 'Адаптивный экзамен (Слабые места)',
    subtitleRu: 'Собирает 110 вопросов (61/49), подтягивая сначала все твои ошибки и ещё не пройденные темы.',
    tag: 'Smart Mix 110',
  },
];

function variantLabel(id: MockVariantId): string {
  return VARIANT_META.find((v) => v.id === id)?.titleRu ?? id;
}

function formatTime(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function MockExamView({
  progress,
  languageMode,
  onStartNew,
  onUpdateSession,
  onFinishExam,
  onAbandonExam,
  onToggleBookmark,
  onBackHome,
}: MockExamViewProps) {
  const [showNavigator, setShowNavigator] = useState(false);
  const [navFilter, setNavFilter] = useState<'all' | 'unanswered' | 'flagged'>('all');
  const [selectedReport, setSelectedReport] = useState<ExamAttempt | null>(null);
  const [reviewWrongOnly, setReviewWrongOnly] = useState(true);
  const [reviewLimit, setReviewLimit] = useState(25);

  const mock = progress.activeMock;

  useEffect(() => {
    if (!mock) return;
    if (mock.remainingSeconds <= 0) {
      const attempt = onFinishExam();
      if (attempt) setSelectedReport(attempt);
      return;
    }

    const timer = window.setInterval(() => {
      onUpdateSession((prev) => ({
        ...prev,
        remainingSeconds: Math.max(0, prev.remainingSeconds - 1),
      }));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [mock, onUpdateSession, onFinishExam]);

  // -------------------------------------------------------------------------
  // 1. SCORE REPORT VIEW
  // -------------------------------------------------------------------------
  if (selectedReport && !mock) {
    const reviewItems = selectedReport.questionIds
      .map((id, idx) => {
        const q = QUESTION_MAP[id];
        if (!q) return null;
        const chosen = selectedReport.answers[id];
        const isCorrect = chosen === q.correctIndex;
        return { q, idx, chosen, isCorrect };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x))
      .filter((x) => (reviewWrongOnly ? !x.isCorrect : true));

    return (
      <div className="study-workspace">
        <div className="study-header-bar">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => setSelectedReport(null)}
          >
            <ArrowLeft size={16} /> К выбору экзамена
          </button>
          <span className="eyebrow">
            {variantLabel(selectedReport.variantId)} · Режим{' '}
            {selectedReport.examLanguage === 'prov-en'
              ? 'Prov EN'
              : selectedReport.examLanguage === 'bilingual'
              ? 'EN+RU'
              : 'RU'}
          </span>
        </div>

        <div
          className={`report-banner ${
            selectedReport.passed ? 'passed' : 'failed'
          }`}
        >
          <div>
            <div
              className="eyebrow"
              style={{
                color: selectedReport.passed
                  ? 'var(--accent-sage)'
                  : 'var(--accent-crimson)',
              }}
            >
              {selectedReport.certQualifying
                ? 'ОТЛИЧНЫЙ ЗАПАС · ЗАЧЁТ ГОТОВНОСТИ PROV (85%+ EN)'
                : selectedReport.passed
                ? 'ПОРОГ WA 75% ПРОЙДЕН (ЦЕЛЬ ДЛЯ УВЕРЕННОСТИ: 85%+)'
                : 'НИЖЕ ПОРОГА WA 75%'}
            </div>
            <h1 className="section-heading" style={{ marginTop: 6 }}>
              {selectedReport.correctCount} из {selectedReport.totalQuestions}{' '}
              верно
            </h1>
            <p style={{ color: 'var(--ink-secondary)', margin: '8px 0 0' }}>
              Затрачено времени:{' '}
              <strong className="mono">
                {formatTime(selectedReport.timeSpentSeconds)}
              </strong>{' '}
              из 90:00. Все ошибочные вопросы автоматически добавлены в раздел
              «Ошибки».
            </p>
          </div>
          <div className="report-big-score mono">
            {selectedReport.percentage}%
          </div>
        </div>

        {/* Two Official NIC Domains */}
        <div className="domain-score-grid">
          {(['scientific-concepts', 'skin-care-services'] as const).map(
            (domainId) => {
              const ds = selectedReport.domainScores[domainId];
              const pct =
                ds && ds.total > 0
                  ? Math.round((ds.correct / ds.total) * 100)
                  : 0;
              return (
                <div key={domainId} className="domain-score-card">
                  <div className="eyebrow">{DOMAINS[domainId].titleEn}</div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'baseline',
                      marginTop: 6,
                    }}
                  >
                    <strong>{DOMAINS[domainId].titleRu}</strong>
                    <span className="mono" style={{ fontSize: '1.25rem' }}>
                      {pct}%
                    </span>
                  </div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.8rem',
                      color: 'var(--ink-muted)',
                      marginTop: 4,
                    }}
                  >
                    {ds?.correct ?? 0} / {ds?.total ?? 0} верно
                  </div>
                  <div className="ledger-bar-track">
                    <div
                      className="ledger-bar-fill"
                      style={{
                        width: `${pct}%`,
                        background:
                          pct >= 85
                            ? 'var(--accent-sage)'
                            : pct >= 75
                            ? 'var(--accent-ochre)'
                            : 'var(--accent-crimson)',
                      }}
                    />
                  </div>
                </div>
              );
            }
          )}
        </div>

        {/* 11 NIC Topic Breakdown */}
        <section className="ref-sheet" style={{ marginBottom: 28 }}>
          <div className="eyebrow">Разбивка по 11 темам NIC (ищи темы ниже 75%)</div>
          <div className="ref-table">
            {NIC_TOPICS.map((topic) => {
              const ts = selectedReport.topicScores[topic.id];
              const pct =
                ts && ts.total > 0
                  ? Math.round((ts.correct / ts.total) * 100)
                  : 0;
              return (
                <div
                  key={topic.id}
                  className="ref-row"
                  style={{ alignItems: 'center' }}
                >
                  <div className="ref-label">{topic.shortRu}</div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 16,
                    }}
                  >
                    <div
                      className="ledger-bar-track"
                      style={{ flex: 1, marginTop: 0 }}
                    >
                      <div
                        className="ledger-bar-fill"
                        style={{
                          width: `${pct}%`,
                          background:
                            pct >= 85
                              ? 'var(--accent-sage)'
                              : pct >= 75
                              ? 'var(--accent-ochre)'
                              : 'var(--accent-terracotta)',
                        }}
                      />
                    </div>
                    <span
                      className="mono"
                      style={{ fontSize: '0.82rem', minWidth: 96, textAlign: 'right' }}
                    >
                      {ts?.correct ?? 0}/{ts?.total ?? 0} ({pct}%)
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Detailed Question Review */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 16,
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <h2 className="section-heading">Разбор вопросов</h2>
          <div className="lang-switch">
            <button
              type="button"
              className={`lang-btn ${reviewWrongOnly ? 'active' : ''}`}
              onClick={() => {
                setReviewWrongOnly(true);
                setReviewLimit(25);
              }}
            >
              Только ошибки (
              {selectedReport.totalQuestions - selectedReport.correctCount})
            </button>
            <button
              type="button"
              className={`lang-btn ${!reviewWrongOnly ? 'active' : ''}`}
              onClick={() => {
                setReviewWrongOnly(false);
                setReviewLimit(25);
              }}
            >
              Все 110
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gap: 18 }}>
          {reviewItems.length === 0 ? (
            <div className="empty-state">
              <p style={{ margin: 0, color: 'var(--accent-sage)', fontWeight: 600 }}>
                Ни одной ошибки в этом экзамене!
              </p>
            </div>
          ) : (
            reviewItems.slice(0, reviewLimit).map(({ q, idx, chosen }) => (
              <div key={q.id}>
                <div
                  className="mono"
                  style={{
                    fontSize: '0.78rem',
                    color: 'var(--ink-muted)',
                    marginBottom: 6,
                  }}
                >
                  Вопрос #{idx + 1}{' '}
                  {chosen === undefined ? '(без ответа)' : ''}
                </div>
                <QuestionCard
                  question={q}
                  languageMode={languageMode}
                  selectedOption={chosen ?? -1}
                  showFeedback={true}
                  isBookmarked={progress.bookmarkedIds.includes(q.id)}
                  onSelectOption={() => {}}
                  onToggleBookmark={() => onToggleBookmark(q.id)}
                />
              </div>
            ))
          )}
          {reviewItems.length > reviewLimit && (
            <div style={{ textAlign: 'center', marginTop: 8 }}>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setReviewLimit((n) => n + 25)}
              >
                Показать ещё (осталось {reviewItems.length - reviewLimit})
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // 2. PRE-EXAM BRIEFING (3 UNIQUE 110-Q VARIANTS + ADAPTIVE)
  // -------------------------------------------------------------------------
  if (!mock) {
    return (
      <div className="study-workspace">
        <div className="study-header-bar">
          <button type="button" className="btn btn-ghost" onClick={onBackHome}>
            <ArrowLeft size={16} /> На главную
          </button>
          <span className="eyebrow">WA Prov · NIC 2026 Theory Simulator</span>
        </div>

        <section className="ref-sheet" style={{ marginBottom: 24 }}>
          <div className="eyebrow">Официальный стандарт Prov / NIC (2026)</div>
          <h1 className="display-title" style={{ fontSize: '2.05rem', marginBottom: 10 }}>
            3 разных экзамена по 110 вопросов (0 повторов)
          </h1>
          <p style={{ color: 'var(--ink-secondary)', maxWidth: '64ch', margin: 0 }}>
            Каждый вариант состоит строго из <strong>61 вопроса по научным основам (55%)</strong>{' '}
            и <strong>49 вопросов по уходу и процедурам (45%)</strong>, таймер 90 минут,
            проходной порог WA 75%. Для реальной готовности сдавай в верхнем
            режиме <strong>Prov EN</strong> (чистый английский + разрешённый словарь
            отдельных терминов) и выходи на <strong>85%+ во всех 3 вариантах</strong>.
          </p>
        </section>

        <div className="variant-grid">
          {VARIANT_META.map((v) => {
            const history = progress.examHistory.filter((e) => e.variantId === v.id);
            const best =
              history.length > 0
                ? Math.max(...history.map((e) => e.percentage))
                : null;
            const hasCert = history.some((e) => e.certQualifying);

            return (
              <div key={v.id} className="variant-card">
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    <span className="eyebrow">{v.tag}</span>
                    {hasCert && (
                      <span className="cert-badge-sm">
                        <Award size={12} /> 85%+ EN
                      </span>
                    )}
                  </div>
                  <h2
                    className="section-heading"
                    style={{ fontSize: '1.25rem', marginTop: 6 }}
                  >
                    {v.titleRu}
                  </h2>
                  <p
                    style={{
                      fontSize: '0.86rem',
                      color: 'var(--ink-secondary)',
                      margin: '8px 0 16px',
                      lineHeight: 1.45,
                    }}
                  >
                    {v.subtitleRu}
                  </p>
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 12,
                    paddingTop: 12,
                    borderTop: '1px solid var(--border-hairline)',
                  }}
                >
                  <div className="mono" style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                    {best !== null ? `Лучший: ${best}%` : 'Ещё не сдавался'}
                  </div>
                  <button
                    type="button"
                    className={v.id === 'adaptive' ? 'btn btn-outline' : 'btn btn-primary'}
                    style={{ padding: '8px 14px', fontSize: '0.84rem' }}
                    onClick={() => onStartNew(v.id)}
                  >
                    {v.id === 'adaptive' ? <Shuffle size={14} /> : <Play size={14} />}
                    Начать
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {progress.examHistory.length > 0 && (
          <section className="ref-sheet" style={{ marginTop: 28 }}>
            <div className="eyebrow">История попыток</div>
            <div className="ref-table">
              {progress.examHistory.map((attempt) => (
                <div
                  key={attempt.id}
                  className="ref-row"
                  style={{ alignItems: 'center' }}
                >
                  <div>
                    <div className="mono" style={{ fontWeight: 600 }}>
                      {attempt.percentage}%{' '}
                      <span
                        style={{
                          color: attempt.passed
                            ? 'var(--accent-sage)'
                            : 'var(--accent-crimson)',
                          fontSize: '0.78rem',
                        }}
                      >
                        {attempt.certQualifying
                          ? 'ЗАЧЁТ PROV'
                          : attempt.passed
                          ? 'СДАН'
                          : 'НЕ СДАН'}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                      {variantLabel(attempt.variantId)} ·{' '}
                      {attempt.examLanguage === 'prov-en'
                        ? 'Prov EN'
                        : attempt.examLanguage === 'bilingual'
                        ? 'EN+RU'
                        : 'RU'}{' '}
                      · {new Date(attempt.completedAt).toLocaleString('ru-RU')}
                    </div>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 12,
                    }}
                  >
                    <span className="mono" style={{ fontSize: '0.84rem' }}>
                      {attempt.correctCount}/{attempt.totalQuestions} ·{' '}
                      {formatTime(attempt.timeSpentSeconds)}
                    </span>
                    <button
                      type="button"
                      className="btn btn-outline"
                      style={{ padding: '6px 12px', fontSize: '0.82rem' }}
                      onClick={() => {
                        setSelectedReport(attempt);
                        setReviewWrongOnly(true);
                        setReviewLimit(25);
                      }}
                    >
                      Разбор
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // 3. ACTIVE TIMED EXAM INTERFACE
  // -------------------------------------------------------------------------
  const currentQId = mock.questionIds[mock.currentIndex];
  const currentQuestion = QUESTION_MAP[currentQId];
  const answeredCount = Object.keys(mock.answers).length;
  const isUrgent = mock.remainingSeconds <= 10 * 60;

  const handleSubmitExam = () => {
    const unanswered = mock.questionIds.length - answeredCount;
    const msg =
      unanswered > 0
        ? `Осталось ${unanswered} вопросов без ответа. Всё равно завершить экзамен и получить результат?`
        : 'Завершить экзамен и рассчитать итоговый балл?';
    if (window.confirm(msg)) {
      const attempt = onFinishExam();
      if (attempt) {
        setSelectedReport(attempt);
        setReviewWrongOnly(true);
        setReviewLimit(25);
      }
    }
  };

  const handleAbandon = () => {
    if (
      window.confirm(
        'Прервать текущий пробный экзамен без сохранения результата?'
      )
    ) {
      onAbandonExam();
    }
  };

  if (!currentQuestion) return null;

  return (
    <div className="study-workspace">
      <div className="exam-hud">
        <div className={`exam-timer ${isUrgent ? 'urgent' : ''}`}>
          <Clock size={17} />
          <span>{formatTime(mock.remainingSeconds)}</span>
        </div>

        <div className="mono" style={{ fontSize: '0.82rem' }}>
          {variantLabel(mock.variantId)} · {mock.currentIndex + 1}/
          {mock.questionIds.length} · Отвечено: {answeredCount}
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            className="btn btn-outline"
            style={{
              padding: '6px 11px',
              fontSize: '0.8rem',
              background: showNavigator ? 'var(--bg-subtle)' : 'var(--bg-surface)',
            }}
            onClick={() => setShowNavigator((v) => !v)}
          >
            <Grid size={14} />
            Сетка ({mock.flagged.length} фл.)
          </button>
          <button
            type="button"
            className="btn btn-primary"
            style={{ padding: '6px 12px', fontSize: '0.8rem' }}
            onClick={handleSubmitExam}
          >
            <CheckSquare size={14} />
            Сдать тест
          </button>
        </div>
      </div>

      {showNavigator && (
        <div className="exam-grid-drawer">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 10,
            }}
          >
            <div className="lang-switch">
              <button
                type="button"
                className={`lang-btn ${navFilter === 'all' ? 'active' : ''}`}
                onClick={() => setNavFilter('all')}
              >
                Все (110)
              </button>
              <button
                type="button"
                className={`lang-btn ${navFilter === 'unanswered' ? 'active' : ''}`}
                onClick={() => setNavFilter('unanswered')}
              >
                Без ответа ({mock.questionIds.length - answeredCount})
              </button>
              <button
                type="button"
                className={`lang-btn ${navFilter === 'flagged' ? 'active' : ''}`}
                onClick={() => setNavFilter('flagged')}
              >
                С флагом ({mock.flagged.length})
              </button>
            </div>

            <button
              type="button"
              className="btn btn-ghost"
              style={{ fontSize: '0.78rem', color: 'var(--accent-crimson)' }}
              onClick={handleAbandon}
            >
              <XCircle size={14} /> Отменить экзамен
            </button>
          </div>

          <div className="exam-grid">
            {mock.questionIds.map((qId, idx) => {
              const chosenOpt = mock.answers[qId];
              const isAns = chosenOpt !== undefined;
              const qItem = QUESTION_MAP[qId];
              const isCellCorrect = isAns && qItem && chosenOpt === qItem.correctIndex;
              const isFlag = mock.flagged.includes(qId);
              if (navFilter === 'unanswered' && isAns) return null;
              if (navFilter === 'flagged' && !isFlag) return null;

              const cellState = isAns
                ? isCellCorrect
                  ? 'answered-correct'
                  : 'answered-wrong'
                : '';

              return (
                <button
                  key={qId}
                  type="button"
                  className={`grid-cell ${cellState} ${
                    idx === mock.currentIndex ? 'current' : ''
                  } ${isFlag ? 'flagged' : ''}`}
                  onClick={() => {
                    onUpdateSession((prev) => ({ ...prev, currentIndex: idx }));
                    setShowNavigator(false);
                  }}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <QuestionCard
        key={currentQuestion.id}
        question={currentQuestion}
        languageMode={languageMode}
        selectedOption={mock.answers[currentQuestion.id]}
        showFeedback={true}
        isBookmarked={progress.bookmarkedIds.includes(currentQuestion.id)}
        isFlagged={mock.flagged.includes(currentQuestion.id)}
        onSelectOption={(optIdx) =>
          onUpdateSession((prev) => {
            if (prev.answers[currentQuestion.id] !== undefined) return prev;
            return {
              ...prev,
              answers: { ...prev.answers, [currentQuestion.id]: optIdx },
            };
          })
        }
        onToggleBookmark={() => onToggleBookmark(currentQuestion.id)}
        onToggleFlag={() =>
          onUpdateSession((prev) => {
            const exists = prev.flagged.includes(currentQuestion.id);
            return {
              ...prev,
              flagged: exists
                ? prev.flagged.filter((id) => id !== currentQuestion.id)
                : [...prev.flagged, currentQuestion.id],
            };
          })
        }
      />

      <div className="study-footer-actions">
        <button
          type="button"
          className="btn btn-outline"
          disabled={mock.currentIndex === 0}
          onClick={() =>
            onUpdateSession((prev) => ({
              ...prev,
              currentIndex: Math.max(0, prev.currentIndex - 1),
            }))
          }
        >
          <ArrowLeft size={15} /> Назад
        </button>

        {mock.currentIndex < mock.questionIds.length - 1 ? (
          <button
            type="button"
            className="btn btn-ink"
            onClick={() =>
              onUpdateSession((prev) => ({
                ...prev,
                currentIndex: Math.min(
                  prev.questionIds.length - 1,
                  prev.currentIndex + 1
                ),
              }))
            }
          >
            Следующий <ArrowRight size={15} />
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleSubmitExam}
          >
            <RotateCcw size={15} /> Завершить и проверить
          </button>
        )}
      </div>
    </div>
  );
}
