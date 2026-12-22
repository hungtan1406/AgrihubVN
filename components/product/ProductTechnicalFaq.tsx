'use client';

import React, { useState } from 'react';
import { ProductFaq } from '@/lib/i18n/product-tech-types';
import { ProductDetailUiLabels } from '@/lib/i18n';
import { ChevronDownIcon } from '@/components/icons/B2bIcons';

interface ProductTechnicalFaqProps {
  title?: string;
  faqs: ProductFaq[];
  uiLabels?: ProductDetailUiLabels;
}

export default function ProductTechnicalFaq({
  title = 'Câu hỏi thường gặp kỹ thuật',
  faqs,
  uiLabels,
}: ProductTechnicalFaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const answerPrefix = uiLabels?.faqAnswerPrefix || 'Trả lời:';

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="pb-4">
      <h2 className="text-xl sm:text-2xl font-bold text-primary-850 tracking-tight mb-5">
        {title}
      </h2>

      {/* Line-Free Soft Surface Accordion Cards */}
      <div className="space-y-3">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          const idxLabel = String(index + 1).padStart(2, '0');

          return (
            <div
              key={index}
              className="rounded-xl bg-surface-tint px-5 py-1 transition-colors"
            >
              <button
                type="button"
                onClick={() => toggle(index)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between py-3.5 text-left text-primary-850 hover:text-primary-leaf transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-leaf rounded-md cursor-pointer"
              >
                <div className="flex items-baseline gap-3.5 pr-4">
                  <span className="text-xs font-bold text-primary-leaf tabular-nums shrink-0">
                    {idxLabel}
                  </span>
                  <span className="text-sm sm:text-base font-bold leading-snug">
                    {faq.question}
                  </span>
                </div>
                <ChevronDownIcon
                  className={`w-4 h-4 text-neutral-500 shrink-0 transition-transform duration-150 ${
                    isOpen ? 'rotate-180 text-primary-leaf' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="pb-4 pl-7 pr-4 text-xs sm:text-sm text-neutral-700 leading-relaxed max-w-4xl">
                  <p className="text-justify">
                    <strong className="font-semibold text-primary-850">
                      {answerPrefix}
                    </strong>{' '}
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
