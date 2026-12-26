import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

export interface FaqAccordionItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: readonly FaqAccordionItem[];
  title?: string;
}

export function FaqAccordion({ items, title = 'FREQUENT QUESTIONS' }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl">
      {title && (
        <h2 className="mb-6 text-center font-display text-2xl sm:text-4xl uppercase text-ink">
          {title}
        </h2>
      )}
      <div className="space-y-3.5">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.question} className="nb-card overflow-hidden rounded-2xl bg-white">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className={`flex w-full items-center justify-between gap-4 px-4 py-3.5 sm:px-6 sm:py-4 text-left transition-colors ${
                  isOpen
                    ? 'border-b-[3px] border-ink bg-accent-yellow text-ink'
                    : 'bg-white text-ink hover:bg-canvas-cream'
                }`}
              >
                <span className="font-display text-sm sm:text-base leading-snug">
                  {item.question}
                </span>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-white">
                  {isOpen ? (
                    <Minus className="h-4 w-4 text-ink" aria-hidden="true" />
                  ) : (
                    <Plus className="h-4 w-4 text-ink" aria-hidden="true" />
                  )}
                </span>
              </button>
              {isOpen && (
                <div className="px-4 py-4 sm:px-6 sm:py-5 text-sm sm:text-base leading-relaxed text-ink/90">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
