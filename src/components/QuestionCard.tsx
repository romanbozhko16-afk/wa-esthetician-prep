import { BookA, Bookmark, Flag } from 'lucide-react';
import { useMemo, useState } from 'react';
import { GLOSSARY } from '../data/reference';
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
  const [showDict, setShowDict] = useState(false);
  const [dictQuery, setDictQuery] = useState('');

  const topicMeta = TOPIC_MAP[question.topic];
  const isAnswered = selectedOption !== undefined;
  const isCorrect = isAnswered && selectedOption === question.correctIndex;

  // Automatically extract matching clinical/medical terms in this question for Prov word-to-word lookup
  const matchedTerms = useMemo(() => {
    const haystack = `${question.questionEn} ${question.optionsEn.join(' ')}`.toLowerCase();
    return GLOSSARY.filter((item) => {
      const escaped = item.termEn.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const rx =
        item.termEn.length <= 3
          ? new RegExp(`\\b${escaped}\\b`, 'i')
          : new RegExp(`\\b${escaped}`, 'i');
      return rx.test(haystack);
    });
  }, [question]);

  const dictResults = useMemo(() => {
    const q = dictQuery.trim().toLowerCase();
    if (!q) return matchedTerms;
    return GLOSSARY.filter(
      (g) =>
        g.termEn.toLowerCase().includes(q) || g.termRu.toLowerCase().includes(q)
    ).slice(0, 12);
  }, [dictQuery, matchedTerms]);

  const showEnPrimary = languageMode === 'prov-en' || languageMode === 'bilingual';
  const showRuSubtitle = languageMode === 'bilingual';

  return (
    <article className="question-card" aria-live="polite">
      <div className="question-meta-row">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <span className="source-tag">
            {topicMeta ? topicMeta.shortRu : question.topic} · {question.sourceTag}
          </span>
          {showFeedback && question.difficulty === 'hard' && (
            <span className="tricky-tag">Сложный NIC</span>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexWrap: 'wrap' }}>
          {languageMode === 'prov-en' && (
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => setShowDict((v) => !v)}
              aria-expanded={showDict}
              title="Разрешённый на экзамене Prov перевод отдельных терминов (слово-в-слово)"
              style={{
                color: showDict ? 'var(--accent-sage)' : undefined,
                fontSize: '0.82rem',
              }}
            >
              <BookA size={15} />
              Словарь{matchedTerms.length > 0 ? ` (${matchedTerms.length})` : ''}
            </button>
          )}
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

      {/* Official Prov-style Word-to-Word Dictionary Drawer (terms only, no definitions/spoilers) */}
      {languageMode === 'prov-en' && showDict && (
        <div className="prov-dict-box">
          <div className="prov-dict-header">
            <span className="eyebrow">
              Словарь Prov (word-to-word, без определений)
            </span>
            <input
              type="search"
              className="prov-dict-input"
              placeholder="Найти термин EN..."
              value={dictQuery}
              onChange={(e) => setDictQuery(e.target.value)}
            />
          </div>
          {dictResults.length === 0 ? (
            <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
              Термины из вопроса не найдены в словаре; введи слово вручную выше.
            </div>
          ) : (
            <div className="prov-dict-list">
              {dictResults.map((item) => (
                <div key={item.termEn} className="prov-dict-row">
                  <strong>{item.termEn}</strong>
                  <span>{item.termRu}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {showEnPrimary && (
        <h2 className="question-text-en">{question.questionEn}</h2>
      )}
      {showRuSubtitle && (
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
                {showEnPrimary && <div className="option-en">{optEn}</div>}
                {showRuSubtitle && <div className="option-ru">{optRu}</div>}
                {languageMode === 'ru' && <div className="option-en">{optRu}</div>}
              </div>
              <span
                className="mono"
                style={{
                  fontSize: '0.76rem',
                  fontWeight: 600,
                  color:
                    showFeedback && isAnswered && isRightOption
                      ? 'var(--accent-sage)'
                      : showFeedback && isAnswered && isChosen && !isRightOption
                      ? 'var(--accent-crimson)'
                      : 'var(--ink-muted)',
                }}
              >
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
          {languageMode === 'prov-en' && (
            <p
              style={{
                fontSize: '0.86rem',
                color: 'var(--ink-muted)',
                margin: '0 0 10px',
                paddingBottom: 10,
                borderBottom: '1px dashed var(--border-hairline)',
              }}
            >
              Перевод вопроса: {question.questionRu}
            </p>
          )}
          <p className="explanation-text">{question.explanationRu}</p>
          <div className="memory-hook">
            <strong>Запомнить для NIC:</strong> {question.memoryHookRu}
          </div>
        </div>
      )}
    </article>
  );
}
