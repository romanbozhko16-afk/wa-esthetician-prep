import { ArrowRight, BookOpen, Clock, RotateCcw, Target } from 'lucide-react';
import { getQuestionsByTopic, QUESTIONS } from '../data/questions';
import { DOMAINS, TOPICS } from '../data/topics';
import type { DomainId, StudyProgress, TopicId } from '../types';

interface HomeViewProps {
  progress: StudyProgress;
  masteredCount: number;
  readinessPercent: number;
  onStartTopic: (topicId: TopicId) => void;
  onStartAllStudy: () => void;
  onStartMock: () => void;
  onOpenMistakes: () => void;
  onOpenReference: () => void;
  onResetProgress: () => void;
}

export function HomeView({
  progress,
  masteredCount,
  readinessPercent,
  onStartTopic,
  onStartAllStudy,
  onStartMock,
  onOpenMistakes,
  onOpenReference,
  onResetProgress,
}: HomeViewProps) {
  const accuracy =
    progress.totalAnswered > 0
      ? Math.round((progress.totalCorrect / progress.totalAnswered) * 100)
      : 0;

  const bestExam =
    progress.examHistory.length > 0
      ? Math.max(...progress.examHistory.map((e) => e.percentage))
      : null;

  const handleReset = () => {
    if (
      window.confirm(
        'Сбросить весь прогресс, историю экзаменов, ошибки и избранное? Это действие нельзя отменить.'
      )
    ) {
      onResetProgress();
    }
  };

  return (
    <div>
      {/* Asymmetric Editorial Hero */}
      <section className="hero-split">
        <div>
          <div className="eyebrow">
            Washington State DOL · NIC National Esthetics Theory (2026 CIB)
          </div>
          <h1 className="display-title">
            Подготовка к экзамену Esthetician до уверенной сдачи
          </h1>
          <p className="hero-lead">
            Полный тренажёр по формату D.L. Roope и NIC: 110 вопросов в точных
            пропорциях экзамена (55% научные основы, 45% уход и процедуры),
            таймер на 90 минут, законы штата Вашингтон (RCW 18.16 / WAC 308-20),
            двуязычный режим EN/RU и разбор каждой ловушки.
          </p>
          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={onStartMock}
            >
              <Clock size={16} />
              {progress.activeMock
                ? 'Продолжить экзамен (110 вопросов)'
                : 'Симулятор экзамена · 110 вопросов'}
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={onStartAllStudy}
            >
              <BookOpen size={16} />
              Учить все 110 вопросов
            </button>
            {progress.missedIds.length > 0 && (
              <button
                type="button"
                className="btn btn-outline"
                onClick={onOpenMistakes}
              >
                <Target size={16} />
                Ошибки ({progress.missedIds.length})
              </button>
            )}
          </div>
        </div>

        {/* Readiness Ledger */}
        <aside className="readiness-ledger" aria-label="Сводка готовности">
          <div className="ledger-header">
            <div>
              <div className="eyebrow">Готовность к экзамену</div>
              <div className="ledger-score mono">{readinessPercent}%</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className="eyebrow">Порог WA</div>
              <div className="mono" style={{ fontSize: '1.1rem', color: 'var(--accent-sage)' }}>
                75%
              </div>
            </div>
          </div>

          <div className="ledger-rows">
            <div className="ledger-row">
              <span>Освоено вопросов</span>
              <strong className="mono">
                {masteredCount} / {QUESTIONS.length}
              </strong>
            </div>
            <div className="ledger-row">
              <span>Точность ответов</span>
              <strong className="mono">
                {progress.totalAnswered > 0 ? `${accuracy}%` : 'Нет данных'}
              </strong>
            </div>
            <div className="ledger-row">
              <span>Лучший пробный экзамен</span>
              <strong className="mono">
                {bestExam !== null ? `${bestExam}%` : 'Не сдавался'}
              </strong>
            </div>
            <div className="ledger-row">
              <span>Незакрытые ошибки</span>
              <strong
                className="mono"
                style={{
                  color:
                    progress.missedIds.length > 0
                      ? 'var(--accent-terracotta)'
                      : 'var(--accent-sage)',
                }}
              >
                {progress.missedIds.length}
              </strong>
            </div>
            <div className="ledger-row">
              <span>Серия дней занятий</span>
              <strong className="mono">{progress.streakDays} дн.</strong>
            </div>
          </div>

          <div className="ledger-bar-track" aria-hidden="true">
            <div
              className="ledger-bar-fill"
              style={{ width: `${readinessPercent}%` }}
            />
          </div>
        </aside>
      </section>

      {/* Two Official NIC Domains */}
      <section className="domains-band">
        {(['scientific-concepts', 'skin-care-services'] as DomainId[]).map(
          (domainId, domainIdx) => {
            const domain = DOMAINS[domainId];
            const domainTopics = TOPICS.filter((t) => t.domain === domainId);

            return (
              <div key={domainId}>
                <div className="domain-header">
                  <div>
                    <div className="eyebrow">
                      Domain {domainIdx === 0 ? 'I' : 'II'} · {domain.titleEn}
                    </div>
                    <h2 className="section-heading" style={{ marginTop: 4 }}>
                      {domain.titleRu}
                    </h2>
                  </div>
                  <div className="domain-meta">
                    {domain.weightPercent}% экзамена · {domain.questionCount} вопросов
                  </div>
                </div>

                <div className="topic-list">
                  {domainTopics.map((topic, idx) => {
                    const topicQs = getQuestionsByTopic(topic.id);
                    const doneCount = topicQs.filter(
                      (q) => (progress.answeredCorrectly[q.id] ?? 0) >= 1
                    ).length;
                    const pct = Math.round((doneCount / topicQs.length) * 100);
                    const globalNumber =
                      domainIdx === 0 ? idx + 1 : 6 + idx + 1;

                    return (
                      <button
                        key={topic.id}
                        type="button"
                        className="topic-row"
                        onClick={() => onStartTopic(topic.id)}
                      >
                        <span className="topic-index">
                          {String(globalNumber).padStart(2, '0')}
                        </span>
                        <div>
                          <div className="topic-title-ru">{topic.titleRu}</div>
                          <div className="topic-title-en">{topic.titleEn}</div>
                        </div>
                        <div className="topic-desc">{topic.descriptionRu}</div>
                        <div className="topic-progress-col">
                          <span className="topic-progress-text">
                            {doneCount}/{topicQs.length} · {pct}%
                          </span>
                          <div className="topic-mini-bar">
                            <div
                              className="topic-mini-fill"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                        <span className="topic-arrow">
                          <ArrowRight size={16} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          }
        )}
      </section>

      {/* Quiet Footer Utilities */}
      <footer
        style={{
          marginTop: 56,
          paddingTop: 20,
          borderTop: '1px solid var(--border-hairline)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
          Прогресс сохраняется автоматически на этом устройстве.{' '}
          <button
            type="button"
            className="btn-ghost"
            onClick={onOpenReference}
            style={{
              display: 'inline',
              padding: '2px 4px',
              textDecoration: 'underline',
              color: 'var(--ink-primary)',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            Открыть шпаргалки и словарь терминов
          </button>
        </div>

        {progress.totalAnswered > 0 && (
          <button
            type="button"
            className="btn btn-ghost"
            onClick={handleReset}
            style={{ fontSize: '0.82rem' }}
          >
            <RotateCcw size={14} />
            Сбросить прогресс
          </button>
        )}
      </footer>
    </div>
  );
}
