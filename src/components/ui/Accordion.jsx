import { useState } from 'react';
import { ChevronDown, Minus, Plus } from 'lucide-react';

export default function Accordion({ items, idPrefix = 'accordion', defaultOpenIndex = 0, variant = 'default' }) {
  const [openIndex, setOpenIndex] = useState(defaultOpenIndex);

  if (variant === 'mobile') {
    return (
      <div className="flex flex-col gap-3">
        {items.map((item, index) => {
          const open = openIndex === index;
          const buttonId = `${idPrefix}-button-${index}`;
          const panelId = `${idPrefix}-panel-${index}`;
          const title = item.question || item.title;
          return (
            <div key={title} className={`overflow-hidden rounded-2xl border border-line ${open ? 'bg-beige/60' : 'bg-cream'}`}>
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(open ? -1 : index)}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 px-4 py-4 text-left"
                >
                  <span className="font-display text-[17px] font-semibold leading-snug text-espresso">{title}</span>
                  {open ? (
                    <Minus className="h-[18px] w-[18px] shrink-0 text-espresso" strokeWidth={1.75} aria-hidden="true" />
                  ) : (
                    <Plus className="h-[18px] w-[18px] shrink-0 text-espresso" strokeWidth={1.75} aria-hidden="true" />
                  )}
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                  open ? '[grid-template-rows:1fr]' : '[grid-template-rows:0fr]'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-4 pb-5 text-[15px] leading-relaxed text-body">{item.answer || item.content}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, index) => {
        const open = openIndex === index;
        const buttonId = `${idPrefix}-button-${index}`;
        const panelId = `${idPrefix}-panel-${index}`;
        const title = item.question || item.title;
        return (
          <div key={title}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? -1 : index)}
                className="flex min-h-[56px] w-full items-center justify-between gap-4 py-5 text-left"
              >
                <span className="font-display text-[19px] font-medium text-espresso md:text-[20px]">{title}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-espresso transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                open ? '[grid-template-rows:1fr]' : '[grid-template-rows:0fr]'
              }`}
            >
              <div className="overflow-hidden">
                <div className="pb-6 pr-8 text-[16px] leading-relaxed text-body">{item.answer || item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
