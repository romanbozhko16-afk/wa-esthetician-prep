import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import { QUESTION_MAP, QUESTIONS } from '../data/questions';
import { TOPIC_MAP } from '../data/topics';
import type { LanguageMode, Question, StudyProgress, TopicId } from '../types';
import { QuestionCard } from './QuestionCard';

export type StudyDeckMode =
  | { kind: 'topic'; topicId: TopicId }
  | { kind: 'all' }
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

type FilterMode = 'all' | 'tricky' | 'unmastered';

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

  // Snapshot the base list when deck or filter changes so answering a mistake
  // doesn't immediately shift the array out from under the user mid-question.
  const baseQuestions: Question[] = useMemo(() => {
    let list: Question[] = [];
    if (deck.kind === 'topic') {
      list = QUESTIONS.filter((q) => q.topic === deck.topicId);
    } else if (deck.kind === 'all') {
      list = QUESTIONS;
    } else if (deck.kind === 'mistakes') {
      list = progress.missedIds
        .map((id) => QUESTION_MAP[id])
        .filter((q): q is Question => Boolean(q));
    } else {
      list = progress.bookmarkedIds
        .map((id) => QUESTION_MAP[id])
        .filter((q): q is Question => Boolean(q));
    }

    if (filterMode === 'tricky') {
      return list.filter((q) => q.difficulty === 'tricky');
    }
    if (filterMode === 'unmastered') {
      return list.filter((q) => (progress.answeredCorrectly[q.id] ?? 0) === 0);
    }
    return list;
    // Intentionally exclude progress.missedIds/answeredCorrectly from shrinking an active session
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deck, filterMode]);

  const titleRu =
    deck.kind === 'topic'
      ? TOPIC_MAP[deck.topicId]?.titleRu ?? 'Тема'
      : deck.kind === 'all'
      ? 'Все 110 вопросов NIC & WA'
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
              ? 'Когда ты ошибёшься в обучении или пробном экзамене, вопросы автоматически соберутся здесь для прицельной отработки.'
              : deck.kind === 'bookmarks'
              ? 'Нажимай «Сохранить» на сложных вопросах, чтобы возвращаться к ним перед экзаменом.'
              : 'Попробуй переключить фильтр обратно на «Все вопросы».'}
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
        <div className="report-banner passed">
          <div>
            <div className="eyebrow">Сессия завершена · {titleRu}</div>
            <h2 className="section-heading" style={{ marginTop: 6 }}>
              {pct >= 85
                ? 'Отличное владение темой'
                : pct >= 75
                ? 'Уровень прохождения достигнут'
                : 'Нужно закрепить слабые места'}
            </h2>
            <p style={{ color: 'var(--ink-secondary)', margin: '8px 0 0' }}>
              Правильно: {sessionCorrectCount} из {baseQuestions.length}. Все
              ошибочные вопросы сохранены в разделе «Ошибки».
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

        {(deck.kind === 'topic' || deck.kind === 'all') && (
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
              className={`lang-btn ${filterMode === 'tricky' ? 'active' : ''}`}
              onClick={() => handleChangeFilter('tricky')}
            >
              Ловушки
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
