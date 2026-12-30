import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/platformData';

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <div className="divide-y divide-[#DCE5EE] dark:divide-[#1E3554] border-y border-[#DCE5EE] dark:border-[#1E3554]">
      {FAQ_ITEMS.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              id={`faq-btn-${item.id}`}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${item.id}`}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="w-full py-5 flex items-center justify-between gap-6 text-left group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] rounded"
            >
              <div>
                <span className="block text-xs font-medium text-[#0D9488] dark:text-[#2DD4BF] mb-1">
                  {item.category}
                </span>
                <span className="font-display text-base sm:text-lg font-semibold text-[#0A192F] dark:text-white group-hover:text-[#0D9488] dark:group-hover:text-[#2DD4BF] transition-colors">
                  {item.question}
                </span>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-[#64748B] dark:text-slate-400 shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[#0D9488] dark:text-[#2DD4BF]' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div
                id={`faq-panel-${item.id}`}
                role="region"
                aria-labelledby={`faq-btn-${item.id}`}
                className="pb-5 pr-8 text-sm sm:text-base text-[#475569] dark:text-slate-300 leading-relaxed max-w-3xl"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
