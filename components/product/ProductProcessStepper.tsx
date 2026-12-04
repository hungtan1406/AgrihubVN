import React from 'react';
import { ProcessStep, ProductTechnologyType } from '@/lib/i18n/product-tech-types';
import { ProductDetailUiLabels } from '@/lib/i18n';

interface ProductProcessStepperProps {
  title?: string;
  intro: string;
  steps: ProcessStep[];
  technologyType?: ProductTechnologyType;
  uiLabels?: ProductDetailUiLabels;
}

export default function ProductProcessStepper({
  title = 'Quy trình sản xuất chuẩn hóa',
  intro,
  steps,
  uiLabels,
}: ProductProcessStepperProps) {
  const stagePrefix = uiLabels?.stagePrefix || 'Công đoạn';
  const complianceNote =
    uiLabels?.processComplianceNote ||
    'Quy trình sản xuất khép kín tuân thủ HACCP & ISO 22000';
  const confidentialNote =
    uiLabels?.processConfidentialNote ||
    'Thông số vận hành chi tiết được cung cấp theo thỏa thuận kỹ thuật';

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

      {/* Connected 5-Stage Industrial Process Timeline */}
      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-surface-border rounded-xl divide-y sm:divide-y-0 sm:divide-x divide-surface-border bg-white overflow-hidden">
        {steps.map((item, index) => (
          <li key={index} className="p-5 flex flex-col justify-between bg-white">
            <div>
              <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-surface-border/70">
                <span className="text-xs font-semibold text-neutral-500">
                  {stagePrefix}
                </span>
                <span className="text-sm font-bold text-primary-leaf tabular-nums">
                  {item.step}
                </span>
              </div>

              <h3 className="text-sm sm:text-base font-bold text-primary-850 mb-1.5 leading-snug">
                {item.title}
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
              {item.desc}
            </p>
          </li>
        ))}
      </ol>

      <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-neutral-500">
        <span className="font-medium text-neutral-600">{complianceNote}</span>
        <span>{confidentialNote}</span>
      </div>
    </section>
  );
}
