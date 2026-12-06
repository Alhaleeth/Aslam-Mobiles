import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQItem } from '../../types';

interface FAQAccordionProps {
  items: FAQItem[];
  defaultOpenIndex?: number;
}

export const FAQAccordion: React.FC<FAQAccordionProps> = ({ items, defaultOpenIndex = 0 }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="space-y-3.5">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const numberLabel = String(idx + 1).padStart(2, '0');
        return (
          <div
            key={item.id}
            className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
              isOpen
                ? 'bg-white border-electric-500/40 shadow-card ring-1 ring-electric-500/10'
                : 'bg-white border-slate-200/80 shadow-subtle hover:border-electric-500/35 hover:shadow-card'
            }`}
          >
            <button
              onClick={() => toggle(idx)}
              className="w-full py-4 px-5 sm:py-5 sm:px-6 text-left flex items-center justify-between gap-4 focus:outline-none group"
              aria-expanded={isOpen}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span
                  className={`w-8 h-8 rounded-xl text-xs font-bold font-mono flex items-center justify-center shrink-0 transition-colors ${
                    isOpen
                      ? 'bg-[#090D16] text-cyber-cyan'
                      : 'bg-slate-100 text-slate-500 group-hover:bg-electric-50 group-hover:text-electric-600'
                  }`}
                >
                  {numberLabel}
                </span>
                <span className="font-bold text-[#090D16] text-sm sm:text-base leading-snug font-display group-hover:text-electric-600 transition-colors">
                  {item.question}
                </span>
              </div>

              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-all duration-200 ${
                  isOpen
                    ? 'bg-gradient-to-br from-indigo-600 to-violet-600 text-white rotate-180 shadow-sm'
                    : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200'
                }`}
              >
                <ChevronDown className="w-4 h-4" />
              </div>
            </button>

            {isOpen && (
              <div className="px-5 sm:px-6 pb-5 pt-1 animate-in fade-in duration-200">
                <div className="pl-11 border-t border-slate-100 pt-3.5 text-sm text-slate-600 leading-relaxed">
                  {item.answer}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
