import React from 'react';
import type { Metadata } from 'next';
import {
  Locale,
  getDictionary,
  isValidLocale,
  defaultLocale,
  getContactPageContent,
  getIngredients,
} from '@/lib/i18n';
import { buildPageMetadata } from '@/lib/seo';
import { getProducts } from '@/lib/wordpress';
import { buildSelectableProducts } from '@/lib/sample-catalog';
import Container from '@/components/Container';
import SectionTitle from '@/components/SectionTitle';
import ContactForm from '@/components/ContactForm';
import {
  FactoryPlantIcon,
  HeadquartersIcon,
  ShieldCheckIcon,
} from '@/components/icons/B2bIcons';

interface PageProps {
  params: Promise<{ lang: string }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const currentLang: Locale = isValidLocale(lang) ? lang : defaultLocale;
  const dict = await getDictionary(currentLang);

  return buildPageMetadata({
    lang: currentLang,
    path: '/contact',
    title: dict.pages.contact.title,
    description: dict.pages.contact.subtitle,
  });
}

export default async function ContactPage({ params, searchParams }: PageProps) {
  const { lang } = await params;
  const resolvedSearchParams = searchParams ? await searchParams : {};
  const currentLang: Locale = isValidLocale(lang) ? lang : defaultLocale;
  const [dict, allProducts] = await Promise.all([
    getDictionary(currentLang),
    getProducts(currentLang),
  ]);
  const content = getContactPageContent(currentLang);
  const catalogProducts = buildSelectableProducts(
    allProducts,
    getIngredients(currentLang),
    currentLang,
  );

  return (
    <div className="py-10 sm:py-14 bg-white">
      <Container>
        <div className="pb-6 mb-8 border-b border-surface-border">
          <SectionTitle
            as="h1"
            badge={
              currentLang === 'vi'
                ? 'Liên hệ & Báo giá'
                : currentLang === 'zh'
                  ? '商务咨询'
                  : 'B2B Inquiry'
            }
            title={dict.pages.contact.title}
            subtitle={dict.pages.contact.subtitle}
            className="mb-0"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Contact Details & SLA Column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-xl border border-surface-border">
              <h2 className="text-base font-bold text-primary-850 mb-4 pb-3 border-b border-surface-border">
                {content.channelTitle}
              </h2>
              <div className="space-y-4 text-xs sm:text-sm text-neutral-700">
                <div className="flex items-start gap-3">
                  <span className="w-8 h-8 rounded-lg bg-surface-tint border border-surface-border flex items-center justify-center shrink-0 text-primary-leaf">
                    <HeadquartersIcon className="w-4 h-4" />
                  </span>
                  <div>
                    <strong className="block text-primary-850 font-bold mb-0.5">
                      {content.addressTitle}
                    </strong>
                    <p className="text-neutral-600 leading-relaxed">
                      {content.addressVal}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="w-8 h-8 rounded-lg bg-surface-tint border border-surface-border flex items-center justify-center shrink-0 text-primary-leaf">
                    <FactoryPlantIcon className="w-4 h-4" />
                  </span>
                  <div>
                    <strong className="block text-primary-850 font-bold mb-0.5">
                      {content.factoryTitle}
                    </strong>
                    <p className="text-neutral-600 leading-relaxed">
                      {content.factoryVal}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="w-8 h-8 rounded-lg bg-surface-tint border border-surface-border flex items-center justify-center shrink-0 text-primary-leaf">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </span>
                  <div>
                    <strong className="block text-primary-850 font-bold mb-0.5">
                      {content.phoneTitle}
                    </strong>
                    <a
                      href={`tel:${content.phoneVal.replace(/[^0-9+]/g, '')}`}
                      className="text-primary-leaf hover:underline font-bold tabular-nums"
                    >
                      {content.phoneVal}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="w-8 h-8 rounded-lg bg-surface-tint border border-surface-border flex items-center justify-center shrink-0 text-primary-leaf">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </span>
                  <div>
                    <strong className="block text-primary-850 font-bold mb-0.5">
                      {content.emailTitle}
                    </strong>
                    <a
                      href={`mailto:${content.emailVal}`}
                      className="text-primary-leaf hover:underline font-bold break-all"
                    >
                      {content.emailVal}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Clean Architectural B2B Service SLA Card */}
            <div className="bg-surface-tint p-6 rounded-xl border border-surface-border">
              <div className="flex items-center gap-2 mb-3 pb-3 border-b border-surface-border">
                <ShieldCheckIcon className="w-4 h-4 text-primary-leaf shrink-0" />
                <h3 className="font-bold text-sm text-primary-850">
                  {content.commitmentTitle}
                </h3>
              </div>
              <div className="space-y-2 text-xs text-neutral-700 leading-relaxed">
                <p>{content.commitment1.replace(/^•\s*/, '')}</p>
                <p>{content.commitment2.replace(/^•\s*/, '')}</p>
                <p>{content.commitment3.replace(/^•\s*/, '')}</p>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-8">
            <div className="bg-surface-tint/50 p-6 sm:p-8 rounded-xl border border-surface-border">
              <ContactForm
                lang={currentLang}
                dict={dict}
                catalogProducts={catalogProducts}
                initialProduct={
                  typeof resolvedSearchParams.product === 'string'
                    ? resolvedSearchParams.product
                    : undefined
                }
                initialType={
                  typeof resolvedSearchParams.type === 'string'
                    ? resolvedSearchParams.type
                    : undefined
                }
              />
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
