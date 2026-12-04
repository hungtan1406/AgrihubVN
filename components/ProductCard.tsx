'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Button from './Button';
import { PackageDrumIcon } from './icons/B2bIcons';

export interface ProductCardItem {
  id: string;
  slug?: string;
  name: string;
  description?: string;
  category: 'powder' | 'puree' | 'dried' | 'frozen' | string;
  storage?: string;
  categoryName: string;
  specs?: string;
  moisture?: string;
  mesh?: string;
  brix?: string;
  shelfLife?: string;
  packaging?: string;
  applications?: string;
  image?: string;
}

export interface ProductCardProps {
  product: ProductCardItem;
  currentLang: string;
  tdsHref?: string;
  hideTds?: boolean;
  labels?: {
    viewTds?: string;
    sampleBtn?: string;
    moisture?: string;
    mesh?: string;
    shelfLife?: string;
    applications?: string;
    grade?: string;
  };
  sampleHref?: string;
  onRequestSample?: (product: ProductCardItem) => void;
}

export default function ProductCard({
  product,
  currentLang,
  tdsHref,
  hideTds = false,
  labels = {
    viewTds: 'Xem TDS Spec',
    sampleBtn: 'Xin mẫu test',
  },
  sampleHref,
  onRequestSample,
}: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const resolvedSlug = product.slug || product.id;
  const detailLink = tdsHref || `/${currentLang}/products/${resolvedSlug}`;
  const resolvedSampleHref =
    sampleHref ||
    `/${currentLang}/contact?product=${encodeURIComponent(resolvedSlug)}&type=sample`;

  const fallbackSpecimenLabel =
    currentLang === 'en'
      ? 'Batch Reference Specimen'
      : currentLang === 'zh'
        ? '批次成品标准样'
        : 'Ảnh mẫu theo lô sản xuất';

  return (
    <article className="bg-white border border-surface-border rounded-xl overflow-hidden hover:border-primary-leaf/60 transition-colors duration-150 flex flex-col justify-between group h-full">
      {/* 1:1 Pure White Studio Image Stage */}
      <Link
        href={detailLink}
        className="relative aspect-square w-full bg-white border-b border-surface-border/80 overflow-hidden block shrink-0"
      >
        {product.categoryName && (
          <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/95 backdrop-blur-sm text-[11px] font-semibold text-primary-850 border border-surface-border shadow-sm">
            <span
              className="w-1.5 h-1.5 rounded-full bg-primary-leaf shrink-0"
              aria-hidden="true"
            />
            <span>{product.categoryName}</span>
          </span>
        )}

        {product.image && !imgError ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
            className="object-contain p-4 sm:p-5 group-hover:scale-[1.02] transition-transform duration-300"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center select-none bg-surface-tint/60">
            <div className="w-11 h-11 rounded-lg bg-white border border-surface-border flex items-center justify-center text-primary-leaf mb-3">
              <PackageDrumIcon className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-primary-850 line-clamp-2 px-2">
              {product.name}
            </span>
            <span className="text-[11px] text-neutral-500 mt-1">
              {fallbackSpecimenLabel}
            </span>
          </div>
        )}
      </Link>

      {/* Body with Product Description + Dual B2B Action Bar */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div className="mb-4">
          <h3 className="text-[17px] sm:text-lg font-bold text-primary-850 leading-snug tracking-tight group-hover:text-primary-leaf transition-colors line-clamp-2">
            <Link href={detailLink}>{product.name}</Link>
          </h3>

          {product.description && (
            <p className="mt-2 text-xs sm:text-[13px] text-neutral-600 leading-relaxed line-clamp-2">
              {product.description}
            </p>
          )}
        </div>

        <div
          className={`pt-3.5 border-t border-surface-border/80 flex items-center ${
            hideTds ? 'justify-end' : 'justify-between'
          } gap-2 mt-auto`}
        >
          {!hideTds ? (
            <>
              <Link
                href={detailLink}
                className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[40px] pr-2 rounded-md text-xs sm:text-sm font-semibold text-primary-850 hover:text-primary-leaf transition-colors group/tds focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-leaf"
              >
                <span>{labels.viewTds || 'Xem TDS Spec'}</span>
                <svg
                  className="w-3.5 h-3.5 text-primary-leaf transition-transform duration-150 group-hover/tds:translate-x-0.5 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  />
                </svg>
              </Link>

              {onRequestSample ? (
                <Button
                  type="button"
                  onClick={() => onRequestSample(product)}
                  variant="outline"
                  size="sm"
                  className="shrink-0 min-h-[44px] sm:min-h-[40px] cursor-pointer"
                >
                  <span>{labels.sampleBtn || 'Xin mẫu test'}</span>
                </Button>
              ) : (
                <Button
                  href={resolvedSampleHref}
                  variant="outline"
                  size="sm"
                  className="shrink-0 min-h-[44px] sm:min-h-[40px]"
                >
                  <span>{labels.sampleBtn || 'Xin mẫu test'}</span>
                </Button>
              )}
            </>
          ) : onRequestSample ? (
            <Button
              type="button"
              onClick={() => onRequestSample(product)}
              variant="outline"
              size="sm"
              fullWidth
              className="min-h-[44px] sm:min-h-[40px] cursor-pointer"
            >
              <span>{labels.sampleBtn || 'Xin mẫu test'}</span>
            </Button>
          ) : (
            <Button
              href={resolvedSampleHref}
              variant="outline"
              size="sm"
              fullWidth
              className="min-h-[44px] sm:min-h-[40px]"
            >
              <span>{labels.sampleBtn || 'Xin mẫu test'}</span>
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
