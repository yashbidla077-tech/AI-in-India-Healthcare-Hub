import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageId } from '../types';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenChat: () => void;
}

const PRIMARY_NAV: Array<{ id: PageId; label: string }> = [
  { id: 'solutions', label: 'Solutions' },
  { id: 'initiatives', label: 'Initiatives' },
  { id: 'startups', label: 'Startups' },
  { id: 'research', label: 'Research' },
  { id: 'news', label: 'News' },
];

const MOBILE_EXTRA_NAV: Array<{ id: PageId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'rural', label: 'Rural Healthcare' },
  { id: 'about', label: 'About Us' },
  { id: 'assistant', label: 'AI Chatbot' },
  { id: 'contact', label: 'Contact Us' },
];

export function Header({ activePage, onNavigate, onOpenChat }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 h-16 glass-surface border-b border-[#DCE5EE] dark:border-[#1E3554]">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
          className="font-display text-base sm:text-lg font-bold tracking-tight text-[#0A192F] dark:text-white whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] rounded"
        >
          AI India Healthcare Hub
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {PRIMARY_NAV.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] rounded ${
                  isActive
                    ? 'text-[#0D9488] dark:text-[#2DD4BF]'
                    : 'text-[#334155] hover:text-[#0A192F] dark:text-[#CBD5E1] dark:hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[20px] h-[2px] bg-[#0D9488] dark:bg-[#2DD4BF]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action (+ mobile menu trigger on small screens only) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenChat}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#0A192F] hover:bg-[#0F766E] dark:bg-[#0D9488] dark:hover:bg-[#14B8A6] dark:text-[#07111F] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#07111F]"
          >
            Ask AI Assistant
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-[#0A192F] dark:text-slate-100 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down menu */}
      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="md:hidden bg-white dark:bg-[#0A192F] border-b border-[#DCE5EE] dark:border-[#1E3554] px-4 py-4 shadow-lg"
        >
          <div className="grid grid-cols-2 gap-1 pb-3 border-b border-[#DCE5EE] dark:border-[#1E3554]">
            {[...PRIMARY_NAV, ...MOBILE_EXTRA_NAV].map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`text-left px-3 py-2.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#0D9488]/10 text-[#0D9488] dark:bg-[#14B8A6]/15 dark:text-[#2DD4BF]'
                      : 'text-[#334155] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenChat();
            }}
            className="mt-3 w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-md transition-colors cursor-pointer"
          >
            Ask AI Assistant
          </button>
        </div>
      )}
    </header>
  );
}
