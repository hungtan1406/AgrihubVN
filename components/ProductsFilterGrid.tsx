'use client';

import React, {
  useState,
  useMemo,
  useId,
  useRef,
  useEffect,
  useCallback,
} from 'react';
import {
  Locale,
  Dictionary,
  localizeProductName,
  hasVietnameseChars,
  resolveProductCardDescription,
} from '@/lib/i18n';
import { Product } from '@/lib/wordpress';
import ProductCard, { ProductCardItem } from '@/components/ProductCard';
import Button from '@/components/Button';
import Pagination from '@/components/Pagination';
import SampleRequestModal from '@/components/SampleRequestModal';
import {
  SelectableProductItem,
  normalizeSampleCategory,
} from '@/lib/sample-catalog';

interface ProductIngredientLike {
  id: string;
  category?: 'powder' | 'puree' | 'dried' | 'frozen';
  categoryName?: string;
  name?: string;
  specs?: string;
  moisture?: string;
  mesh?: string;
  brix?: string;
  shelfLife?: string;
  packaging?: string;
  storage?: string;
  applications?: string;
  image?: string;
}

interface ProductsFilterGridProps {
  products: Product[];
  localizedIngredients: ProductIngredientLike[];
  currentLang: Locale;
  labels: {
    viewTds: string;
    sampleBtn: string;
    moistureLabel: string;
    meshLabel: string;
    shelfLifeLabel: string;
    appLabel: string;
  };
  dict: Dictionary;
}

type CategoryTab = 'all' | 'powder' | 'puree' | 'dried' | 'frozen';

const ITEMS_PER_PAGE = 9;
const VALID_TABS: CategoryTab[] = ['all', 'powder', 'puree', 'dried', 'frozen'];

function isValidCategoryTab(val: string | null): val is CategoryTab {
  return Boolean(val && VALID_TABS.includes(val as CategoryTab));
}

export default function ProductsFilterGrid({
  products,
  localizedIngredients,
  currentLang,
  labels,
  dict,
}: ProductsFilterGridProps) {
  const [activeTab, setActiveTab] = useState<CategoryTab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [sampleModalProduct, setSampleModalProduct] =
    useState<SelectableProductItem | null>(null);
  const searchInputId = useId();
  const catalogTopRef = useRef<HTMLDivElement>(null);

  const syncUrlParams = useCallback((nextTab: CategoryTab, nextPage: number) => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    if (nextTab === 'all') {
      params.delete('category');
    } else {
      params.set('category', nextTab);
    }
    if (nextPage <= 1) {
      params.delete('page');
    } else {
      params.set('page', String(nextPage));
    }
    const qs = params.toString();
    const nextUrl = `${window.location.pathname}${qs ? `?${qs}` : ''}${window.location.hash}`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (nextUrl !== currentUrl) {
      window.history.replaceState(null, '', nextUrl);
    }
  }, []);

  useEffect(() => {
    const readFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const catParam = params.get('category');
      const pageParam = parseInt(params.get('page') || '1', 10);
      setActiveTab(isValidCategoryTab(catParam) ? catParam : 'all');
      setCurrentPage(Number.isFinite(pageParam) && pageParam >= 1 ? pageParam : 1);
    };

    readFromUrl();
    window.addEventListener('popstate', readFromUrl);
    return () => window.removeEventListener('popstate', readFromUrl);
  }, []);

  const allFormattedProducts = useMemo(() => {
    return products.map((p) => {
      const match = localizedIngredients.find(
        (ing) => ing.id === p.slug || ing.id === String(p.id),
      );
      const rawName = p.name || match?.name || p.slug;
      const displayName =
        currentLang !== 'vi' && hasVietnameseChars(rawName)
          ? match?.name ||
            localizeProductName({
              viName: rawName,
              slug: p.slug,
              lang: currentLang,
              categoryGroup: p.categoryGroup || match?.category,
            })
          : rawName;
      const displayCategory =
        p.processingMethod || match?.categoryName || p.category;
      const displaySpecs = p.specs || match?.specs || '';
      const displayApp = p.application || match?.applications || '';

      let catGroup: CategoryTab = 'powder';
      const rawGroup = (p.categoryGroup || match?.category || '').toLowerCase();
      if (
        rawGroup === 'frozen' ||
        rawGroup.includes('đông') ||
        rawGroup.includes('cold') ||
        rawGroup.includes('iqf')
      ) {
        catGroup = 'frozen';
      } else if (
        rawGroup === 'puree' ||
        rawGroup.includes('cốt') ||
        rawGroup.includes('juice') ||
        rawGroup.includes('浆')
      ) {
        catGroup = 'puree';
      } else if (
        rawGroup === 'dried' ||
        rawGroup.includes('sấy') ||
        rawGroup.includes('freeze') ||
        rawGroup.includes('干')
      ) {
        catGroup = 'dried';
      } else {
        catGroup = 'powder';
      }

      const slug = String(p.slug || p.id);
      const description = resolveProductCardDescription(slug, currentLang, {
        name: displayName,
        category: displayCategory,
        processingMethod: p.processingMethod,
        categoryGroup: catGroup,
        specs: p.specs,
        contentHtml: p.content,
      });

      return {
        id: slug,
        slug: p.slug,
        name: displayName,
        description,
        category: catGroup,
        categoryName: displayCategory,
        specs: displaySpecs,
        moisture: p.moisture || match?.moisture,
        mesh: p.mesh || match?.mesh,
        brix: p.brix || match?.brix,
        shelfLife: p.shelfLife || match?.shelfLife,
        packaging: p.packaging || match?.packaging,
        storage: p.storage || match?.storage,
        applications: displayApp,
        image: p.image || match?.image,
      };
    });
  }, [products, localizedIngredients, currentLang]);

  const selectableProducts = useMemo<SelectableProductItem[]>(() => {
    const map = new Map<string, SelectableProductItem>();
    for (const p of allFormattedProducts) {
      const slug = p.slug || p.id;
      map.set(slug, {
        slug,
        name: p.name,
        category: p.category,
        categoryName: p.categoryName,
        image: p.image,
      });
    }
    for (const ing of localizedIngredients) {
      if (!map.has(ing.id) && ing.name) {
        map.set(ing.id, {
          slug: ing.id,
          name: ing.name,
          category: normalizeSampleCategory(ing.category),
          categoryName: ing.categoryName || '',
          image: ing.image,
        });
      }
    }
    return Array.from(map.values());
  }, [allFormattedProducts, localizedIngredients]);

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

  const counts = useMemo(() => {
    const res: Record<CategoryTab, number> = {
      all: allFormattedProducts.length,
      powder: 0,
      puree: 0,
      dried: 0,
      frozen: 0,
    };
    allFormattedProducts.forEach((p) => {
      if (p.category in res) {
        res[p.category as CategoryTab]++;
      }
    });
    return res;
  }, [allFormattedProducts]);

  const filteredProducts = useMemo(() => {
    return allFormattedProducts.filter((item) => {
      const matchCategory = activeTab === 'all' || item.category === activeTab;
      if (!matchCategory) return false;

      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase().trim();
      return (
        item.name.toLowerCase().includes(q) ||
        item.categoryName.toLowerCase().includes(q) ||
        item.specs.toLowerCase().includes(q) ||
        item.applications.toLowerCase().includes(q)
      );
    });
  }, [allFormattedProducts, activeTab, searchQuery]);

  const totalItems = filteredProducts.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / ITEMS_PER_PAGE));
  const safeCurrentPage = Math.min(Math.max(1, currentPage), totalPages);

  const paginatedProducts = useMemo(() => {
    const startIdx = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(startIdx, startIdx + ITEMS_PER_PAGE);
  }, [filteredProducts, safeCurrentPage]);

  const handleTabChange = (nextTab: CategoryTab) => {
    setActiveTab(nextTab);
    setCurrentPage(1);
    syncUrlParams(nextTab, 1);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
    syncUrlParams(activeTab, 1);
  };

  const handleResetFilters = () => {
    setActiveTab('all');
    setSearchQuery('');
    setCurrentPage(1);
    syncUrlParams('all', 1);
  };

  const handlePageChange = (nextPage: number) => {
    const clamped = Math.min(Math.max(1, nextPage), totalPages);
    setCurrentPage(clamped);
    syncUrlParams(activeTab, clamped);

    if (catalogTopRef.current && typeof window !== 'undefined') {
      const rect = catalogTopRef.current.getBoundingClientRect();
      if (rect.top < 80) {
        const prefersReducedMotion = window.matchMedia(
          '(prefers-reduced-motion: reduce)',
        ).matches;
        catalogTopRef.current.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    }
  };

  const tabs: { id: CategoryTab; label: string }[] = [
    { id: 'all', label: dict.pages.home.tabAll || 'Tất cả nguyên liệu' },
    { id: 'powder', label: dict.pages.home.tabPowder || 'Bột trái cây' },
    { id: 'puree', label: dict.pages.home.tabPuree || 'Nước cốt' },
    { id: 'dried', label: dict.pages.home.tabDried || 'Trái cây sấy' },
    { id: 'frozen', label: dict.pages.home.tabFrozen || 'Trái cây đông lạnh' },
  ];

  const {
    searchPlaceholder,
    clearSearch,
    emptyNotice,
    resetFilters,
    showingRange,
    paginationNavLabel,
    prevPage,
    nextPage,
    pageLabel,
  } = dict.pages.products;

  return (
    <div className="space-y-6 sm:space-y-8">
      <div
        ref={catalogTopRef}
        className="scroll-mt-24 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4"
      >
        <div className="w-full lg:w-auto overflow-x-auto no-scrollbar py-1 -my-1">
          <div
            role="tablist"
            aria-label={dict.pages.products.title}
            className="inline-flex items-center bg-white p-1 rounded-xl border border-surface-border shadow-soft gap-1 shrink-0"
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              const count = counts[tab.id];
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleTabChange(tab.id)}
                  className={`min-h-[36px] px-3 sm:px-3.5 py-1.5 rounded-md transition-colors duration-150 motion-reduce:transition-none text-xs sm:text-sm font-semibold whitespace-nowrap flex items-center gap-1.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-leaf/40 ${
                    isActive
                      ? 'bg-primary-leaf text-white shadow-sm'
                      : 'text-neutral-700 hover:text-primary-850 hover:bg-surface-tint'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`text-[11px] px-1.5 py-0.5 rounded ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-primary-50 text-primary-850'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative w-full lg:w-80 shrink-0">
          <label htmlFor={searchInputId} className="sr-only">
            {searchPlaceholder}
          </label>
          <input
            id={searchInputId}
            type="search"
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder={searchPlaceholder}
            className="w-full min-h-[46px] pl-9 pr-9 py-2 text-xs sm:text-sm bg-white rounded-xl border border-surface-border shadow-soft text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-leaf/30 focus:border-primary-leaf transition-colors duration-150 motion-reduce:transition-none"
          />
          <svg
            className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          {searchQuery && (
            <button
              type="button"
              onClick={() => handleSearchChange('')}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-800 w-7 h-7 flex items-center justify-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-leaf/40"
              aria-label={clearSearch}
            >
              &times;
            </button>
          )}
        </div>
      </div>

      {totalItems > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedProducts.map((p) => (
              <ProductCard
                key={p.slug}
                product={p}
                currentLang={currentLang}
                tdsHref={`/${currentLang}/products/${p.slug}`}
                labels={{
                  viewTds: labels.viewTds,
                  sampleBtn: labels.sampleBtn,
                  moisture: labels.moistureLabel,
                  mesh: labels.meshLabel,
                  shelfLife: labels.shelfLifeLabel,
                  applications: labels.appLabel,
                }}
                sampleHref={`/${currentLang}/contact?product=${encodeURIComponent(p.slug)}&type=sample`}
                onRequestSample={handleOpenSampleModal}
              />
            ))}
          </div>

          <Pagination
            currentPage={safeCurrentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            pageSize={ITEMS_PER_PAGE}
            onPageChange={handlePageChange}
            labels={{
              showingRange,
              navLabel: paginationNavLabel,
              prevPage,
              nextPage,
              pageLabel,
            }}
          />
        </>
      ) : (
        <div className="py-14 text-center bg-surface-tint rounded-xl border border-dashed border-primary-200 p-8">
          <p className="text-neutral-600 text-sm font-medium mb-4">
            {emptyNotice}
          </p>
          <Button
            type="button"
            variant="primary"
            size="sm"
            onClick={handleResetFilters}
          >
            {resetFilters}
          </Button>
        </div>
      )}

      <SampleRequestModal
        isOpen={Boolean(sampleModalProduct)}
        onClose={() => setSampleModalProduct(null)}
        initialProduct={sampleModalProduct}
        availableProducts={selectableProducts}
        lang={currentLang}
      />
    </div>
  );
}
