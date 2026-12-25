import {
  ArrowRight,
  Award,
  BookOpen,
  ClipboardCheck,
  Clock,
  RotateCcw,
  Target,
} from 'lucide-react';
import { getQuestionsByTopic, NIC_QUESTIONS } from '../data/questions';
import { GLOSSARY } from '../data/reference';
import { DOMAINS, TOPICS } from '../data/topics';
import type { DomainId, StudyProgress, TopicId } from '../types';

interface HomeViewProps {
  progress: StudyProgress;
  masteredNicCount: number;
  nicMasteryPercent: number;
  passedVariants85: readonly string[];
  passedVariantsProvEn85: readonly string[];
  onStartTopic: (topicId: TopicId) => void;
  onStartAllNicStudy: () => void;
  onOpenMock: () => void;
  onOpenMistakes: () => void;
  onOpenPractical: () => void;
  onOpenReference: () => void;
  onResetProgress: () => void;
}

export function HomeView({
  progress,
  masteredNicCount,
  nicMasteryPercent,
  passedVariants85,
  passedVariantsProvEn85,
  onStartTopic,
  onStartAllNicStudy,
  onOpenMock,
  onOpenMistakes,
  onOpenPractical,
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

  const isCertifiedReady = passedVariantsProvEn85.length >= 3;

  const handleReset = () => {
    if (
      window.confirm(
        'Сбросить весь прогресс, историю экзаменов, ошибки, закладки и чек-лист практики? Это действие нельзя отменить.'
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
            Washington State DOL · Prov / NIC National Esthetics Theory (2026 CIB)
          </div>
          <h1 className="display-title">
            Жёсткая подготовка к экзамену Esthetician без сюрпризов
          </h1>
          <p className="hero-lead">
            <strong>330 вопросов чистого экзамена NIC</strong> (3 абсолютно разных
            пробных теста по 110 вопросов без повторов) + отдельный модуль по
            законам штата Вашингтон и правилам Prov (20 вопросов) + чек-лист
            всех 8 секций практического экзамена. Никаких «подарочных» вариантов:
            только реальная сложность и режим <strong>Prov EN со словарём терминов</strong>.
          </p>
          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={onOpenMock}
            >
              <Clock size={16} />
              {progress.activeMock
                ? 'Продолжить пробный экзамен'
                : 'Пробные экзамены · 3 варианта x 110'}
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={onStartAllNicStudy}
            >
              <BookOpen size={16} />
              Учить базу NIC (330)
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={onOpenPractical}
            >
              <ClipboardCheck size={16} />
              Практика WA (8 секций)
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

        {/* Strict Readiness & 3-Exam Certification Ledger */}
        <aside className="readiness-ledger" aria-label="Сводка готовности к Prov">
          <div className="ledger-header">
            <div>
              <div className="eyebrow">Освоение базы NIC</div>
              <div className="ledger-score mono">{nicMasteryPercent}%</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className="eyebrow">Цель / Порог WA</div>
              <div className="mono" style={{ fontSize: '1.05rem', color: 'var(--accent-sage)' }}>
                85%+ / 75%
              </div>
            </div>
          </div>

          <div className="ledger-rows">
            <div className="ledger-row">
              <span>Освоено вопросов NIC</span>
              <strong className="mono">
                {masteredNicCount} / {NIC_QUESTIONS.length}
              </strong>
            </div>
            <div className="ledger-row">
              <span>Сдано на 85%+ (Prov EN)</span>
              <strong
                className="mono"
                style={{
                  color: isCertifiedReady
                    ? 'var(--accent-sage)'
                    : 'var(--ink-primary)',
                }}
              >
                {passedVariantsProvEn85.length} / 3
              </strong>
            </div>
            <div className="ledger-row">
              <span>Сдано на 85%+ (любой язык)</span>
              <strong className="mono">{passedVariants85.length} / 3</strong>
            </div>
            <div className="ledger-row">
              <span>Точность / Лучший экзамен</span>
              <strong className="mono">
                {progress.totalAnswered > 0 ? `${accuracy}%` : 'нет'} ·{' '}
                {bestExam !== null ? `${bestExam}%` : 'нет'}
              </strong>
            </div>
            <div className="ledger-row">
              <span>Ошибки в отработке / Серия</span>
              <strong className="mono">
                <span
                  style={{
                    color:
                      progress.missedIds.length > 0
                        ? 'var(--accent-terracotta)'
                        : 'var(--accent-sage)',
                  }}
                >
                  {progress.missedIds.length}
                </span>{' '}
                / {progress.streakDays} дн.
              </strong>
            </div>
          </div>

          <div className="cert-strip">
            {(['set-1', 'set-2', 'set-3'] as const).map((v, i) => {
              const enPass = passedVariantsProvEn85.includes(v);
              const anyPass = passedVariants85.includes(v);
              return (
                <div
                  key={v}
                  className={`cert-pill ${enPass ? 'done-en' : anyPass ? 'done-any' : ''}`}
                >
                  <Award size={13} />
                  <span>Вар. {i + 1}</span>
                </div>
              );
            })}
          </div>

          <div className="ledger-bar-track" aria-hidden="true">
            <div
              className="ledger-bar-fill"
              style={{ width: `${nicMasteryPercent}%` }}
            />
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--ink-muted)', marginTop: 8 }}>
            {isCertifiedReady
              ? 'Все 3 разных экзамена по 110 вопросов сданы на 85%+ в режиме Prov EN. Можно уверенно записываться в Prov!'
              : 'Ориентир уверенной сдачи: пройти все 3 разных варианта по 110 вопросов в режиме Prov EN минимум на 85%.'}
          </div>
        </aside>
      </section>

      {/* Official NIC Domains + Separate WA State Bonus Module */}
      <section className="domains-band">
        {(['scientific-concepts', 'skin-care-services', 'wa-state-bonus'] as DomainId[]).map(
          (domainId, domainIdx) => {
            const domain = DOMAINS[domainId];
            const domainTopics = TOPICS.filter((t) => t.domain === domainId);

            return (
              <div key={domainId}>
                <div className="domain-header">
                  <div>
                    <div className="eyebrow">
                      {domainIdx === 0
                        ? `Domain I · ${domain.titleEn}`
                        : domainIdx === 1
                        ? `Domain II · ${domain.titleEn}`
                        : `Отдельный модуль · ${domain.titleEn}`}
                    </div>
                    <h2 className="section-heading" style={{ marginTop: 4 }}>
                      {domain.titleRu}
                    </h2>
                  </div>
                  <div className="domain-meta">
                    {domain.weightPercent > 0
                      ? `${domain.weightPercent}% экзамена · ${domain.perExamCount} в тесте · ${domain.totalBankCount} в базе`
                      : `Вне 110 NIC · ${domain.totalBankCount} вопросов`}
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
                      domainIdx === 0
                        ? idx + 1
                        : domainIdx === 1
                        ? 6 + idx + 1
                        : 12;

                    return (
                      <button
                        key={topic.id}
                        type="button"
                        className="topic-row"
                        onClick={() => onStartTopic(topic.id)}
                      >
                        <span className="topic-index">
                          {domainIdx === 2 ? 'WA' : String(globalNumber).padStart(2, '0')}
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
            Шпаргалки и словарь ({GLOSSARY.length} терминов)
          </button>
        </div>

        {(progress.totalAnswered > 0 ||
          progress.checkedKitItems.length > 0 ||
          progress.completedPracticalSteps.length > 0) && (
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
