'use client';

import React, { useState, useMemo, useCallback } from 'react';
import SectionTitle from '@/components/SectionTitle';
import Button from '@/components/Button';
import ProductCard, { ProductCardItem } from '@/components/ProductCard';
import SampleRequestModal from '@/components/SampleRequestModal';
import {
  SelectableProductItem,
  normalizeSampleCategory,
} from '@/lib/sample-catalog';
import { Locale, Dictionary } from '@/lib/i18n';

export interface DisplayProductItem {
  id: string;
  slug?: string;
  name: string;
  description?: string;
  category: 'powder' | 'puree' | 'dried' | 'frozen' | string;
  categoryName: string;
  specs?: string;
  applications?: string;
  moisture?: string;
  mesh?: string;
  brix?: string;
  shelfLife?: string;
  packaging?: string;
  storage?: string;
  image?: string;
}

interface HomeProductShowcaseProps {
  items: DisplayProductItem[];
  selectableProducts?: SelectableProductItem[];
  currentLang: Locale;
  dict: Dictionary;
  ui: {
    tds: {
      viewBtn: string;
      sampleBtn: string;
      moisture?: string;
      mesh?: string;
      shelfLife?: string;
      applications?: string;
    };
  };
}

export default function HomeProductShowcase({
  items,
  selectableProducts = [],
  currentLang,
  dict,
  ui,
}: HomeProductShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<
    'all' | 'powder' | 'puree' | 'dried' | 'frozen'
  >('all');
  const [sampleModalProduct, setSampleModalProduct] =
    useState<SelectableProductItem | null>(null);

  const availableModalProducts = useMemo<SelectableProductItem[]>(() => {
    if (selectableProducts.length > 0) return selectableProducts;
    return items.map((item) => ({
      slug: item.slug || item.id,
      name: item.name,
      category: normalizeSampleCategory(item.category),
      categoryName: item.categoryName,
      image: item.image,
    }));
  }, [selectableProducts, items]);

  const handleOpenSampleModal = useCallback((item: ProductCardItem) => {
    const slug = item.slug || item.id;
    setSampleModalProduct({
      slug,
      name: item.name,
      category: normalizeSampleCategory(item.category),
      categoryName: item.categoryName,
      image: item.image,
    });
  }, []);

  const filteredIngredients =
    activeCategory === 'all'
      ? items
      : items.filter((item) => item.category === activeCategory);

  const catalogHref =
    activeCategory === 'all'
      ? `/${currentLang}/products`
      : `/${currentLang}/products?category=${activeCategory}`;

  const tabs = [
    { id: 'all', label: dict.pages.home.tabAll },
    { id: 'powder', label: dict.pages.home.tabPowder },
    { id: 'puree', label: dict.pages.home.tabPuree },
    { id: 'dried', label: dict.pages.home.tabDried },
    {
      id: 'frozen',
      label: dict.pages.home.tabFrozen || 'Trái cây đông lạnh',
    },
  ];

  return (
    <>
      <SectionTitle
        badge={dict.pages.home.ingredientsBadge}
        title={dict.pages.home.ingredientsTitle}
        subtitle={dict.pages.home.ingredientsSubtitle}
      />

      <div className="w-full overflow-x-auto no-scrollbar pb-2 mb-7">
        <div
          role="tablist"
          aria-label={dict.pages.home.ingredientsTitle}
          className="inline-flex items-center bg-white p-1 rounded-lg border border-surface-border gap-1 whitespace-nowrap"
        >
          {tabs.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() =>
                  setActiveCategory(tab.id as typeof activeCategory)
                }
                className={`min-h-[44px] sm:min-h-[40px] px-3.5 py-1.5 rounded-md transition-colors text-xs sm:text-sm font-semibold whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-leaf ${
                  isActive
                    ? 'bg-primary-leaf text-white'
                    : 'text-neutral-700 hover:text-primary-850 hover:bg-surface-tint'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredIngredients.map((item) => (
          <ProductCard
            key={item.id}
            product={item}
            currentLang={currentLang}
            hideTds={false}
            labels={{
              viewTds: ui.tds.viewBtn,
              sampleBtn: ui.tds.sampleBtn,
            }}
            sampleHref={`/${currentLang}/contact?product=${encodeURIComponent(item.slug || item.id)}&type=sample`}
            onRequestSample={handleOpenSampleModal}
          />
        ))}
      </div>

      <div className="mt-9 sm:mt-10 flex justify-center">
        <Button
          href={catalogHref}
          variant="primary"
          size="md"
          className="w-full sm:w-auto min-w-[220px]"
        >
          <span>
            {dict.pages.home.viewAllProducts || dict.common.viewDetails}
          </span>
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
              d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
            />
          </svg>
        </Button>
      </div>

      <SampleRequestModal
        isOpen={Boolean(sampleModalProduct)}
        onClose={() => setSampleModalProduct(null)}
        initialProduct={sampleModalProduct}
        availableProducts={availableModalProducts}
        lang={currentLang}
      />
    </>
  );
}
