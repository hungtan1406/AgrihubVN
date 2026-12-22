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
      <div className="max-w-3xl mb-7">
        <h2 className="text-xl sm:text-2xl font-bold text-primary-850 tracking-tight mb-2">
          {title}
        </h2>
        <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
          {intro}
        </p>
      </div>

      {/* 2x2 Highlighted B2B Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {benefits.map((item, index) => (
          <div
            key={index}
            className="flex items-start gap-4 p-5 sm:p-6 rounded-xl bg-white border border-surface-border border-l-[3px] border-l-primary-leaf shadow-soft"
          >
            <div className="w-8 h-8 rounded-lg bg-primary-50 border border-primary-200 text-primary-leaf flex items-center justify-center shrink-0 mt-0.5">
              <CheckBadgeIcon className="w-4 h-4" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 mb-1">
                <h3 className="text-sm sm:text-base font-bold text-primary-850 leading-snug">
                  {item.title}
                </h3>
                <span className="text-[11px] font-bold text-primary-leaf/80 tabular-nums shrink-0">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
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
