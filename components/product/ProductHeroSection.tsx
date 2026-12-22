'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Locale } from '@/lib/i18n';
import { ProductTechnologyType } from '@/lib/i18n/product-tech-types';
import Button from '@/components/Button';
import SampleRequestModal from '@/components/SampleRequestModal';
import {
  SelectableProductItem,
  normalizeSampleCategory,
} from '@/lib/sample-catalog';
import { CheckBadgeIcon, PackageDrumIcon } from '@/components/icons/B2bIcons';

interface ProductHeroSectionProps {
  currentLang: Locale;
  slug: string;
  productName?: string;
  vietnameseName?: string;
  englishName?: string;
  typeBadge: string;
  technologyType: ProductTechnologyType;
  italicIntro: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  pdfUrl?: string;
  availableProducts?: SelectableProductItem[];
  specimenFallbackLabel?: string;
  btnQuoteText?: string;
  btnSampleText?: string;
  btnConsultText?: string;
}

export default function ProductHeroSection({
  currentLang,
  slug,
  productName,
  vietnameseName = '',
  englishName = '',
  typeBadge,
  technologyType,
  italicIntro,
  image,
  imageAlt,
  highlights,
  availableProducts = [],
  specimenFallbackLabel,
  btnQuoteText = currentLang === 'vi'
    ? 'Nhận báo giá B2B'
    : currentLang === 'zh'
      ? '获取 B2B 报价'
      : 'Request B2B Quote',
  btnSampleText = currentLang === 'vi'
    ? 'Nhận mẫu thử R&D'
    : currentLang === 'zh'
      ? '申请研发打样'
      : 'Request R&D Sample',
  btnConsultText = currentLang === 'vi'
    ? 'Liên hệ tư vấn kỹ thuật'
    : currentLang === 'zh'
      ? '技术应用咨询'
      : 'Technical Consultation',
}: ProductHeroSectionProps) {
  const [imgError, setImgError] = useState(false);
  const [sampleModalOpen, setSampleModalOpen] = useState(false);
  const resolvedTitle =
    productName ||
    (currentLang === 'vi' ? vietnameseName : englishName) ||
    vietnameseName ||
    englishName;

  const typeLabelMap: Record<string, string> = {
    'spray-dried':
      currentLang === 'vi'
        ? 'Bột sấy phun'
        : currentLang === 'zh'
          ? '喷雾干燥'
          : 'Spray-Dried',
    milled:
      currentLang === 'vi'
        ? 'Bột sấy nghiền'
        : currentLang === 'zh'
          ? '低温研磨'
          : 'Milled Powder',
    puree:
      currentLang === 'vi'
        ? 'Puree trái cây'
        : currentLang === 'zh'
          ? '原果浆'
          : 'Fruit Purée',
    concentrate:
      currentLang === 'vi'
        ? 'Cô đặc chân không'
        : currentLang === 'zh'
          ? '真空浓缩'
          : 'Concentrate',
  };

  const resolvedBadge = typeLabelMap[technologyType] || typeBadge;
  const currentSampleProduct: SelectableProductItem = {
    slug,
    name: resolvedTitle,
    category: normalizeSampleCategory(
      technologyType === 'puree' || technologyType === 'concentrate'
        ? 'puree'
        : `${technologyType} ${typeBadge}`,
    ),
    categoryName: resolvedBadge,
    image,
  };
  const modalCatalog =
    availableProducts.length > 0 ? availableProducts : [currentSampleProduct];
  const fallbackNote =
    specimenFallbackLabel ||
    (currentLang === 'vi'
      ? 'Ảnh mẫu theo lô sản xuất'
      : currentLang === 'zh'
        ? '批次成品标准样'
        : 'Batch Reference Specimen');

  return (
    <section className="pb-10 sm:pb-12 mb-10 sm:mb-12 border-b border-surface-border">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: 1:1 Pure White Studio Product Frame */}
        <div className="lg:col-span-5">
          <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-white border border-surface-border flex items-center justify-center">
            {image && !imgError ? (
              <Image
                src={image}
                alt={imageAlt || resolvedTitle}
                fill
                sizes="(max-width: 1024px) 100vw, 460px"
                className="object-contain p-5 transition-transform duration-300 hover:scale-[1.02]"
                preload
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-neutral-500 p-6 text-center bg-surface-tint/60">
                <div className="w-12 h-12 rounded-lg bg-white border border-surface-border flex items-center justify-center text-primary-leaf mb-3">
                  <PackageDrumIcon className="w-6 h-6" />
                </div>
                <span className="text-sm font-bold text-primary-850 mb-1">
                  {resolvedTitle}
                </span>
                <span className="text-xs text-neutral-500 mt-1">
                  {fallbackNote}
                </span>
              </div>
            )}

            <div className="absolute top-3.5 left-3.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold bg-white/95 backdrop-blur-sm text-primary-850 border border-surface-border shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-leaf" aria-hidden="true" />
                <span>{resolvedBadge}</span>
              </span>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between px-1 text-xs font-semibold text-neutral-600 tabular-nums">
            <span>ISO 22000 • HACCP</span>
            <span className="text-primary-leaf">FDA COMPLIANT</span>
          </div>
        </div>

        {/* Right Column: Technical Specification Summary & Priority CTAs */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            {currentLang === 'vi' && englishName && (
              <div className="text-xs font-semibold text-neutral-500 tracking-wide uppercase">
                {englishName}
              </div>
            )}

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary-850 tracking-tight leading-[1.18]">
              {resolvedTitle}
            </h1>

            <p className="text-sm sm:text-base text-neutral-700 leading-relaxed max-w-[65ch]">
              {italicIntro}
            </p>

            {highlights && highlights.length > 0 && (
              <div className="pt-2">
                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg bg-surface-tint border border-surface-border text-xs sm:text-sm font-semibold text-primary-850"
                    >
                      <span className="w-5 h-5 rounded-full bg-primary-100 text-primary-leaf flex items-center justify-center shrink-0">
                        <CheckBadgeIcon className="w-3.5 h-3.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="pt-5 border-t border-surface-border">
            <div className="flex flex-wrap items-center gap-3">
              <Button
                href={`/${currentLang}/contact?product=${slug}&type=quote`}
                variant="amber"
                size="md"
              >
                <span>{btnQuoteText}</span>
              </Button>

              <Button
                href={`/${currentLang}/contact?product=${slug}&type=consultation`}
                variant="primary"
                size="md"
              >
                <span>{btnConsultText}</span>
              </Button>

              <Button
                type="button"
                onClick={() => setSampleModalOpen(true)}
                variant="pill"
                size="md"
                className="cursor-pointer"
              >
                <span>{btnSampleText}</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <SampleRequestModal
        isOpen={sampleModalOpen}
        onClose={() => setSampleModalOpen(false)}
        initialProduct={currentSampleProduct}
        availableProducts={modalCatalog}
        lang={currentLang}
      />
    </section>
  );
}
