import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { SEARCH_INDEX } from '../data/platformData';
import type { PageId, SearchEntry } from '../types';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectResult: (page: PageId, itemId?: string) => void;
}

export function SearchModal({ open, onClose, onSelectResult }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const results = useMemo<SearchEntry[]>(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return SEARCH_INDEX.slice(0, 8);
    }
    return SEARCH_INDEX.filter(
      (entry) =>
        entry.title.toLowerCase().includes(trimmed) ||
        entry.snippet.toLowerCase().includes(trimmed) ||
        entry.type.toLowerCase().includes(trimmed)
    ).slice(0, 12);
  }, [query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          results.length > 0 ? (prev - 1 + results.length) % results.length : 0
        );
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault();
        const chosen = results[activeIndex];
        onSelectResult(chosen.targetPage, chosen.itemId);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, results, activeIndex, onClose, onSelectResult]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-[#07111F]/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Search AI India Healthcare Hub"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white dark:bg-[#0D1D33] border border-[#DCE5EE] dark:border-[#1E3554] rounded-xl shadow-2xl overflow-hidden animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#DCE5EE] dark:border-[#1E3554]">
          <Search className="w-5 h-5 text-[#0D9488] dark:text-[#2DD4BF] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search solutions, ABDM, startups, research, news, or FAQs..."
            className="flex-1 bg-transparent text-sm sm:text-base text-[#0A192F] dark:text-white placeholder-[#64748B] dark:placeholder-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-md text-[#64748B] hover:text-[#0A192F] dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-[#DCE5EE]/70 dark:divide-[#1E3554]/70">
          {results.length === 0 ? (
            <div className="px-6 py-10 text-center">
              <p className="text-sm font-medium text-[#0A192F] dark:text-white">
                No matching entries for “{query}”
              </p>
              <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
                Try keywords like “tuberculosis”, “eSanjeevani”, “Qure.ai”, “ABHA”, or “robotic”.
              </p>
            </div>
          ) : (
            results.map((entry, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={entry.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    onSelectResult(entry.targetPage, entry.itemId);
                    onClose();
                  }}
                  className={`w-full text-left px-5 py-3.5 flex items-start justify-between gap-4 transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#0D9488]/8 dark:bg-[#14B8A6]/12'
                      : 'hover:bg-[#F4F7FA] dark:hover:bg-[#122642]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-[#0D9488] dark:text-[#2DD4BF] font-medium mb-0.5">
                      <span>{entry.type}</span>
                    </div>
                    <p className="text-sm font-semibold text-[#0A192F] dark:text-white truncate">
                      {entry.title}
                    </p>
                    <p className="text-xs text-[#475569] dark:text-slate-400 line-clamp-1 mt-0.5">
                      {entry.snippet}
                    </p>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 mt-3 transition-transform ${
                      selected
                        ? 'text-[#0D9488] dark:text-[#2DD4BF] translate-x-0.5'
                        : 'text-slate-400'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2.5 bg-[#F4F7FA] dark:bg-[#0A192F] border-t border-[#DCE5EE] dark:border-[#1E3554] flex items-center justify-between text-[11px] text-[#64748B] dark:text-slate-400">
          <span>Use ↑ ↓ arrows to navigate · Enter to open · Esc to close</span>
          <span className="font-mono tabular-nums">{results.length} results</span>
        </div>
      </div>
    </div>
  );
}
