import React, { Suspense } from 'react';
import Container from '@/components/Container';
import ContactForm from '@/components/ContactForm';
import { SelectableProductItem } from '@/lib/sample-catalog';
import { Locale, Dictionary, getHomeQuoteHighlights } from '@/lib/i18n';

interface HomeQuoteSectionProps {
  currentLang: Locale;
  dict: Dictionary;
  catalogProducts?: SelectableProductItem[];
}

export default function HomeQuoteSection({
  currentLang,
  dict,
  catalogProducts,
}: HomeQuoteSectionProps) {
  const highlights = getHomeQuoteHighlights(currentLang);

  return (
    <section
      id="bao-gia"
      className="bg-white py-14 sm:py-16 lg:py-20 scroll-mt-20"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: B2B Commercial & Lab Dispatch Desk */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="inline-flex items-center border-l-2 border-primary-leaf pl-2.5 text-xs font-semibold text-primary-leaf mb-2.5 tracking-wide">
                <span>{dict.pages.home.contactBadge}</span>
              </div>
              <h2 className="text-2xl/[1.35] sm:text-3xl/[1.35] lg:text-[34px]/[1.35] font-bold text-primary-850 tracking-normal text-balance">
                {dict.pages.home.contactTitle}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-neutral-600 leading-relaxed text-justify">
                {dict.pages.home.contactSubtitle}
              </p>
            </div>

            <div className="pt-2 border-t border-surface-border divide-y divide-surface-border">
              {highlights.items.map((item) => (
                <div key={item.title} className="py-4 first:pt-2 last:pb-0">
                  <div className="flex items-baseline justify-between gap-3 mb-1">
                    <h3 className="text-sm font-bold text-primary-850">
                      {item.title}
                    </h3>
                    <span className="text-xs font-bold text-primary-leaf tabular-nums shrink-0">
                      {item.metric}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed text-justify">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Structured RFQ & Sample Dispatch Form */}
          <div className="lg:col-span-7">
            <div className="bg-surface-tint/50 text-neutral-800 rounded-xl p-5 sm:p-8 border border-surface-border">
              <Suspense fallback={<div className="min-h-[420px]" aria-hidden="true" />}>
                <ContactForm
                  dict={dict}
                  lang={currentLang}
                  catalogProducts={catalogProducts}
                />
              </Suspense>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
