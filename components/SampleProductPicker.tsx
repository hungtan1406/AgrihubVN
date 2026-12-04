'use client';

import React, { useState, useMemo, useId } from 'react';
import Image from 'next/image';
import { Locale, getSampleModalTranslations } from '@/lib/i18n';
import { SelectableProductItem } from '@/lib/sample-catalog';
import { PackageDrumIcon } from './icons/B2bIcons';

interface SampleProductPickerProps {
  lang: Locale;
  selectedProducts: SelectableProductItem[];
  availableProducts: SelectableProductItem[];
  onAdd: (product: SelectableProductItem) => void;
  onRemove: (slug: string) => void;
  allowEmpty?: boolean;
  label?: string;
}

function ProductThumb({
  src,
  alt,
}: {
  src?: string;
  alt: string;
}) {
  const [imgErr, setImgErr] = useState(false);

  return (
    <span className="w-10 h-10 rounded-lg bg-white border border-surface-border flex items-center justify-center overflow-hidden shrink-0">
      {src && !imgErr ? (
        <Image
          src={src}
          alt={alt}
          width={40}
          height={40}
          className="w-full h-full object-contain p-1"
          onError={() => setImgErr(true)}
        />
      ) : (
        <PackageDrumIcon className="w-4 h-4 text-primary-leaf" />
      )}
    </span>
  );
}

export default function SampleProductPicker({
  lang,
  selectedProducts,
  availableProducts,
  onAdd,
  onRemove,
  allowEmpty = false,
  label,
}: SampleProductPickerProps) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const [search, setSearch] = useState('');
  const searchId = useId();
  const s = getSampleModalTranslations(lang);

  const selectedSlugs = useMemo(
    () => new Set(selectedProducts.map((p) => p.slug)),
    [selectedProducts],
  );

  const remainingProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return availableProducts.filter((item) => {
      if (selectedSlugs.has(item.slug)) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.categoryName.toLowerCase().includes(q) ||
        item.slug.toLowerCase().includes(q)
      );
    });
  }, [availableProducts, selectedSlugs, search]);

  const canRemove = allowEmpty || selectedProducts.length > 1;
  const hasUnselectedTotal = availableProducts.some(
    (item) => !selectedSlugs.has(item.slug),
  );

  return (
    <div className="rounded-xl border border-surface-border bg-surface-tint p-3.5 sm:p-4 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold text-primary-850">
          {label || s.selectedLabel}
          {selectedProducts.length > 0 && (
            <span className="ml-1.5 inline-flex items-center justify-center px-1.5 py-0.5 text-[11px] font-bold rounded bg-primary-100 text-primary-850 tabular-nums">
              {selectedProducts.length}
            </span>
          )}
        </span>

        {hasUnselectedTotal && !pickerOpen && (
          <button
            type="button"
            onClick={() => setPickerOpen(true)}
            className="text-xs font-semibold text-primary-leaf hover:text-primary-850 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-leaf rounded px-1 py-0.5 cursor-pointer"
          >
            {selectedProducts.length === 0 ? s.selectProductBtn : s.addProductBtn}
          </button>
        )}
      </div>

      {selectedProducts.length > 0 && (
        <ul className="space-y-2">
          {selectedProducts.map((item) => (
            <li
              key={item.slug}
              className="flex items-center justify-between gap-2.5 bg-white border border-surface-border rounded-lg p-2 pr-2.5 shadow-soft"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <ProductThumb src={item.image} alt={item.name} />
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-bold text-primary-850 truncate">
                    {item.name}
                  </div>
                  {item.categoryName && (
                    <div className="text-[11px] text-neutral-500 truncate">
                      {item.categoryName}
                    </div>
                  )}
                </div>
              </div>

              {canRemove && (
                <button
                  type="button"
                  onClick={() => onRemove(item.slug)}
                  aria-label={`${s.removeProductAria}: ${item.name}`}
                  title={s.removeProductAria}
                  className="w-8 h-8 rounded-md flex items-center justify-center text-neutral-400 hover:text-primary-850 hover:bg-surface-tint transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-leaf cursor-pointer"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              )}
            </li>
          ))}
        </ul>
      )}

      {pickerOpen && (
        <div className="bg-white border border-surface-border rounded-xl p-2.5 space-y-2 shadow-soft">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <label htmlFor={searchId} className="sr-only">
                {s.searchProductPlaceholder}
              </label>
              <input
                id={searchId}
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={s.searchProductPlaceholder}
                className="w-full min-h-[38px] pl-8 pr-3 py-1.5 text-xs bg-surface-tint/60 rounded-lg border border-surface-border text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-leaf/30 focus:border-primary-leaf"
              />
              <svg
                className="w-3.5 h-3.5 text-neutral-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>

            <button
              type="button"
              onClick={() => {
                setPickerOpen(false);
                setSearch('');
              }}
              className="min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-lg bg-primary-50 text-primary-850 hover:bg-primary-100 border border-primary-200/80 transition-colors shrink-0 cursor-pointer"
            >
              {s.closePickerBtn}
            </button>
          </div>

          {remainingProducts.length > 0 ? (
            <ul className="max-h-44 overflow-y-auto no-scrollbar divide-y divide-surface-border/70">
              {remainingProducts.map((item) => (
                <li key={item.slug}>
                  <button
                    type="button"
                    onClick={() => {
                      onAdd(item);
                      if (remainingProducts.length <= 1) {
                        setPickerOpen(false);
                        setSearch('');
                      }
                    }}
                    className="w-full py-2 px-2 flex items-center justify-between gap-2 text-left rounded-lg hover:bg-surface-tint transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-leaf cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <ProductThumb src={item.image} alt={item.name} />
                      <span className="min-w-0">
                        <span className="block text-xs font-bold text-primary-850 truncate">
                          {item.name}
                        </span>
                        {item.categoryName && (
                          <span className="block text-[11px] text-neutral-500 truncate">
                            {item.categoryName}
                          </span>
                        )}
                      </span>
                    </span>
                    <span className="text-xs font-bold text-primary-leaf shrink-0 px-2 py-1 rounded bg-primary-50">
                      +
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-neutral-500 text-center py-3">
              {s.noMoreProducts}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
