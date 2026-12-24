import { useId, useState } from 'react';
import type { FaqItem } from '../data/content';

interface AccordionProps {
  items: FaqItem[];
  /** Index of the item open by default. -1 = all closed. */
  defaultOpen?: number;
}

export function Accordion({ items, defaultOpen = -1 }: AccordionProps) {
  const [open, setOpen] = useState<number>(defaultOpen);
  const baseId = useId();

  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, index) => {
        const isOpen = open === index;
        const buttonId = `${baseId}-button-${index}`;
        const panelId = `${baseId}-panel-${index}`;
        return (
          <div key={item.q}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : index)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-yinmn"
              >
                <span className="text-[14.5px] font-medium text-gunmetal sm:text-[15.5px]">{item.q}</span>
                <span
                  aria-hidden="true"
                  className={
                    'grid h-6 w-6 shrink-0 place-items-center rounded-full border border-line text-[15px] leading-none text-yinmn transition-transform duration-300 ' +
                    (isOpen ? 'rotate-45 border-yinmn/40 bg-mist' : '')
                  }
                >
                  +
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={
                'grid transition-[grid-template-rows] duration-300 ease-out ' +
                (isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')
              }
            >
              <div className="overflow-hidden">
                <p className="max-w-3xl pb-5 pr-8 text-[13.5px] leading-relaxed text-muted sm:text-[14px]">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
