import React from 'react';
import Container from '@/components/Container';
import HomeProductShowcase, {
  DisplayProductItem,
} from '@/components/HomeProductShowcase';
import { SelectableProductItem } from '@/lib/sample-catalog';
import { Locale, Dictionary, getHomePageUi } from '@/lib/i18n';

interface HomeProductsSectionProps {
  items: DisplayProductItem[];
  selectableProducts?: SelectableProductItem[];
  currentLang: Locale;
  dict: Dictionary;
  ui: ReturnType<typeof getHomePageUi>;
}

export default function HomeProductsSection({
  items,
  selectableProducts = [],
  currentLang,
  dict,
  ui,
}: HomeProductsSectionProps) {
  return (
    <section
      id="nguyen-lieu"
      className="scroll-mt-24 py-14 sm:py-16 lg:py-20 bg-surface-tint border-b border-surface-border"
    >
      <Container>
        <HomeProductShowcase
          items={items}
          selectableProducts={selectableProducts}
          currentLang={currentLang}
          dict={dict}
          ui={ui}
        />
      </Container>
    </section>
  );
}
