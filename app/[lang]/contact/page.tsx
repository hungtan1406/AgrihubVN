import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import {
  Locale,
  getDictionary,
  isValidLocale,
  defaultLocale,
  getContactPageContent,
  getIngredients,
} from '@/lib/i18n';
import { COMPANY_CONFIG } from '@/lib/config/company';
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
        <div className="mb-8">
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
                    <p className="text-neutral-600 leading-relaxed text-justify">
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
                    <p className="text-neutral-600 leading-relaxed text-justify">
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
                      href={COMPANY_CONFIG.phoneHref}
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
                      href={COMPANY_CONFIG.emailHref}
                      className="text-primary-leaf hover:underline font-bold break-all"
                    >
                      {content.emailVal}
                    </a>
                  </div>
                </div>

                {(COMPANY_CONFIG.socials.zalo || COMPANY_CONFIG.socials.whatsapp) && (
                  <div className="pt-3 border-t border-surface-border">
                    <strong className="block text-primary-850 font-bold mb-2.5">
                      {content.directChatTitle}
                    </strong>
                    <div className="flex flex-wrap gap-2">
                      {COMPANY_CONFIG.socials.zalo && (
                        <a
                          href={COMPANY_CONFIG.socials.zalo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-primary-leaf/30 bg-surface-tint text-primary-900 hover:bg-primary-leaf hover:text-white hover:border-primary-leaf text-xs font-bold transition-colors min-h-[40px]"
                        >
                          <svg className="w-4 h-4 shrink-0" viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M24 4C12.4 4 3 12.6 3 23.2c0 5.6 2.6 10.6 6.8 14.1-.4 2.3-1.6 5.1-3.3 6.9-.4.4-.1 1.1.5 1.1 3.7-.1 7.3-1.5 10.3-3.9 2.1.6 4.4 1 6.7 1 11.6 0 21-8.6 21-19.2S35.6 4 24 4ZM7.2 17h9v2.4l-5.6 8h5.8V30H7v-2.4l5.7-8H7.2V17Zm17.1 3.5h2.5V30h-2.5v-1c-.7.8-1.6 1.2-2.7 1.2-2.2 0-3.9-2.1-3.9-4.9s1.7-5 3.9-5c1.1 0 2 .4 2.7 1.2v-1Zm-2.3 2.4a2.1 2.4 0 1 0 0 4.8 2.1 2.4 0 0 0 0-4.8Zm6.5-6.1h2.6V30h-2.6V16.8Zm8.5 3.5c2.6 0 4.6 2.2 4.6 5s-2 4.9-4.6 4.9-4.6-2.2-4.6-4.9 2-5 4.6-5Zm0 2.6a2 2.4 0 1 0 0 4.8 2 2.4 0 0 0 0-4.8Z"
                            />
                          </svg>
                          <span>{content.zaloLabel}</span>
                        </a>
                      )}
                      {COMPANY_CONFIG.socials.whatsapp && (
                        <a
                          href={COMPANY_CONFIG.socials.whatsapp}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-primary-leaf/30 bg-surface-tint text-primary-900 hover:bg-primary-leaf hover:text-white hover:border-primary-leaf text-xs font-bold transition-colors min-h-[40px]"
                        >
                          <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23Z" />
                            <path d="M16.56 13.99c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.17-.48-.29Z" />
                          </svg>
                          <span>{content.whatsappLabel}</span>
                        </a>
                      )}
                    </div>
                  </div>
                )}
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
              <div className="space-y-2 text-xs text-neutral-700 leading-relaxed text-justify">
                <p>{content.commitment1.replace(/^•\s*/, '')}</p>
                <p>{content.commitment2.replace(/^•\s*/, '')}</p>
                <p>{content.commitment3.replace(/^•\s*/, '')}</p>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-8">
            <div className="bg-surface-tint/50 p-6 sm:p-8 rounded-xl border border-surface-border">
              <Suspense fallback={<div className="min-h-[420px]" aria-hidden="true" />}>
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
              </Suspense>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
