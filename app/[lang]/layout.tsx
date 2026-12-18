import React from 'react';
import type { Metadata } from 'next';
import { Locale, getDictionary, isValidLocale, defaultLocale, locales } from '@/lib/i18n';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import DocumentLangSync from '@/components/DocumentLangSync';
import FloatingContactButtons from '@/components/FloatingContactButtons';

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

interface LangLayoutProps {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const currentLang: Locale = isValidLocale(lang) ? lang : defaultLocale;
  const dict = await getDictionary(currentLang);

  return {
    title: {
      default: `${dict.pages.home.title} | ${dict.common.brandName}`,
      template: `%s | ${dict.common.brandName}`,
    },
  };
}

export default async function LangLayout({ children, params }: LangLayoutProps) {
  const { lang } = await params;
  const currentLang: Locale = isValidLocale(lang) ? lang : defaultLocale;
  const dict = await getDictionary(currentLang);

  return (
    <>
      <DocumentLangSync lang={currentLang} />
      <div className="flex flex-col min-h-screen">
        <Header lang={currentLang} dict={dict} />
        <main className="flex-1">{children}</main>
        <Footer lang={currentLang} dict={dict} />
        <FloatingContactButtons lang={currentLang} />
      </div>
    </>
  );
}
