import { Bookmark, Flag } from 'lucide-react';
import { TOPIC_MAP } from '../data/topics';
import type { LanguageMode, Question } from '../types';

const LETTERS = ['A', 'B', 'C', 'D'] as const;

interface QuestionCardProps {
  question: Question;
  languageMode: LanguageMode;
  selectedOption: number | undefined;
  showFeedback: boolean;
  isBookmarked: boolean;
  isFlagged?: boolean;
  onSelectOption: (optionIndex: number) => void;
  onToggleBookmark: () => void;
  onToggleFlag?: () => void;
}

export function QuestionCard({
  question,
  languageMode,
  selectedOption,
  showFeedback,
  isBookmarked,
  isFlagged,
  onSelectOption,
  onToggleBookmark,
  onToggleFlag,
}: QuestionCardProps) {
  const topicMeta = TOPIC_MAP[question.topic];
  const isAnswered = selectedOption !== undefined;
  const isCorrect = isAnswered && selectedOption === question.correctIndex;

  return (
    <article className="question-card" aria-live="polite">
      <div className="question-meta-row">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <span className="source-tag">
            {topicMeta ? topicMeta.shortRu : question.topic} · {question.sourceTag}
          </span>
          {showFeedback && question.difficulty === 'tricky' && (
            <span className="tricky-tag">Ловушка NIC</span>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {onToggleFlag && (
            <button
              type="button"
              className="btn btn-ghost"
              onClick={onToggleFlag}
              aria-pressed={isFlagged}
              title="Отметить вопрос для проверки"
              style={{
                color: isFlagged ? 'var(--accent-ochre)' : undefined,
                fontSize: '0.82rem',
              }}
            >
              <Flag size={15} fill={isFlagged ? 'currentColor' : 'none'} />
              {isFlagged ? 'Отмечен' : 'Флаг'}
            </button>
          )}
          <button
            type="button"
            className="btn btn-ghost"
            onClick={onToggleBookmark}
            aria-pressed={isBookmarked}
            title="Сохранить в избранное"
            style={{
              color: isBookmarked ? 'var(--accent-terracotta)' : undefined,
              fontSize: '0.82rem',
            }}
          >
            <Bookmark size={15} fill={isBookmarked ? 'currentColor' : 'none'} />
            {isBookmarked ? 'В избранном' : 'Сохранить'}
          </button>
        </div>
      </div>

      {languageMode !== 'ru' && (
        <h2 className="question-text-en">{question.questionEn}</h2>
      )}
      {languageMode === 'bilingual' && (
        <p className="question-text-ru">{question.questionRu}</p>
      )}
      {languageMode === 'ru' && (
        <h2 className="question-text-ru primary-ru">{question.questionRu}</h2>
      )}

      <div className="options-stack" role="radiogroup" aria-label="Варианты ответа">
        {question.optionsEn.map((optEn, idx) => {
          const optRu = question.optionsRu[idx];
          const isChosen = selectedOption === idx;
          const isRightOption = idx === question.correctIndex;

          let stateClass = '';
          if (showFeedback && isAnswered) {
            if (isRightOption) {
              stateClass = 'correct';
            } else if (isChosen && !isRightOption) {
              stateClass = 'wrong';
            }
          } else if (isChosen) {
            stateClass = 'selected';
          }

          return (
            <button
              key={idx}
              type="button"
              className={`option-btn ${stateClass}`}
              disabled={showFeedback && isAnswered}
              onClick={() => onSelectOption(idx)}
              role="radio"
              aria-checked={isChosen}
            >
              <span className="option-letter">{LETTERS[idx]}</span>
              <div>
                {languageMode !== 'ru' && <div className="option-en">{optEn}</div>}
                {languageMode === 'bilingual' && <div className="option-ru">{optRu}</div>}
                {languageMode === 'ru' && <div className="option-en">{optRu}</div>}
              </div>
              <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                {showFeedback && isAnswered && isRightOption
                  ? 'ВЕРНО'
                  : showFeedback && isAnswered && isChosen && !isRightOption
                  ? 'ОШИБКА'
                  : ''}
              </span>
            </button>
          );
        })}
      </div>

      {showFeedback && isAnswered && (
        <div className={`explanation-box ${isCorrect ? '' : 'is-wrong'}`}>
          <div className={`explanation-title ${isCorrect ? 'ok' : 'err'}`}>
            {isCorrect
              ? 'Верный ответ'
              : `Правильный ответ: ${LETTERS[question.correctIndex]}`}
          </div>
          <p className="explanation-text">{question.explanationRu}</p>
          <div className="memory-hook">
            <strong>Шпаргалка для экзамена:</strong> {question.memoryHookRu}
          </div>
        </div>
      )}
    </article>
  );
}
