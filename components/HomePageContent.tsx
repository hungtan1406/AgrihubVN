import React from 'react';
import {
  Locale,
  Dictionary,
  getIngredients,
  getHomePageUi,
  localizeProductName,
  hasVietnameseChars,
  resolveProductCardDescription,
} from '@/lib/i18n';
import { NewsEvent, Product } from '@/lib/wordpress';
import { buildSelectableProducts } from '@/lib/sample-catalog';
import {
  HomeHero,
  HomeAboutSection,
  HomeProductsSection,
  HomeOemSection,
  HomeEventsSection,
  HomeQualitySection,
  HomeNewsSection,
  HomeQuoteSection,
} from '@/components/home';

interface HomePageContentProps {
  currentLang: Locale;
  dict: Dictionary;
  featuredNews?: NewsEvent[];
  featuredEvents?: NewsEvent[];
  featuredProducts?: Product[];
  allProducts?: Product[];
  totalProducts?: number;
}

function getProductCategoryKey(
  categoryName: string,
): 'powder' | 'puree' | 'dried' | 'frozen' {
  const lower = (categoryName || '').toLowerCase();
  if (
    lower.includes('đông lạnh') ||
    lower.includes('frozen') ||
    lower.includes('iqf') ||
    lower.includes('冷冻')
  ) {
    return 'frozen';
  }
  if (
    lower.includes('bột') ||
    lower.includes('powder') ||
    lower.includes('phun') ||
    lower.includes('nghiền') ||
    lower.includes('粉')
  ) {
    return 'powder';
  }
  if (
    lower.includes('pure') ||
    lower.includes('cốt') ||
    lower.includes('浆') ||
    lower.includes('汁')
  ) {
    return 'puree';
  }
  return 'dried';
}

export default function HomePageContent({
  currentLang,
  dict,
  featuredNews = [],
  featuredEvents = [],
  featuredProducts = [],
  allProducts = [],
}: HomePageContentProps) {
  const ingredients = getIngredients(currentLang);
  const ui = getHomePageUi(currentLang);
  const selectableProducts = buildSelectableProducts(
    allProducts.length > 0 ? allProducts : featuredProducts,
    ingredients,
    currentLang,
  );

  const displayItems =
    featuredProducts && featuredProducts.length > 0
      ? featuredProducts.map((p) => {
          const match = ingredients.find(
            (ing) => ing.id === p.slug || ing.id === String(p.id),
          );
          const catKey =
            (p.categoryGroup as 'powder' | 'puree' | 'dried' | 'frozen') ||
            match?.category ||
            getProductCategoryKey(p.category);

          const processingBadge =
            p.processingMethod || match?.categoryName || p.category;

          const rawName = p.name || match?.name || '';
          const localizedName =
            currentLang !== 'vi' && hasVietnameseChars(rawName)
              ? match?.name ||
                localizeProductName({
                  viName: rawName,
                  slug: p.slug,
                  lang: currentLang,
                  categoryGroup: catKey,
                })
              : rawName ||
                (currentLang === 'en'
                  ? 'Agrihub Ingredient'
                  : currentLang === 'zh'
                    ? 'Agrihub 原料产品'
                    : 'Sản phẩm Agrihub');

          const slug = String(p.slug || p.id);
          const description = resolveProductCardDescription(
            slug,
            currentLang,
            {
              name: localizedName,
              category: processingBadge,
              processingMethod: p.processingMethod,
              categoryGroup: catKey,
              specs: p.specs,
              contentHtml: p.content,
            },
          );

          return {
            id: slug,
            slug: p.slug,
            name: localizedName,
            description,
            category: catKey,
            categoryName: processingBadge,
            specs: p.specs || match?.specs,
            applications: p.application || match?.applications,
            moisture: p.moisture || match?.moisture,
            mesh: p.mesh || match?.mesh,
            brix: p.brix || match?.brix,
            shelfLife: p.shelfLife || match?.shelfLife,
            packaging: p.packaging || match?.packaging,
            storage: p.storage || match?.storage,
            image: p.image,
          };
        })
      : ingredients.map((ing) => ({
          ...ing,
          slug: ing.id,
          description: resolveProductCardDescription(ing.id, currentLang, {
            name: ing.name,
            category: ing.categoryName,
            categoryGroup: ing.category,
          }),
        }));

  return (
    <div className="flex flex-col bg-white">
      <HomeHero currentLang={currentLang} dict={dict} ui={ui} />
      <HomeAboutSection currentLang={currentLang} ui={ui} />
      <HomeProductsSection
        items={displayItems}
        selectableProducts={selectableProducts}
        currentLang={currentLang}
        dict={dict}
        ui={ui}
      />
      <HomeOemSection dict={dict} ui={ui} />
      <HomeEventsSection
        currentLang={currentLang}
        dict={dict}
        featuredEvents={featuredEvents}
      />
      <HomeQualitySection dict={dict} ui={ui} />
      <HomeNewsSection
        currentLang={currentLang}
        dict={dict}
        featuredNews={featuredNews}
      />
      <HomeQuoteSection
        currentLang={currentLang}
        dict={dict}
        catalogProducts={selectableProducts}
      />
    </div>
  );
}
