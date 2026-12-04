'use client';

import React from 'react';

export interface PaginationLabels {
  showingRange: string;
  navLabel: string;
  prevPage: string;
  nextPage: string;
  pageLabel: string;
}

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  labels: PaginationLabels;
  className?: string;
}

type PageSlot = number | 'ellipsis-start' | 'ellipsis-end';

function buildPageSlots(currentPage: number, totalPages: number): PageSlot[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, idx) => idx + 1);
  }

  if (currentPage <= 4) {
    return [1, 2, 3, 4, 5, 'ellipsis-end', totalPages];
  }

  if (currentPage >= totalPages - 3) {
    return [
      1,
      'ellipsis-start',
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }

  return [
    1,
    'ellipsis-start',
    currentPage - 1,
    currentPage,
    currentPage + 1,
    'ellipsis-end',
    totalPages,
  ];
}

function renderShowingRange(
  template: string,
  start: number,
  end: number,
  total: number,
): React.ReactNode {
  const parts = template.split(/(\{start\}|\{end\}|\{total\})/g);
  return parts.map((part, idx) => {
    if (part === '{start}') {
      return (
        <span key={idx} className="font-semibold text-primary-850">
          {start}
        </span>
      );
    }
    if (part === '{end}') {
      return (
        <span key={idx} className="font-semibold text-primary-850">
          {end}
        </span>
      );
    }
    if (part === '{total}') {
      return (
        <span key={idx} className="font-semibold text-primary-850">
          {total}
        </span>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export default function Pagination({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
  labels,
  className = '',
}: PaginationProps) {
  if (totalPages <= 1 || totalItems <= 0) {
    return null;
  }

  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const rangeStart = (safePage - 1) * pageSize + 1;
  const rangeEnd = Math.min(safePage * pageSize, totalItems);
  const slots = buildPageSlots(safePage, totalPages);

  const isFirstPage = safePage <= 1;
  const isLastPage = safePage >= totalPages;

  const baseBtnClass =
    'min-h-[44px] min-w-[44px] sm:min-h-[40px] sm:min-w-[40px] rounded-lg border text-xs sm:text-sm font-semibold inline-flex items-center justify-center transition-colors duration-150 ease-out motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-leaf/40 focus-visible:border-primary-leaf select-none';

  const inactiveBtnClass =
    'bg-white border-surface-border text-neutral-700 hover:bg-surface-tint hover:text-primary-850 hover:border-primary-200';

  const disabledBtnClass =
    'bg-surface-tint/60 border-surface-border text-neutral-400 cursor-not-allowed pointer-events-none opacity-60';

  return (
    <div
      className={`pt-6 sm:pt-7 border-t border-surface-border flex flex-col sm:flex-row items-center justify-between gap-4 ${className}`}
    >
      <p className="text-xs sm:text-sm text-neutral-600 text-center sm:text-left">
        {renderShowingRange(labels.showingRange, rangeStart, rangeEnd, totalItems)}
      </p>

      <nav
        aria-label={labels.navLabel}
        className="flex flex-wrap items-center justify-center gap-1.5"
      >
        <button
          type="button"
          disabled={isFirstPage}
          aria-label={labels.prevPage}
          onClick={() => {
            if (!isFirstPage) onPageChange(safePage - 1);
          }}
          className={`${baseBtnClass} px-2.5 sm:px-3.5 gap-1.5 ${
            isFirstPage ? disabledBtnClass : inactiveBtnClass
          }`}
        >
          <svg
            className="w-4 h-4 shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 19.5L8.25 12l7.5-7.5"
            />
          </svg>
          <span className="hidden sm:inline">{labels.prevPage}</span>
        </button>

        {slots.map((slot) => {
          if (slot === 'ellipsis-start' || slot === 'ellipsis-end') {
            return (
              <span
                key={slot}
                aria-hidden="true"
                className="w-6 sm:w-7 text-center text-xs sm:text-sm font-medium text-neutral-400 select-none"
              >
                &hellip;
              </span>
            );
          }

          const isActive = slot === safePage;
          const ariaPageLabel = labels.pageLabel.replace('{page}', String(slot));

          return (
            <button
              key={slot}
              type="button"
              aria-label={ariaPageLabel}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => {
                if (!isActive) onPageChange(slot);
              }}
              className={`${baseBtnClass} px-2.5 ${
                isActive
                  ? 'bg-primary-leaf border-primary-leaf text-white shadow-sm'
                  : inactiveBtnClass
              }`}
            >
              {slot}
            </button>
          );
        })}

        <button
          type="button"
          disabled={isLastPage}
          aria-label={labels.nextPage}
          onClick={() => {
            if (!isLastPage) onPageChange(safePage + 1);
          }}
          className={`${baseBtnClass} px-2.5 sm:px-3.5 gap-1.5 ${
            isLastPage ? disabledBtnClass : inactiveBtnClass
          }`}
        >
          <span className="hidden sm:inline">{labels.nextPage}</span>
          <svg
            className="w-4 h-4 shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8.25 4.5l7.5 7.5-7.5 7.5"
            />
          </svg>
        </button>
      </nav>
    </div>
  );
}
