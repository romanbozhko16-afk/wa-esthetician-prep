import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import { NIC_QUESTIONS, QUESTION_MAP, QUESTIONS } from '../data/questions';
import { TOPIC_MAP } from '../data/topics';
import type { LanguageMode, Question, StudyProgress, TopicId } from '../types';
import { QuestionCard } from './QuestionCard';

export type StudyDeckMode =
  | { kind: 'topic'; topicId: TopicId }
  | { kind: 'all-nic' }
  | { kind: 'mistakes' }
  | { kind: 'bookmarks' };

interface StudyViewProps {
  deck: StudyDeckMode;
  progress: StudyProgress;
  languageMode: LanguageMode;
  onRecordAnswer: (questionId: string, isCorrect: boolean) => void;
  onToggleBookmark: (questionId: string) => void;
  onBackHome: () => void;
}

type FilterMode = 'all' | 'hard' | 'unmastered';

export function StudyView({
  deck,
  progress,
  languageMode,
  onRecordAnswer,
  onToggleBookmark,
  onBackHome,
}: StudyViewProps) {
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sessionAnswers, setSessionAnswers] = useState<Record<string, number>>({});
  const [isFinished, setIsFinished] = useState(false);

  const baseQuestions: Question[] = useMemo(() => {
    let list: Question[] = [];
    if (deck.kind === 'topic') {
      list = QUESTIONS.filter((q) => q.topic === deck.topicId);
    } else if (deck.kind === 'all-nic') {
      list = NIC_QUESTIONS;
    } else if (deck.kind === 'mistakes') {
      list = progress.missedIds
        .map((id) => QUESTION_MAP[id])
        .filter((q): q is Question => Boolean(q));
    } else {
      list = progress.bookmarkedIds
        .map((id) => QUESTION_MAP[id])
        .filter((q): q is Question => Boolean(q));
    }

    if (filterMode === 'hard') {
      return list.filter((q) => q.difficulty === 'hard');
    }
    if (filterMode === 'unmastered') {
      return list.filter((q) => (progress.answeredCorrectly[q.id] ?? 0) === 0);
    }
    return list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deck, filterMode]);

  const titleRu =
    deck.kind === 'topic'
      ? TOPIC_MAP[deck.topicId]?.titleRu ?? 'Тема'
      : deck.kind === 'all-nic'
      ? 'Полная база NIC 2026 (330 вопросов)'
      : deck.kind === 'mistakes'
      ? 'Работа над ошибками'
      : 'Избранные вопросы';

  const handleChangeFilter = (next: FilterMode) => {
    setFilterMode(next);
    setCurrentIndex(0);
    setSessionAnswers({});
    setIsFinished(false);
  };

  if (baseQuestions.length === 0) {
    return (
      <div className="study-workspace">
        <div className="study-header-bar">
          <button type="button" className="btn btn-ghost" onClick={onBackHome}>
            <ArrowLeft size={16} /> К темам
          </button>
          <span className="eyebrow">{titleRu}</span>
        </div>
        <div className="empty-state">
          <CheckCircle2
            size={36}
            style={{ color: 'var(--accent-sage)', marginBottom: 12 }}
          />
          <h2 className="section-heading" style={{ marginBottom: 8 }}>
            {deck.kind === 'mistakes'
              ? 'Ошибок нет, всё закрыто'
              : deck.kind === 'bookmarks'
              ? 'В избранном пока пусто'
              : 'По этому фильтру вопросов нет'}
          </h2>
          <p style={{ color: 'var(--ink-secondary)', marginBottom: 20 }}>
            {deck.kind === 'mistakes'
              ? 'Любой вопрос, на котором ты ошибёшься в обучении или в одном из 3 пробных экзаменов, автоматически попадёт сюда.'
              : deck.kind === 'bookmarks'
              ? 'Нажимай «Сохранить» на сложных вопросах, чтобы повторять их перед экзаменом.'
              : 'Попробуй переключить фильтр обратно на «Все».'}
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 10 }}>
            {filterMode !== 'all' && (
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => handleChangeFilter('all')}
              >
                Показать все вопросы
              </button>
            )}
            <button type="button" className="btn btn-ink" onClick={onBackHome}>
              Вернуться к обзору
            </button>
          </div>
        </div>
      </div>
    );
  }

  const safeIndex = Math.min(currentIndex, baseQuestions.length - 1);
  const currentQuestion = baseQuestions[safeIndex];
  const selectedOption = sessionAnswers[currentQuestion.id];
  const isAnswered = selectedOption !== undefined;

  const handleSelect = (optionIdx: number) => {
    if (isAnswered) return;
    setSessionAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIdx }));
    onRecordAnswer(currentQuestion.id, optionIdx === currentQuestion.correctIndex);
  };

  const sessionCorrectCount = baseQuestions.filter(
    (q) => sessionAnswers[q.id] === q.correctIndex
  ).length;
  const sessionAnsweredCount = baseQuestions.filter(
    (q) => sessionAnswers[q.id] !== undefined
  ).length;

  if (isFinished) {
    const pct = Math.round((sessionCorrectCount / baseQuestions.length) * 100);
    return (
      <div className="study-workspace">
        <div className={`report-banner ${pct >= 75 ? 'passed' : 'failed'}`}>
          <div>
            <div className="eyebrow">Сессия завершена · {titleRu}</div>
            <h2 className="section-heading" style={{ marginTop: 6 }}>
              {pct >= 85
                ? 'Уверенный уровень (85%+)'
                : pct >= 75
                ? 'Проходной порог достигнут'
                : 'Нужно доработать слабые места'}
            </h2>
            <p style={{ color: 'var(--ink-secondary)', margin: '8px 0 0' }}>
              Правильно: {sessionCorrectCount} из {baseQuestions.length}. Все
              ошибки сохранены в разделе «Ошибки».
            </p>
          </div>
          <div className="report-big-score mono">{pct}%</div>
        </div>

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setCurrentIndex(0);
              setSessionAnswers({});
              setIsFinished(false);
            }}
          >
            <RotateCcw size={15} />
            Пройти ещё раз
          </button>
          <button type="button" className="btn btn-outline" onClick={onBackHome}>
            К списку тем
          </button>
        </div>
      </div>
    );
  }

  const progressPct = Math.round(((safeIndex + 1) / baseQuestions.length) * 100);

  return (
    <div className="study-workspace">
      <div className="study-header-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button type="button" className="btn btn-ghost" onClick={onBackHome}>
            <ArrowLeft size={16} /> Назад
          </button>
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.96rem' }}>{titleRu}</div>
            <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
              Вопрос {safeIndex + 1} из {baseQuestions.length} · Верно в сессии:{' '}
              {sessionCorrectCount}/{sessionAnsweredCount}
            </div>
          </div>
        </div>

        {(deck.kind === 'topic' || deck.kind === 'all-nic') && (
          <div className="lang-switch" aria-label="Фильтр вопросов">
            <button
              type="button"
              className={`lang-btn ${filterMode === 'all' ? 'active' : ''}`}
              onClick={() => handleChangeFilter('all')}
            >
              Все
            </button>
            <button
              type="button"
              className={`lang-btn ${filterMode === 'hard' ? 'active' : ''}`}
              onClick={() => handleChangeFilter('hard')}
            >
              Сложные
            </button>
            <button
              type="button"
              className={`lang-btn ${filterMode === 'unmastered' ? 'active' : ''}`}
              onClick={() => handleChangeFilter('unmastered')}
            >
              Новые
            </button>
          </div>
        )}
      </div>

      <div className="question-progress-track">
        <div
          className="question-progress-fill"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <QuestionCard
        key={currentQuestion.id}
        question={currentQuestion}
        languageMode={languageMode}
        selectedOption={selectedOption}
        showFeedback={true}
        isBookmarked={progress.bookmarkedIds.includes(currentQuestion.id)}
        onSelectOption={handleSelect}
        onToggleBookmark={() => onToggleBookmark(currentQuestion.id)}
      />

      <div className="study-footer-actions">
        <button
          type="button"
          className="btn btn-outline"
          disabled={safeIndex === 0}
          onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
        >
          <ArrowLeft size={15} /> Предыдущий
        </button>

        {safeIndex < baseQuestions.length - 1 ? (
          <button
            type="button"
            className="btn btn-ink"
            onClick={() => setCurrentIndex((i) => i + 1)}
          >
            {isAnswered ? 'Следующий вопрос' : 'Пропустить'}
            <ArrowRight size={15} />
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setIsFinished(true)}
          >
            Завершить сессию
          </button>
        )}
      </div>
    </div>
  );
}
