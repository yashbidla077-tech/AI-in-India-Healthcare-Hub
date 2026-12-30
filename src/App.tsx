import { useCallback, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { AI_SOLUTIONS } from './data/platformData';
import type { PageId, SolutionItem } from './types';
import { ChatPanel } from './components/ChatPanel';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { SearchModal } from './components/SearchModal';
import { SolutionModal } from './components/SolutionModal';
import { UtilityBar } from './components/UtilityBar';
import { AboutPage } from './pages/AboutPage';
import { AssistantPage } from './pages/AssistantPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { InitiativesPage } from './pages/InitiativesPage';
import { NewsPage } from './pages/NewsPage';
import { ResearchPage } from './pages/ResearchPage';
import { RuralPage } from './pages/RuralPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { StartupsPage } from './pages/StartupsPage';

const VALID_PAGES: PageId[] = [
  'home',
  'solutions',
  'rural',
  'initiatives',
  'startups',
  'research',
  'news',
  'about',
  'assistant',
  'contact',
];

const PAGE_TITLES: Record<PageId, string> = {
  home: 'AI India Healthcare Hub — Transforming Indian Healthcare Through AI',
  solutions: 'AI Healthcare Solutions — AI India Healthcare Hub',
  rural: 'AI in Rural Healthcare — AI India Healthcare Hub',
  initiatives: 'Government Initiatives & Dashboard — AI India Healthcare Hub',
  startups: 'AI Healthcare Startups in India — AI India Healthcare Hub',
  research: 'Research & Innovation — AI India Healthcare Hub',
  news: 'Healthcare AI News — AI India Healthcare Hub',
  about: 'About Us — AI India Healthcare Hub',
  assistant: 'AI Healthcare Chatbot — AI India Healthcare Hub',
  contact: 'Contact Us — AI India Healthcare Hub',
};

function readInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (VALID_PAGES.includes(hash as PageId)) {
    return hash as PageId;
  }
  return 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => readInitialPage());
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem('aiihh-theme');
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });
  const [searchOpen, setSearchOpen] = useState(false);
  const [chatDrawerOpen, setChatDrawerOpen] = useState(false);
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null);
  const [selectedSolution, setSelectedSolution] = useState<SolutionItem | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('aiihh-theme', darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage access errors
    }
  }, [darkMode]);

  useEffect(() => {
    document.title = PAGE_TITLES[activePage];
  }, [activePage]);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(readInitialPage());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape' && chatDrawerOpen) {
        setChatDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [chatDrawerOpen]);

  const navigate = useCallback((page: PageId) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenChatWithPrompt = useCallback((prompt?: string) => {
    if (prompt) {
      setPendingPrompt(prompt);
    }
    setChatDrawerOpen(true);
  }, []);

  const handleSearchSelect = useCallback(
    (page: PageId, itemId?: string) => {
      navigate(page);
      if (page === 'solutions' && itemId) {
        const match = AI_SOLUTIONS.find((s) => s.id === itemId);
        if (match) {
          setSelectedSolution(match);
        }
      }
      if (page === 'home' && itemId?.startsWith('faq-')) {
        setTimeout(() => {
          document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      }
    },
    [navigate]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FA] text-[#0A192F] dark:bg-[#07111F] dark:text-[#F1F5F9] transition-colors duration-200">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#0D9488] focus:text-white focus:rounded-md focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Header
        activePage={activePage}
        onNavigate={navigate}
        onOpenChat={() => handleOpenChatWithPrompt()}
      />

      <UtilityBar
        activePage={activePage}
        darkMode={darkMode}
        onToggleDark={() => setDarkMode((prev) => !prev)}
        onNavigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main id="main-content" className="flex-1">
        {activePage === 'home' && (
          <HomePage
            onNavigate={navigate}
            onSelectSolution={setSelectedSolution}
            onOpenChat={() => handleOpenChatWithPrompt()}
          />
        )}
        {activePage === 'solutions' && (
          <SolutionsPage onSelectSolution={setSelectedSolution} />
        )}
        {activePage === 'rural' && <RuralPage onNavigate={navigate} />}
        {activePage === 'initiatives' && <InitiativesPage />}
        {activePage === 'startups' && <StartupsPage />}
        {activePage === 'research' && <ResearchPage onNavigate={navigate} />}
        {activePage === 'news' && <NewsPage />}
        {activePage === 'about' && <AboutPage onNavigate={navigate} />}
        {activePage === 'assistant' && (
          <AssistantPage
            initialPrompt={pendingPrompt}
            onConsumeInitialPrompt={() => setPendingPrompt(null)}
          />
        )}
        {activePage === 'contact' && <ContactPage />}
      </main>

      <Footer onNavigate={navigate} />

      {/* Global Search Modal */}
      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectResult={handleSearchSelect}
      />

      {/* Solution Detail Modal */}
      <SolutionModal
        solution={selectedSolution}
        onClose={() => setSelectedSolution(null)}
        onAskAssistant={(prompt) => handleOpenChatWithPrompt(prompt)}
        onGoToStartups={() => navigate('startups')}
      />

      {/* Slide-over AI Chatbot Drawer */}
      {chatDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#07111F]/60 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="AI Healthcare Assistant"
          onClick={() => setChatDrawerOpen(false)}
        >
          <div
            className="w-full max-w-lg h-full bg-[#F4F7FA] dark:bg-[#07111F] border-l border-[#DCE5EE] dark:border-[#1E3554] shadow-2xl flex flex-col animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 bg-white dark:bg-[#0D1D33] border-b border-[#DCE5EE] dark:border-[#1E3554] flex items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-base font-bold text-[#0A192F] dark:text-white">
                  AI Healthcare Assistant
                </h2>
                <p className="text-xs text-[#64748B] dark:text-slate-400">
                  Educational Q&amp;A on Indian digital health &amp; medical AI
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setChatDrawerOpen(false);
                    navigate('assistant');
                  }}
                  className="text-xs font-medium text-[#0D9488] dark:text-[#2DD4BF] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Full view
                </button>
                <button
                  type="button"
                  onClick={() => setChatDrawerOpen(false)}
                  aria-label="Close AI assistant drawer"
                  className="p-1.5 rounded-md text-[#64748B] hover:text-[#0A192F] dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 min-h-0 p-3">
              <ChatPanel
                compact
                initialPrompt={pendingPrompt}
                onConsumeInitialPrompt={() => setPendingPrompt(null)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
