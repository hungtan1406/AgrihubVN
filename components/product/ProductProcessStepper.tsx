import React from 'react';
import { ProcessStep, ProductTechnologyType } from '@/lib/i18n/product-tech-types';
import { ProductDetailUiLabels } from '@/lib/i18n';
import { ShieldCheckIcon } from '@/components/icons/B2bIcons';

interface ProductProcessStepperProps {
  title?: string;
  intro: string;
  steps: ProcessStep[];
  technologyType?: ProductTechnologyType;
  uiLabels?: ProductDetailUiLabels;
}

export default function ProductProcessStepper({
  title = 'Quy trình sản xuất chuẩn hóa',
  steps,
  uiLabels,
}: ProductProcessStepperProps) {
  const complianceNote =
    uiLabels?.processComplianceNote ||
    'Quy trình sản xuất khép kín tuân thủ HACCP & ISO 22000';

  return (
    <section className="mb-10 sm:mb-12 rounded-2xl bg-surface-tint border border-surface-border p-6 sm:p-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-6 mb-7 border-b border-surface-border">
        <h2 className="text-xl sm:text-2xl font-bold text-primary-850 tracking-tight">
          {title}
        </h2>

        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-surface-border text-xs font-semibold text-primary-850 self-start md:self-auto shrink-0">
          <ShieldCheckIcon className="w-4 h-4 text-primary-leaf shrink-0" />
          <span>{complianceNote}</span>
        </span>
      </div>

      {/* Desktop Horizontal Technology Flow Diagram */}
      <div className="hidden lg:block">
        <ol className="grid grid-cols-5 gap-4 relative">
          {steps.map((item, index) => {
            const isLast = index === steps.length - 1;

            return (
              <li key={item.step || index} className="relative flex flex-col">
                {/* Node + Connector Arrow Row */}
                <div className="flex items-center mb-4">
                  <div className="w-11 h-11 rounded-xl bg-primary-850 text-white font-bold text-sm tabular-nums flex items-center justify-center shadow-sm shrink-0">
                    {item.step}
                  </div>

                  {!isLast && (
                    <div
                      className="flex-1 flex items-center pl-3 pr-1 text-primary-leaf"
                      aria-hidden="true"
                    >
                      <div className="h-[2px] flex-1 bg-primary-200" />
                      <svg
                        className="w-4 h-4 -ml-1 shrink-0 text-primary-leaf"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M3 8h10M9 4l4 4-4 4" />
                      </svg>
                    </div>
                  )}
                </div>

                {/* Clean Diagram Block — Concise Stage Title Only (Zero Small-Text Clutter) */}
                <div className="flex-1 rounded-xl bg-white border border-surface-border px-4 py-4 flex items-center">
                  <h3 className="text-sm xl:text-[15px] font-bold text-primary-850 leading-snug">
                    {item.title}
                  </h3>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Mobile & Tablet Connected Vertical Schematic */}
      <ol className="lg:hidden space-y-3">
        {steps.map((item, index) => {
          const isLast = index === steps.length - 1;

          return (
            <li key={item.step || index} className="relative flex items-stretch gap-3.5">
              <div className="flex flex-col items-center shrink-0">
                <div className="w-9 h-9 rounded-lg bg-primary-850 text-white font-bold text-xs tabular-nums flex items-center justify-center">
                  {item.step}
                </div>
                {!isLast && (
                  <div
                    className="w-[2px] flex-1 bg-primary-200 my-1 min-h-[14px]"
                    aria-hidden="true"
                  />
                )}
              </div>

              <div className="flex-1 rounded-xl bg-white border border-surface-border px-4 py-3 flex items-center">
                <h3 className="text-sm sm:text-base font-bold text-primary-850 leading-snug">
                  {item.title}
                </h3>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
