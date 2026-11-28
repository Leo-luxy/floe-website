import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { COPY } from '../data/content';
import type { Language } from '../types';

interface FaqSectionProps {
  lang: Language;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ lang }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const t = COPY[lang].faq;

  return (
    <section
      id="faq"
      className="border-t border-slate-200/80 bg-white py-20 sm:py-28 dark:border-slate-800/80 dark:bg-[#0E1420]"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-semibold tracking-wider text-blue-600 dark:text-blue-400">
            {t.kicker}
          </p>
          <h2 className="font-display text-balance mt-2.5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-slate-50">
            {t.heading}
          </h2>
        </div>

        <div className="mt-10 divide-y divide-slate-200/90 border-y border-slate-200/90 dark:divide-slate-800 dark:border-slate-800">
          {t.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors hover:text-blue-600 dark:hover:text-blue-400"
                >
                  <span className="font-display text-base font-semibold text-slate-950 sm:text-lg dark:text-slate-100">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 dark:text-slate-500 ${
                      isOpen ? 'rotate-180 text-blue-600 dark:text-blue-400' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="pb-5 pr-8 text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-300">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
