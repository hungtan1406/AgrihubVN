import React from 'react';
import { BenefitPoint } from '@/lib/i18n/product-tech-types';
import { CheckBadgeIcon } from '@/components/icons/B2bIcons';

interface ProductValueGridProps {
  title?: string;
  intro: string;
  benefits: BenefitPoint[];
}

export default function ProductValueGrid({
  title = 'Vì sao chọn AGRIHUB?',
  intro,
  benefits,
}: ProductValueGridProps) {
  return (
    <section className="pb-10 sm:pb-12 mb-10 sm:mb-12 border-b border-surface-border">
      <div className="max-w-3xl mb-8">
        <h2 className="text-xl sm:text-2xl font-bold text-primary-850 tracking-tight mb-2.5">
          {title}
        </h2>
        <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
          {intro}
        </p>
      </div>

      {/* 2x2 Architectural Hairline Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-surface-border rounded-xl overflow-hidden">
        {benefits.map((item, index) => (
          <div
            key={index}
            className="flex items-start gap-3.5 p-5 sm:p-6 bg-white border-r border-b border-surface-border"
          >
            <div className="w-7 h-7 rounded-md bg-surface-tint border border-surface-border text-primary-leaf flex items-center justify-center shrink-0 mt-0.5">
              <CheckBadgeIcon className="w-4 h-4" />
            </div>

            <div className="flex-1">
              <h3 className="text-sm sm:text-base font-bold text-primary-850 mb-1 leading-snug">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
