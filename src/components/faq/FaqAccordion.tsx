import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../../data/faqs';

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="vt-panel overflow-hidden divide-y divide-white/10 rounded-2xl">
      <div className="vt-torn-corner" aria-hidden="true" />
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="relative z-10 px-6 py-1">
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#145BFF] rounded"
            >
              <div>
                <span className="text-[11px] font-medium text-[#287BFF]">{item.category}</span>
                <h3 className="mt-0.5 text-base sm:text-lg font-semibold text-white">
                  {item.question}
                </h3>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-[#287BFF] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : 'opacity-80'
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.22 }}
                  className="overflow-hidden"
                >
                  <p className="pb-5 pr-8 text-sm leading-relaxed text-[#A5A5A5]">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
