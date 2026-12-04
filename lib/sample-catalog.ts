import {
  Locale,
  ProductIngredient,
  localizeProductName,
  hasVietnameseChars,
} from '@/lib/i18n';
import { Product } from '@/lib/wordpress';

export type SampleCategoryKey = 'powder' | 'puree' | 'dried' | 'frozen';

export type FormCategoryKey =
  | 'fruit-powder'
  | 'dried-fruits'
  | 'frozen-fruits'
  | 'puree'
  | 'multiple';

export interface SelectableProductItem {
  slug: string;
  name: string;
  category: SampleCategoryKey;
  categoryName: string;
  image?: string;
}

export function normalizeSampleCategory(raw?: string): SampleCategoryKey {
  const lower = (raw || '').toLowerCase();
  if (
    lower === 'frozen' ||
    lower.includes('đông') ||
    lower.includes('cold') ||
    lower.includes('iqf') ||
    lower.includes('冷冻')
  ) {
    return 'frozen';
  }
  if (
    lower === 'puree' ||
    lower.includes('pure') ||
    lower.includes('cốt') ||
    lower.includes('juice') ||
    lower.includes('浆') ||
    lower.includes('汁')
  ) {
    return 'puree';
  }
  if (
    lower === 'dried' ||
    lower.includes('sấy thăng hoa') ||
    lower.includes('trái cây sấy') ||
    lower.includes('freeze') ||
    lower.includes('dehydrat') ||
    lower.includes('干')
  ) {
    return 'dried';
  }
  if (
    lower === 'powder' ||
    lower.includes('bột') ||
    lower.includes('powder') ||
    lower.includes('phun') ||
    lower.includes('nghiền') ||
    lower.includes('粉')
  ) {
    return 'powder';
  }
  if (lower.includes('sấy')) {
    return 'dried';
  }
  return 'powder';
}

export function mapSampleCategoryToFormCategory(
  categories: SampleCategoryKey[],
): FormCategoryKey {
  if (categories.length === 0) return 'fruit-powder';
  const unique = Array.from(new Set(categories));
  if (unique.length > 1) return 'multiple';

  switch (unique[0]) {
    case 'dried':
      return 'dried-fruits';
    case 'frozen':
      return 'frozen-fruits';
    case 'puree':
      return 'puree';
    case 'powder':
    default:
      return 'fruit-powder';
  }
}

export function buildSelectableProducts(
  products: Product[],
  localizedIngredients: ProductIngredient[],
  lang: Locale,
): SelectableProductItem[] {
  const map = new Map<string, SelectableProductItem>();

  for (const p of products) {
    const slug = String(p.slug || p.id).trim();
    if (!slug) continue;

    const match = localizedIngredients.find(
      (ing) => ing.id === p.slug || ing.id === String(p.id),
    );
    const catKey = normalizeSampleCategory(
      p.categoryGroup || match?.category || p.category,
    );
    const rawName = p.name || match?.name || slug;
    const displayName =
      lang !== 'vi' && hasVietnameseChars(rawName)
        ? match?.name ||
          localizeProductName({
            viName: rawName,
            slug,
            lang,
            categoryGroup: catKey,
          })
        : rawName;

    map.set(slug, {
      slug,
      name: displayName,
      category: catKey,
      categoryName: p.processingMethod || match?.categoryName || p.category,
      image: p.image || match?.image,
    });
  }

  for (const ing of localizedIngredients) {
    if (!map.has(ing.id)) {
      map.set(ing.id, {
        slug: ing.id,
        name: ing.name,
        category: ing.category,
        categoryName: ing.categoryName,
        image: ing.image,
      });
    }
  }

  return Array.from(map.values());
}

export function formatSelectedProductsSummary(
  items: SelectableProductItem[],
  lang: Locale,
): string {
  if (items.length === 0) return '';
  const header =
    lang === 'vi'
      ? `[Nguyên liệu đăng ký (${items.length})]:`
      : lang === 'zh'
        ? `[所选原料清单 (${items.length})]：`
        : `[Requested Ingredients (${items.length})]:`;

  const lines = items.map(
    (item, idx) =>
      `${idx + 1}. ${item.name}${item.categoryName ? ` (${item.categoryName})` : ''} [${item.slug}]`,
  );

  return [header, ...lines].join('\n');
}
