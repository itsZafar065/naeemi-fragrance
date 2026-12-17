"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp, Sparkles } from "lucide-react";

export interface FaqItem {
  category: string;
  question: string;
  answer: string;
}

export function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="divide-y divide-[#b88e38]/15 border-y border-[#b88e38]/20">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={index} className="py-3.5 sm:py-5 transition-colors">
            <button
              type="button"
              onClick={() => toggleFaq(index)}
              className="w-full flex items-start justify-between text-left gap-3 sm:gap-4 cursor-pointer focus:outline-none group"
            >
              <div className="space-y-1 min-w-0 pr-1">
                <span className="text-[9.5px] sm:text-[10px] font-bold uppercase tracking-wider text-[#8c671d] font-royal block">
                  {faq.category}
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#1c1917] group-hover:text-[#8c671d] transition-colors flex items-start sm:items-center gap-2 sm:gap-2.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#b88e38] shrink-0 mt-0.5 sm:mt-0" />
                  <span>{faq.question}</span>
                </span>
              </div>
              <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#faf8f5] border border-[#b88e38]/25 flex items-center justify-center text-[#8c671d] shrink-0 group-hover:border-[#b88e38] mt-0.5 sm:mt-0">
                {isOpen ? (
                  <ChevronUp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                )}
              </div>
            </button>

            {isOpen && (
              <div className="mt-2.5 sm:mt-3 pl-4 sm:pl-8 text-xs sm:text-sm text-[#57534e] leading-relaxed border-l-2 border-[#b88e38]/30 animate-fadeIn">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
