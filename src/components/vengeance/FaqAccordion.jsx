import { useState } from 'react';
import { cn } from '../../lib/utils';

export function FaqAccordion({ items, title, className, ...props }) {
  const DEFAULT_ITEMS = [
    {
      question: 'What is PropShare?',
      answer: 'PropShare is a fractional real-estate investment platform. A property is divided into units that multiple investors buy using an in-app wallet.',
    },
    {
      question: 'Is real money involved?',
      answer: 'No. This is an academic project. All money is simulated; no real money or securities are involved.',
    },
    {
      question: 'Who can list a property?',
      answer: 'Brokers register and submit properties as drafts; an admin approves them before they go live on the marketplace.',
    },
    {
      question: 'How are payouts calculated?',
      answer: 'When a property sells, the distributable amount (sale price minus platform fee) is split proportionally by units held. The rounding remainder goes to the largest holder.',
    },
    {
      question: 'Can I cancel an investment?',
      answer: 'If an admin cancels a property before sale, every investor is refunded exactly once through the append-only ledger.',
    },
  ];

  const [activeIndex, setActiveIndex] = useState(null);
  const toggleItem = (index) => setActiveIndex(activeIndex === index ? null : index);
  const list = items || DEFAULT_ITEMS;

  return (
    <div className={cn('w-full max-w-3xl mx-auto py-8 relative font-sans', className)} {...props}>
      {title && (
        <h2 className="text-center font-bold text-2xl md:text-3xl mb-10 text-navy">{title}</h2>
      )}
      <ul className="w-full mx-auto list-none p-0 flex flex-col">
        {list.map((item, index) => {
          const isActive = activeIndex === index;
          return (
            <li
              key={index}
              className={cn(
                "w-full relative transition-all duration-300 ease-in",
                "border-b-2 border-gray-100 last:border-b-0",
                isActive ? "border-b border-emerald-200" : "",
              )}
            >
              <button
                className={cn(
                  "flex flex-row items-center justify-start w-full min-h-[60px] py-4 relative m-0 px-4 pl-14 cursor-pointer outline-none text-left",
                  "border-l-[6px] transition-colors duration-200 text-base",
                  "border-l-gray-300 bg-transparent text-text hover:text-navy hover:bg-gray-50",
                  isActive
                    ? "border-l-emerald-600 bg-emerald-50 text-emerald-900 font-semibold"
                    : "",
                )}
                onClick={() => toggleItem(index)}
                aria-expanded={isActive}
              >
                <span
                  className={cn(
                    "absolute left-4 top-1/2 -translate-y-1/2 transition-all duration-200 leading-none font-normal",
                    isActive ? "text-[32px] text-emerald-600" : "text-[24px] text-gray-400",
                  )}
                >
                  {isActive ? '-' : '+'}
                </span>
                <span className="pr-8">{item.question}</span>
                <span
                  className={cn(
                    "absolute right-6 block w-2 h-2 border-t-[3px] border-r-[3px] transition-transform duration-200 ease-in-out",
                    isActive ? "rotate-[-44deg] border-emerald-600" : "rotate-[133deg] border-gray-400",
                  )}
                />
              </button>
              <div
                className={cn(
                  "grid transition-all duration-300 ease-in-out w-full",
                  "border-l-[6px]",
                  isActive
                    ? "grid-rows-[1fr] border-l-emerald-600 bg-emerald-50"
                    : "grid-rows-[0fr] border-l-gray-300 bg-transparent",
                )}
              >
                <div className="overflow-hidden">
                  <div className="flex flex-row items-start justify-start w-full px-4 pl-14 pb-6 pt-2 text-base font-normal text-text-secondary/90">
                    <span className="opacity-90">{item.answer}</span>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
