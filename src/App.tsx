import {
  Bookmark,
  ClipboardCheck,
  Clock,
  FileText,
  Home,
  Target,
} from 'lucide-react';
import { useState } from 'react';
import { HomeView } from './components/HomeView';
import { MockExamView } from './components/MockExamView';
import { PracticalView } from './components/PracticalView';
import { ReferenceView } from './components/ReferenceView';
import { type StudyDeckMode, StudyView } from './components/StudyView';
import { useStudyStore } from './store/useStudyStore';
import type { LanguageMode, TopicId } from './types';

type ActiveTab = 'home' | 'study' | 'mock' | 'practical' | 'mistakes' | 'reference';

export function App() {
  const {
    progress,
    masteredNicCount,
    nicMasteryPercent,
    passedVariants85,
    passedVariantsProvEn85,
    setLanguageMode,
    recordStudyAnswer,
    toggleBookmark,
    toggleKitItem,
    togglePracticalStep,
    startNewMockExam,
    updateMockSession,
    finishMockExam,
    abandonMockExam,
    resetAllProgress,
  } = useStudyStore();

  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [studyDeck, setStudyDeck] = useState<StudyDeckMode>({ kind: 'all-nic' });

  const openTopic = (topicId: TopicId) => {
    setStudyDeck({ kind: 'topic', topicId });
    setActiveTab('study');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAllNicStudy = () => {
    setStudyDeck({ kind: 'all-nic' });
    setActiveTab('study');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openMistakes = () => {
    setStudyDeck({ kind: 'mistakes' });
    setActiveTab('mistakes');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openBookmarks = () => {
    setStudyDeck({ kind: 'bookmarks' });
    setActiveTab('study');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems: { id: ActiveTab; label: string; badge?: number }[] = [
    { id: 'home', label: 'Темы' },
    { id: 'mock', label: 'Экзамены' },
    { id: 'practical', label: 'Практика WA' },
    {
      id: 'mistakes',
      label: 'Ошибки',
      badge: progress.missedIds.length > 0 ? progress.missedIds.length : undefined,
    },
    { id: 'reference', label: 'Шпаргалки' },
  ];

  const langOptions: { id: LanguageMode; label: string; title: string }[] = [
    { id: 'prov-en', label: 'Prov EN', title: 'Как на экзамене Prov: чистый английский + словарь терминов' },
    { id: 'bilingual', label: 'EN+RU', title: 'Учебный режим: английский и перевод рядом' },
    { id: 'ru', label: 'RU', title: 'Только русский' },
  ];

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <button
            type="button"
            className="brand"
            onClick={() => setActiveTab('home')}
          >
            <span className="brand-mark">WA Esthetician</span>
            <span className="brand-sub">Prov · NIC 2026</span>
          </button>

          <nav className="nav-tabs" aria-label="Основная навигация">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-tab ${
                  activeTab === item.id ||
                  (item.id === 'home' && activeTab === 'study' && studyDeck.kind !== 'bookmarks')
                    ? 'active'
                    : ''
                }`}
                onClick={() => {
                  if (item.id === 'mistakes') {
                    openMistakes();
                  } else {
                    setActiveTab(item.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
              >
                {item.label}
                {item.badge !== undefined && (
                  <span className="nav-badge">{item.badge}</span>
                )}
              </button>
            ))}

            <button
              type="button"
              className={`nav-tab ${
                activeTab === 'study' && studyDeck.kind === 'bookmarks'
                  ? 'active'
                  : ''
              }`}
              onClick={openBookmarks}
            >
              <Bookmark size={14} />
              Избр.
              {progress.bookmarkedIds.length > 0 && (
                <span className="nav-badge">{progress.bookmarkedIds.length}</span>
              )}
            </button>
          </nav>

          <div className="lang-switch" role="group" aria-label="Режим языка">
            {langOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                title={opt.title}
                className={`lang-btn ${
                  progress.languageMode === opt.id ? 'active' : ''
                }`}
                onClick={() => setLanguageMode(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="main-container">
        {activeTab === 'home' && (
          <HomeView
            progress={progress}
            masteredNicCount={masteredNicCount}
            nicMasteryPercent={nicMasteryPercent}
            passedVariants85={passedVariants85}
            passedVariantsProvEn85={passedVariantsProvEn85}
            onStartTopic={openTopic}
            onStartAllNicStudy={openAllNicStudy}
            onOpenMock={() => setActiveTab('mock')}
            onOpenMistakes={openMistakes}
            onOpenPractical={() => setActiveTab('practical')}
            onOpenReference={() => setActiveTab('reference')}
            onResetProgress={resetAllProgress}
          />
        )}

        {(activeTab === 'study' || activeTab === 'mistakes') && (
          <StudyView
            key={
              studyDeck.kind === 'topic'
                ? `topic-${studyDeck.topicId}`
                : studyDeck.kind
            }
            deck={studyDeck}
            progress={progress}
            languageMode={progress.languageMode}
            onRecordAnswer={recordStudyAnswer}
            onToggleBookmark={toggleBookmark}
            onBackHome={() => setActiveTab('home')}
          />
        )}

        {activeTab === 'mock' && (
          <MockExamView
            progress={progress}
            languageMode={progress.languageMode}
            onStartNew={startNewMockExam}
            onUpdateSession={updateMockSession}
            onFinishExam={finishMockExam}
            onAbandonExam={abandonMockExam}
            onToggleBookmark={toggleBookmark}
            onBackHome={() => setActiveTab('home')}
          />
        )}

        {activeTab === 'practical' && (
          <PracticalView
            progress={progress}
            onToggleKitItem={toggleKitItem}
            onTogglePracticalStep={togglePracticalStep}
          />
        )}

        {activeTab === 'reference' && <ReferenceView />}
      </main>

      {/* Mobile Bottom Ergonomic Navigation */}
      <nav className="mobile-nav" aria-label="Мобильная навигация">
        <button
          type="button"
          className={`mobile-nav-btn ${activeTab === 'home' ? 'active' : ''}`}
          onClick={() => setActiveTab('home')}
        >
          <Home size={18} />
          Темы
        </button>
        <button
          type="button"
          className={`mobile-nav-btn ${activeTab === 'mock' ? 'active' : ''}`}
          onClick={() => setActiveTab('mock')}
        >
          <Clock size={18} />
          Экзамены
        </button>
        <button
          type="button"
          className={`mobile-nav-btn ${activeTab === 'practical' ? 'active' : ''}`}
          onClick={() => setActiveTab('practical')}
        >
          <ClipboardCheck size={18} />
          Практика
        </button>
        <button
          type="button"
          className={`mobile-nav-btn ${activeTab === 'mistakes' ? 'active' : ''}`}
          onClick={openMistakes}
        >
          <Target size={18} />
          Ошибки
        </button>
        <button
          type="button"
          className={`mobile-nav-btn ${activeTab === 'reference' ? 'active' : ''}`}
          onClick={() => setActiveTab('reference')}
        >
          <FileText size={18} />
          Шпаргалки
        </button>
      </nav>
    </div>
  );
}

export default App;
