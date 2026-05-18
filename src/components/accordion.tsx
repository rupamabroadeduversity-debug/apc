"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

export function FAQAccordion({
  items,
}: {
  items: Array<{ question: string; answer: string }>;
}) {
  const [active, setActive] = useState(0);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = active === index;

        return (
          <div
            key={item.question}
            className="overflow-hidden rounded-[1.75rem] border border-[#f4d4de] bg-white/75 shadow-sm"
          >
            <button
              type="button"
              onClick={() => setActive(isOpen ? -1 : index)}
              className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
              aria-expanded={isOpen}
            >
              <span className="text-base font-bold text-[#17131a]">{item.question}</span>
              <ChevronDown
                className={`shrink-0 text-[#ff2e73] transition ${isOpen ? "rotate-180" : ""}`}
                size={20}
                aria-hidden="true"
              />
            </button>
            <div
              className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-sm leading-7 text-[#6f5c66]">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
