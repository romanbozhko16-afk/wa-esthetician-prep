import { useMemo, useState } from 'react';
import { GLOSSARY, REFERENCE_SHEETS } from '../data/reference';

export function ReferenceView() {
  const [tab, setTab] = useState<'sheets' | 'glossary'>('sheets');
  const [query, setQuery] = useState('');

  const filteredGlossary = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GLOSSARY;
    return GLOSSARY.filter(
      (item) =>
        item.termEn.toLowerCase().includes(q) ||
        item.termRu.toLowerCase().includes(q) ||
        item.definitionRu.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div className="eyebrow">Справочник экзамена NIC & WA DOL</div>
        <h1 className="display-title" style={{ fontSize: '2.2rem', marginBottom: 8 }}>
          Шпаргалки и словарь терминов
        </h1>
        <p style={{ color: 'var(--ink-secondary)', margin: 0, maxWidth: '62ch' }}>
          Самые частые таблицы, цифры и ловушки, которые нужно знать наизусть
          перед походом в D.L. Roope.
        </p>
      </div>

      <div className="ref-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'sheets'}
          className={`ref-tab ${tab === 'sheets' ? 'active' : ''}`}
          onClick={() => setTab('sheets')}
        >
          Шпаргалки ({REFERENCE_SHEETS.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'glossary'}
          className={`ref-tab ${tab === 'glossary' ? 'active' : ''}`}
          onClick={() => setTab('glossary')}
        >
          Словарь EN / RU ({GLOSSARY.length})
        </button>
      </div>

      {tab === 'sheets' ? (
        <div>
          {REFERENCE_SHEETS.map((sheet) => (
            <section key={sheet.id} className="ref-sheet">
              <div className="eyebrow">{sheet.tag}</div>
              <h2 className="section-heading" style={{ marginTop: 4 }}>
                {sheet.titleRu}
              </h2>
              <div
                style={{
                  fontSize: '0.84rem',
                  color: 'var(--ink-muted)',
                  marginTop: 2,
                }}
              >
                {sheet.subtitleEn}
              </div>

              <div className="ref-table">
                {sheet.rows.map((row, idx) => (
                  <div key={idx} className="ref-row">
                    <div className="ref-label">{row.label}</div>
                    <div>
                      <div>{row.detail}</div>
                      {row.tip && <div className="ref-tip">Важно: {row.tip}</div>}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <section className="ref-sheet">
          <input
            type="search"
            className="search-input"
            placeholder="Поиск термина на английском или русском (например: Anagen, Milia, pH)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Поиск по словарю терминов"
          />

          {filteredGlossary.length === 0 ? (
            <p style={{ color: 'var(--ink-muted)' }}>
              Ничего не найдено по запросу «{query}».
            </p>
          ) : (
            <div className="glossary-grid">
              {filteredGlossary.map((item) => (
                <div key={item.termEn} className="glossary-row">
                  <div>
                    <div className="glossary-en">{item.termEn}</div>
                    <div className="glossary-ru">{item.termRu}</div>
                  </div>
                  <div className="glossary-cat">{item.category}</div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                    {item.definitionRu}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
