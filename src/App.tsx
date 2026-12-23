import {
  Bookmark,
  Clock,
  FileText,
  Home,
  Target,
} from 'lucide-react';
import { useState } from 'react';
import { HomeView } from './components/HomeView';
import { MockExamView } from './components/MockExamView';
import { ReferenceView } from './components/ReferenceView';
import { type StudyDeckMode, StudyView } from './components/StudyView';
import { useStudyStore } from './store/useStudyStore';
import type { LanguageMode, TopicId } from './types';

type ActiveTab = 'home' | 'study' | 'mock' | 'mistakes' | 'reference';

export function App() {
  const {
    progress,
    masteredCount,
    readinessPercent,
    setLanguageMode,
    recordStudyAnswer,
    toggleBookmark,
    startNewMockExam,
    updateMockSession,
    finishMockExam,
    abandonMockExam,
    resetAllProgress,
  } = useStudyStore();

  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [studyDeck, setStudyDeck] = useState<StudyDeckMode>({ kind: 'all' });

  const openTopic = (topicId: TopicId) => {
    setStudyDeck({ kind: 'topic', topicId });
    setActiveTab('study');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAllStudy = () => {
    setStudyDeck({ kind: 'all' });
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
    { id: 'mock', label: 'Экзамен 110' },
    {
      id: 'mistakes',
      label: 'Ошибки',
      badge: progress.missedIds.length > 0 ? progress.missedIds.length : undefined,
    },
    { id: 'reference', label: 'Шпаргалки' },
  ];

  const langOptions: { id: LanguageMode; label: string }[] = [
    { id: 'bilingual', label: 'EN+RU' },
    { id: 'en', label: 'EN' },
    { id: 'ru', label: 'RU' },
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
            <span className="brand-sub">NIC 110 Prep</span>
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
              Избранное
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
            masteredCount={masteredCount}
            readinessPercent={readinessPercent}
            onStartTopic={openTopic}
            onStartAllStudy={openAllStudy}
            onStartMock={() => setActiveTab('mock')}
            onOpenMistakes={openMistakes}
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
          Экзамен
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
          className={`mobile-nav-btn ${
            activeTab === 'study' && studyDeck.kind === 'bookmarks'
              ? 'active'
              : ''
          }`}
          onClick={openBookmarks}
        >
          <Bookmark size={18} />
          Избр.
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
