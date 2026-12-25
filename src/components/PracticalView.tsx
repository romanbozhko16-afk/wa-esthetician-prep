import { AlertTriangle, Check, MapPin } from 'lucide-react';
import { useState } from 'react';
import {
  WA_KIT_ITEMS,
  WA_PRACTICAL_SECTIONS,
  WA_PROV_DICTIONARY_CENTERS,
} from '../data/practical';
import type { StudyProgress } from '../types';

interface PracticalViewProps {
  progress: StudyProgress;
  onToggleKitItem: (id: string) => void;
  onTogglePracticalStep: (id: string) => void;
}

export function PracticalView({
  progress,
  onToggleKitItem,
  onTogglePracticalStep,
}: PracticalViewProps) {
  const [subTab, setSubTab] = useState<'sections' | 'kit' | 'prov'>('sections');

  const totalCheckpoints = WA_PRACTICAL_SECTIONS.reduce(
    (acc, sec) => acc + sec.checkpoints.length,
    0
  );
  const doneCheckpoints = progress.completedPracticalSteps.length;
  const doneKit = progress.checkedKitItems.length;

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div className="eyebrow">
          Washington State Prov CIB (Dec 2026) · $119 · Порог 75% · Только английский
        </div>
        <h1 className="display-title" style={{ fontSize: '2.15rem', marginBottom: 8 }}>
          Практический экзамен WA и правила Prov
        </h1>
        <p style={{ color: 'var(--ink-secondary)', margin: 0, maxWidth: '64ch' }}>
          Пошаговый чек-лист всех 8 секций практического экзамена в Вашингтоне
          (включая 2 дополнительные секции штата: микродермабразию и ресницы),
          сборка чемодана и инструкция по бронированию русско-английского словаря
          на теорию.
        </p>
      </div>

      <div className="ref-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'sections'}
          className={`ref-tab ${subTab === 'sections' ? 'active' : ''}`}
          onClick={() => setSubTab('sections')}
        >
          8 секций практики ({doneCheckpoints}/{totalCheckpoints})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'kit'}
          className={`ref-tab ${subTab === 'kit' ? 'active' : ''}`}
          onClick={() => setSubTab('kit')}
        >
          Сборка чемодана ({doneKit}/{WA_KIT_ITEMS.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'prov'}
          className={`ref-tab ${subTab === 'prov' ? 'active' : ''}`}
          onClick={() => setSubTab('prov')}
        >
          Prov 2026 + Словарь RU
        </button>
      </div>

      {subTab === 'sections' && (
        <div style={{ display: 'grid', gap: 20 }}>
          {WA_PRACTICAL_SECTIONS.map((sec) => {
            const secDone = sec.checkpoints.filter((c) =>
              progress.completedPracticalSteps.includes(c.id)
            ).length;

            return (
              <section key={sec.id} className="ref-sheet" style={{ marginBottom: 0 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: 12,
                    flexWrap: 'wrap',
                  }}
                >
                  <div>
                    <div className="eyebrow">
                      Секция {sec.number} · {sec.duration}
                      {sec.isWaExtra ? ' · ДОП. СЕКЦИЯ ШТАТА WA' : ''}
                    </div>
                    <h2 className="section-heading" style={{ marginTop: 4 }}>
                      {sec.titleRu}
                    </h2>
                    <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                      {sec.titleEn}
                    </div>
                  </div>
                  <div className="mono" style={{ fontSize: '0.84rem', color: 'var(--accent-sage)' }}>
                    {secDone}/{sec.checkpoints.length} отработано
                  </div>
                </div>

                <div className="practical-warning">
                  <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{sec.warningRu}</span>
                </div>

                <div className="checklist-stack">
                  {sec.checkpoints.map((cp) => {
                    const checked = progress.completedPracticalSteps.includes(cp.id);
                    return (
                      <button
                        key={cp.id}
                        type="button"
                        className={`check-row ${checked ? 'checked' : ''}`}
                        onClick={() => onTogglePracticalStep(cp.id)}
                      >
                        <span className="check-box">{checked && <Check size={13} />}</span>
                        <div>
                          <div className="check-en">{cp.textEn}</div>
                          <div className="check-ru">{cp.textRu}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {subTab === 'kit' && (
        <div style={{ display: 'grid', gap: 22 }}>
          {(
            [
              'Universal & Sanitation',
              'Facial & Exfoliation',
              'Waxing, Makeup & Extras',
            ] as const
          ).map((cat) => {
            const items = WA_KIT_ITEMS.filter((i) => i.category === cat);
            return (
              <section key={cat} className="ref-sheet" style={{ marginBottom: 0 }}>
                <div className="eyebrow">{cat}</div>
                <div className="checklist-stack" style={{ marginTop: 12 }}>
                  {items.map((item) => {
                    const checked = progress.checkedKitItems.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className={`check-row ${checked ? 'checked' : ''}`}
                        onClick={() => onToggleKitItem(item.id)}
                      >
                        <span className="check-box">{checked && <Check size={13} />}</span>
                        <div>
                          <div className="check-en">
                            {item.nameEn}
                            {item.critical && (
                              <span className="tricky-tag" style={{ marginLeft: 8 }}>
                                Критично NIC
                              </span>
                            )}
                          </div>
                          <div className="check-ru">{item.noteRu}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {subTab === 'prov' && (
        <div style={{ display: 'grid', gap: 22 }}>
          <section className="ref-sheet" style={{ marginBottom: 0 }}>
            <div className="eyebrow">Официальная опция Prov (WA CIB 2026.12.22, стр. 13)</div>
            <h2 className="section-heading" style={{ marginTop: 4 }}>
              Как забронировать русско-английский словарь на письменный экзамен
            </h2>
            <p style={{ color: 'var(--ink-secondary)', marginTop: 10 }}>
              Письменный экзамен Esthetician в штате Вашингтон сдаётся на
              английском (или испанском/корейском/вьетнамском). Но NIC и Prov
              официально разрешают использовать на экзамене бумажный{' '}
              <strong>слово-в-слово (word-to-word) русско-английский словарь</strong>{' '}
              без определений и картинок в одном из 8 официальных центров Prov Testing Center.
            </p>
            <div className="ref-table">
              <div className="ref-row">
                <div className="ref-label">Шаг 1 · Заявка ДО записи</div>
                <div>
                  Заполнить <strong>WA Translation Dictionary Request Form</strong> и
                  отправить на <strong className="mono">proctorsupport@provexam.com</strong>.
                  Дождаться подтверждения, что словарь зарезервирован, ДО бронирования слота!
                </div>
              </div>
              <div className="ref-row">
                <div className="ref-label">Шаг 2 · Запись на экзамен</div>
                <div>
                  После одобрения от WA DOL записаться на{' '}
                  <strong className="mono">provexam.com/scheduler</strong> (или по телефону{' '}
                  <strong className="mono">(801) 733-4455</strong>). Имя должно совпадать
                  буква-в-букву с действующим ID с фото и подписью.
                </div>
              </div>
              <div className="ref-row">
                <div className="ref-label">Шаг 3 · Пошлины и правила дня</div>
                <div>
                  Теория: <strong>$169</strong> (110 вопросов, 90 мин). Практика:{' '}
                  <strong>$119</strong>. Бесплатный перенос за <strong>3+ дня</strong>.
                  В туалет сходи ДО старта: на перерыве таймер идёт, а все прошлые
                  вопросы блокируются от изменений.
                </div>
              </div>
              <div className="ref-row">
                <div className="ref-label">Финальная репетиция ($30)</div>
                <div>
                  За неделю до реальной сдачи можно один раз пройти официальный
                  онлайн-пробник на <strong className="mono">provexam.com/bookstore</strong>{' '}
                  ($30), чтобы увидеть точно такой же компьютерный интерфейс Prov.
                </div>
              </div>
            </div>
          </section>

          <section className="ref-sheet" style={{ marginBottom: 0 }}>
            <div className="eyebrow">8 центров Prov в штате Вашингтон (теория + практика + словарь RU)</div>
            <div className="ref-table">
              {WA_PROV_DICTIONARY_CENTERS.map((c) => (
                <div key={c.city} className="ref-row">
                  <div className="ref-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <MapPin size={14} style={{ color: 'var(--accent-terracotta)' }} />
                    {c.city}
                  </div>
                  <div className="mono" style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                    {c.address}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
