import React from 'react';
import type { Metadata } from 'next';
import {
  Locale,
  getDictionary,
  isValidLocale,
  defaultLocale,
  getAboutUsContent,
} from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';
import Container from '@/components/Container';
import Button from '@/components/Button';
import SectionTitle from '@/components/SectionTitle';
import PartnerCarousel from '@/components/PartnerCarousel';
import {
  CheckBadgeIcon,
  GlobeTradeIcon,
  TradeFairIcon,
  WhyChooseIcon,
} from '@/components/icons/B2bIcons';

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const currentLang: Locale = isValidLocale(lang) ? lang : defaultLocale;
  const dict = await getDictionary(currentLang);

  return buildPageMetadata({
    lang: currentLang,
    path: '/about-us',
    title: dict.pages.aboutUs.title,
    description: dict.pages.aboutUs.subtitle,
  });
}

export default async function AboutUsPage({ params }: PageProps) {
  const { lang } = await params;
  const currentLang: Locale = isValidLocale(lang) ? lang : defaultLocale;
  const dict = await getDictionary(currentLang);
  const content = getAboutUsContent(currentLang);

  return (
    <div className="py-10 sm:py-14 lg:py-16 bg-white">
      <Container>
        {/* Editorial Intro & Vision */}
        <section className="pb-12 sm:pb-14 border-b border-surface-border">
          <SectionTitle
            as="h1"
            badge={content.badge}
            title={dict.pages.aboutUs.title}
            subtitle={dict.pages.aboutUs.subtitle}
            subtitleClassName="text-justify"
          />

          <div className="mt-8 pt-8 border-t border-surface-border grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <h2 className="text-xl sm:text-2xl font-bold text-primary-850 tracking-tight leading-snug">
                {content.visionTitle}
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed text-justify">
                {content.visionDesc}
              </p>
            </div>
          </div>

          <div
            className={`mt-8 grid grid-cols-1 sm:grid-cols-2 ${
              content.pillars.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
            } border-t border-l border-surface-border rounded-xl overflow-hidden bg-white`}
          >
            {content.pillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="p-6 border-r border-b border-surface-border flex flex-col justify-between bg-white"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold text-primary-leaf tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <CheckBadgeIcon className="w-4 h-4 text-primary-leaf shrink-0" />
                  </div>
                  <h3 className="font-bold text-primary-850 text-base mb-2 leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed text-justify">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Strategic Partners & Verified Export Footprint */}
        <section className="py-12 sm:py-14 border-b border-surface-border">
          <SectionTitle
            badge={content.networkBadge}
            title={content.networkTitle}
            subtitle={content.networkSubtitle}
            subtitleClassName="text-justify"
          />

          <PartnerCarousel partners={content.partners} />

          {content.globalFootprint && (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 border border-surface-border rounded-xl divide-y md:divide-y-0 md:divide-x divide-surface-border bg-surface-tint overflow-hidden">
              <div className="p-5 sm:p-6">
                <div className="flex items-center gap-2 text-xs font-bold text-primary-850 mb-3">
                  <GlobeTradeIcon className="w-4 h-4 text-primary-leaf shrink-0" />
                  <span>{content.globalFootprint.marketsLabel}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {content.globalFootprint.markets.map((market) => (
                    <span
                      key={market}
                      className="px-3 py-1 rounded-md bg-white border border-surface-border text-xs font-semibold text-neutral-700"
                    >
                      {market}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <div className="flex items-center gap-2 text-xs font-bold text-primary-850 mb-3">
                  <TradeFairIcon className="w-4 h-4 text-primary-leaf shrink-0" />
                  <span>{content.globalFootprint.showsLabel}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {content.globalFootprint.shows.map((show) => (
                    <span
                      key={show}
                      className="px-3 py-1 rounded-md bg-white border border-surface-border text-xs font-semibold text-neutral-700"
                    >
                      {show}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Why Choose Agrihub — Vector Icons + Quantitative Metrics */}
        <section className="pt-12 sm:pt-14">
          <SectionTitle
            title={content.whyChooseTitle}
            subtitle={content.whyChooseSubtitle}
            subtitleClassName="text-justify"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-surface-border rounded-xl overflow-hidden bg-white">
            {content.whyChoosePillars.map((p) => (
              <div
                key={p.title}
                className="p-6 sm:p-7 border-r border-b border-surface-border flex flex-col justify-between bg-white"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-surface-border/70">
                    <span className="w-9 h-9 rounded-lg bg-surface-tint border border-surface-border flex items-center justify-center text-primary-leaf shrink-0">
                      <WhyChooseIcon iconKey={p.iconKey} className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-bold text-primary-leaf tabular-nums">
                      {p.metric}
                    </span>
                  </div>

                  <h3 className="font-bold text-primary-850 text-base sm:text-lg mb-2 leading-snug">
                    {p.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed text-justify">
                    {p.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Closing Institutional Statement */}
          <div className="bg-primary-900 text-white rounded-xl p-6 sm:p-10 mt-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <div className="text-xs font-semibold text-accent-goldLight border-l-2 border-accent-mango pl-2.5">
                {content.closingBadge}
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug text-balance">
                {content.closingMotto}
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
              <Button
                href={`/${currentLang}/contact`}
                variant="amber"
                size="md"
                className="w-full sm:w-auto"
              >
                <span>{content.closingCtaPrimary}</span>
              </Button>
              <Button
                href={`/${currentLang}/products`}
                variant="ghost"
                size="md"
                className="w-full sm:w-auto text-white border border-white/25 hover:bg-white/10"
              >
                <span>{content.closingCtaSecondary}</span>
              </Button>
            </div>
          </div>
        </section>
      </Container>
    </div>
  );
}
