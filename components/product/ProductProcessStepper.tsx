import React from 'react';
import {
  ProcessStep,
  ProductTechnologyType,
} from '@/lib/i18n/product-tech-types';
import { ProductDetailUiLabels } from '@/lib/i18n';
import { ShieldCheckIcon } from '@/components/icons/B2bIcons';

interface ProductProcessStepperProps {
  title?: string;
  intro: string;
  steps: ProcessStep[];
  technologyType?: ProductTechnologyType;
  uiLabels?: ProductDetailUiLabels;
}

function StageProcessIcon({
  index,
  technologyType,
}: {
  index: number;
  technologyType?: ProductTechnologyType;
}) {
  const cls = 'w-5 h-5';
  switch (index) {
    case 0:
      // 01: Raw fruit selection & grading
      return (
        <svg
          className={cls}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.65}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 20.5c4.5 0 7.75-3.25 7.75-7.75 0-4.8-3.8-8.5-8.5-8.5-4.5 0-7.75 3.25-7.75 7.75 0 4.7 3.7 8.5 8.5 8.5z" />
          <path d="M12 4.25c0-1.1.9-2 2-2h2.25" />
          <path d="M8.75 12.75l2.25 2.25 4.5-4.5" />
        </svg>
      );
    case 1:
      // 02: Washing & hygienic pre-processing
      return (
        <svg
          className={cls}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.65}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3.25c3.2 3.9 5.5 6.8 5.5 9.9a5.5 5.5 0 1 1-11 0c0-3.1 2.3-6 5.5-9.9z" />
          <path d="M9.5 14.25a2.5 2.5 0 0 0 2.5 2.5" />
        </svg>
      );
    case 2:
      // 03: Slurry preparation / dehydration / pre-treatment
      return (
        <svg
          className={cls}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.65}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9.25 3.5h5.5" />
          <path d="M10.25 3.5v4.6L5.6 16.8A2.25 2.25 0 0 0 7.58 20h8.84a2.25 2.25 0 0 0 1.98-3.2l-4.65-8.7V3.5" />
          <path d="M7.5 14.25h9" />
        </svg>
      );
    case 3:
      // 04: Core processing (spray drying / milling / vacuum concentration / refining)
      if (technologyType === 'milled') {
        return (
          <svg
            className={cls}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.65}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="3.25" />
            <circle cx="12" cy="12" r="7.75" strokeDasharray="3 2.5" />
            <path d="M12 2.75v2M12 19.25v2M2.75 12h2M19.25 12h2" />
          </svg>
        );
      }
      return (
        <svg
          className={cls}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.65}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6.5 4.25h11v7.5L13.75 17v3.25h-3.5V17L6.5 11.75v-7.5z" />
          <path d="M9.5 8.25h5" />
          <path d="M10.5 11.5h3" />
        </svg>
      );
    default:
      // 05: Final QC testing & barrier packaging
      return (
        <svg
          className={cls}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.65}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M20 7.75L12 3.5 4 7.75v8.5l8 4.25 8-4.25v-8.5z" />
          <path d="M4 7.75L12 12l8-4.25" />
          <path d="M12 12v8.5" />
        </svg>
      );
  }
}

export default function ProductProcessStepper({
  title = 'Quy trình sản xuất chuẩn hóa',
  steps,
  technologyType,
  uiLabels,
}: ProductProcessStepperProps) {
  const complianceNote =
    uiLabels?.processComplianceNote ||
    'Quy trình sản xuất khép kín tuân thủ HACCP & ISO 22000';

  return (
    <section className="mb-12 sm:mb-16">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-primary-850 tracking-tight">
          {title}
        </h2>

        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface-tint text-xs font-semibold text-primary-850 self-start md:self-auto shrink-0">
          <ShieldCheckIcon className="w-4 h-4 text-primary-leaf shrink-0" />
          <span>{complianceNote}</span>
        </span>
      </div>

      {/* Desktop Connected 5-Stage Pipeline Flowchart */}
      <ol className="hidden lg:grid lg:grid-cols-5 gap-5">
        {steps.map((item, index) => {
          const isLast = index === steps.length - 1;

          return (
            <li key={item.step || index} className="relative flex">
              <div
                className={`w-full rounded-2xl p-5 flex flex-col justify-between min-h-[144px] transition-all duration-200 ${
                  isLast
                    ? 'bg-primary-900 text-white shadow-card'
                    : 'bg-gradient-to-b from-surface-tint to-white ring-1 ring-primary-900/10 shadow-soft hover:ring-primary-leaf/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      isLast
                        ? 'bg-white/15 text-accent-goldLight'
                        : 'bg-white ring-1 ring-primary-900/10 text-primary-leaf shadow-sm'
                    }`}
                  >
                    <StageProcessIcon
                      index={index}
                      technologyType={technologyType}
                    />
                  </span>

                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-bold tabular-nums tracking-wider ${
                      isLast
                        ? 'bg-primary-leaf text-white'
                        : 'bg-primary-100/90 text-primary-850'
                    }`}
                  >
                    {item.step}
                  </span>
                </div>

                <h3
                  className={`text-[15px] font-bold leading-snug ${
                    isLast ? 'text-white' : 'text-primary-850'
                  }`}
                >
                  {item.title}
                </h3>
              </div>

              {/* Centered Circular Pipeline Arrow Bridge */}
              {!isLast && (
                <div
                  aria-hidden="true"
                  style={{ left: 'calc(100% + 10px)' }}
                  className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-primary-leaf text-white shadow-sm ring-4 ring-white flex items-center justify-center"
                >
                  <svg
                    className="w-3.5 h-3.5"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3.5 8h9M8.5 4l4 4-4 4" />
                  </svg>
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {/* Mobile & Tablet Unified Vertical Flow */}
      <ol className="lg:hidden space-y-2.5">
        {steps.map((item, index) => {
          const isLast = index === steps.length - 1;

          return (
            <li key={item.step || index} className="flex flex-col items-center">
              <div
                className={`w-full rounded-2xl px-4 py-3.5 flex items-center justify-between gap-3.5 ${
                  isLast
                    ? 'bg-primary-900 text-white shadow-soft'
                    : 'bg-surface-tint ring-1 ring-primary-900/10'
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      isLast
                        ? 'bg-white/15 text-accent-goldLight'
                        : 'bg-white ring-1 ring-primary-900/10 text-primary-leaf'
                    }`}
                  >
                    <StageProcessIcon
                      index={index}
                      technologyType={technologyType}
                    />
                  </span>
                  <h3
                    className={`text-sm sm:text-base font-bold leading-snug ${
                      isLast ? 'text-white' : 'text-primary-850'
                    }`}
                  >
                    {item.title}
                  </h3>
                </div>

                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-bold tabular-nums shrink-0 ${
                    isLast
                      ? 'bg-primary-leaf text-white'
                      : 'bg-white text-primary-850 ring-1 ring-primary-900/10'
                  }`}
                >
                  {item.step}
                </span>
              </div>

              {!isLast && (
                <div
                  aria-hidden="true"
                  className="my-1 w-6 h-6 rounded-full bg-primary-100 text-primary-leaf flex items-center justify-center"
                >
                  <svg
                    className="w-3.5 h-3.5"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M8 3.5v9M4.5 9L8 12.5 11.5 9" />
                  </svg>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
