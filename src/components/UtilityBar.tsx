import { Moon, Search, Sun } from 'lucide-react';
import type { PageId } from '../types';

interface UtilityBarProps {
  activePage: PageId;
  darkMode: boolean;
  onToggleDark: () => void;
  onNavigate: (page: PageId) => void;
  onOpenSearch: () => void;
}

const SECONDARY_LINKS: Array<{ id: PageId; label: string }> = [
  { id: 'home', label: 'Overview' },
  { id: 'rural', label: 'Rural Health' },
  { id: 'about', label: 'About Us' },
  { id: 'assistant', label: 'AI Chatbot' },
  { id: 'contact', label: 'Contact' },
];

export function UtilityBar({
  activePage,
  darkMode,
  onToggleDark,
  onNavigate,
  onOpenSearch,
}: UtilityBarProps) {
  return (
    <div className="border-b border-[#DCE5EE] dark:border-[#1E3554] bg-white/70 dark:bg-[#0B1829]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 sm:gap-4 overflow-x-auto no-scrollbar">
          {SECONDARY_LINKS.map((link) => {
            const isActive = activePage === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigate(link.id)}
                className={`px-2.5 py-1 text-xs font-medium rounded whitespace-nowrap shrink-0 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] ${
                  isActive
                    ? 'text-[#0D9488] dark:text-[#2DD4BF] bg-[#0D9488]/10 dark:bg-[#14B8A6]/15'
                    : 'text-[#475569] hover:text-[#0A192F] dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0 ml-auto">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 px-3 py-1.5 text-xs text-[#475569] dark:text-slate-300 bg-[#F4F7FA] dark:bg-[#122642] border border-[#DCE5EE] dark:border-[#1E3554] hover:border-[#0D9488] dark:hover:border-[#2DD4BF] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488]"
            aria-label="Search platform content"
          >
            <Search className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Search hub</span>
            <kbd className="hidden sm:inline font-mono text-[10px] text-[#64748B] dark:text-slate-400 pl-1 border-l border-[#DCE5EE] dark:border-[#1E3554]">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleDark}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#334155] dark:text-slate-200 bg-[#F4F7FA] dark:bg-[#122642] border border-[#DCE5EE] dark:border-[#1E3554] hover:border-[#0D9488] dark:hover:border-[#2DD4BF] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488]"
          >
            {darkMode ? (
              <>
                <Sun className="w-3.5 h-3.5 text-[#2DD4BF]" aria-hidden="true" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-[#0A192F]" aria-hidden="true" />
                <span>Dark</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
