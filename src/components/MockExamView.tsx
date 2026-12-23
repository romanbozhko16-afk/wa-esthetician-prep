import {
  ArrowLeft,
  ArrowRight,
  CheckSquare,
  Clock,
  Grid,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { QUESTION_MAP } from '../data/questions';
import { DOMAINS, TOPICS } from '../data/topics';
import type {
  ActiveMockSession,
  ExamAttempt,
  LanguageMode,
  StudyProgress,
} from '../types';
import { QuestionCard } from './QuestionCard';

interface MockExamViewProps {
  progress: StudyProgress;
  languageMode: LanguageMode;
  onStartNew: () => void;
  onUpdateSession: (
    updater: (session: ActiveMockSession) => ActiveMockSession | null
  ) => void;
  onFinishExam: () => ExamAttempt | null;
  onAbandonExam: () => void;
  onToggleBookmark: (questionId: string) => void;
  onBackHome: () => void;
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

  // Live 1-second exam timer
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
  // 1. SCORE REPORT VIEW (after finishing or clicking an attempt in history)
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
            <ArrowLeft size={16} /> К экзамену
          </button>
          <span className="eyebrow">Отчёт по экзамену NIC</span>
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
              {selectedReport.passed
                ? 'ЭКЗАМЕН СДАН (ПОРОГ 75%)'
                : 'ПОКА НИЖЕ ПОРОГА 75%'}
            </div>
            <h1 className="section-heading" style={{ marginTop: 6 }}>
              {selectedReport.correctCount} из {selectedReport.totalQuestions}{' '}
              верно
            </h1>
            <p style={{ color: 'var(--ink-secondary)', margin: '8px 0 0' }}>
              Затраченное время:{' '}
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

        {/* Two NIC Domains */}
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
                          pct >= 75
                            ? 'var(--accent-sage)'
                            : 'var(--accent-crimson)',
                      }}
                    />
                  </div>
                </div>
              );
            }
          )}
        </div>

        {/* Per-Topic Breakdown */}
        <section className="ref-sheet" style={{ marginBottom: 28 }}>
          <div className="eyebrow">Разбивка по 11 темам экзамена</div>
          <div className="ref-table">
            {TOPICS.map((topic) => {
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
                            pct >= 75
                              ? 'var(--accent-sage)'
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
              onClick={() => setReviewWrongOnly(true)}
            >
              Только ошибки (
              {selectedReport.totalQuestions - selectedReport.correctCount})
            </button>
            <button
              type="button"
              className={`lang-btn ${!reviewWrongOnly ? 'active' : ''}`}
              onClick={() => setReviewWrongOnly(false)}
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
  // 2. PRE-EXAM BRIEFING (when no active mock is running)
  // -------------------------------------------------------------------------
  if (!mock) {
    return (
      <div className="study-workspace">
        <div className="study-header-bar">
          <button type="button" className="btn btn-ghost" onClick={onBackHome}>
            <ArrowLeft size={16} /> На главную
          </button>
          <span className="eyebrow">D.L. Roope · NIC Theory Simulator</span>
        </div>

        <section className="ref-sheet">
          <div className="eyebrow">Официальный формат экзамена</div>
          <h1 className="display-title" style={{ fontSize: '2.1rem' }}>
            Пробный экзамен: 110 вопросов за 90 минут
          </h1>
          <p style={{ color: 'var(--ink-secondary)', maxWidth: '62ch' }}>
            Полная симуляция письменного экзамена штата Вашингтон. Во время
            теста подсказки и разборы скрыты, как в реальном центре D.L. Roope.
            Можно отмечать сомнительные вопросы флагом и возвращаться к ним
            через сетку навигации.
          </p>

          <div className="ref-table">
            <div className="ref-row">
              <div className="ref-label">Количество вопросов</div>
              <div>110 (61 Научные основы · 49 Уход и процедуры)</div>
            </div>
            <div className="ref-row">
              <div className="ref-label">Лимит времени</div>
              <div>90 минут (автосохранение при закрытии вкладки)</div>
            </div>
            <div className="ref-row">
              <div className="ref-label">Проходной балл</div>
              <div>75% и выше</div>
            </div>
          </div>

          <div style={{ marginTop: 24, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={onStartNew}
            >
              <Play size={16} />
              Начать 110-вопросный экзамен
            </button>
          </div>
        </section>

        {progress.examHistory.length > 0 && (
          <section className="ref-sheet">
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
                        {attempt.passed ? 'СДАН' : 'НЕ СДАН'}
                      </span>
                    </div>
                    <div
                      style={{
                        fontSize: '0.78rem',
                        color: 'var(--ink-muted)',
                      }}
                    >
                      {new Date(attempt.completedAt).toLocaleString('ru-RU')}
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
                      {attempt.correctCount}/{attempt.totalQuestions} · время{' '}
                      {formatTime(attempt.timeSpentSeconds)}
                    </span>
                    <button
                      type="button"
                      className="btn btn-outline"
                      style={{ padding: '6px 12px', fontSize: '0.82rem' }}
                      onClick={() => setSelectedReport(attempt)}
                    >
                      Открыть разбор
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
      if (attempt) setSelectedReport(attempt);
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
      {/* Dark Ink Exam HUD */}
      <div className="exam-hud">
        <div className={`exam-timer ${isUrgent ? 'urgent' : ''}`}>
          <Clock size={17} />
          <span>{formatTime(mock.remainingSeconds)}</span>
        </div>

        <div className="mono" style={{ fontSize: '0.84rem' }}>
          Вопрос {mock.currentIndex + 1} / {mock.questionIds.length} · Отвечено:{' '}
          {answeredCount}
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

      {/* Collapsible 110-Question Navigator Drawer */}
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
              const isAns = mock.answers[qId] !== undefined;
              const isFlag = mock.flagged.includes(qId);
              if (navFilter === 'unanswered' && isAns) return null;
              if (navFilter === 'flagged' && !isFlag) return null;

              return (
                <button
                  key={qId}
                  type="button"
                  className={`grid-cell ${isAns ? 'answered' : ''} ${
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
        question={currentQuestion}
        languageMode={languageMode}
        selectedOption={mock.answers[currentQuestion.id]}
        showFeedback={false}
        isBookmarked={progress.bookmarkedIds.includes(currentQuestion.id)}
        isFlagged={mock.flagged.includes(currentQuestion.id)}
        onSelectOption={(optIdx) =>
          onUpdateSession((prev) => ({
            ...prev,
            answers: { ...prev.answers, [currentQuestion.id]: optIdx },
          }))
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
