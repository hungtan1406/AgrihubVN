'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Locale, Dictionary } from '@/lib/i18n';
import Container from './Container';
import Button from './Button';
import LanguageSelect from './LanguageSelect';
import logoClean from '@/public/images/logo-clean.png';

interface HeaderProps {
  lang: Locale;
  dict: Dictionary;
}

export default function Header({ lang, dict }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: `/${lang}`, label: dict.nav.home },
    { href: `/${lang}/about-us`, label: dict.nav.aboutUs },
    { href: `/${lang}/products`, label: dict.nav.products },
    { href: `/${lang}/news`, label: dict.nav.news },
    { href: `/${lang}/contact`, label: dict.nav.contact },
  ];

  const isActive = (href: string) => {
    if (href === `/${lang}` && pathname === `/${lang}`) return true;
    if (href !== `/${lang}` && pathname?.startsWith(href)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-surface-border">
      <Container className="flex items-center justify-between h-20">
        <Link
          href={`/${lang}`}
          className="flex items-center shrink-0 py-1 hover:opacity-90 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-leaf rounded-md"
          title={dict.common.brandName}
        >
          <Image
            src={logoClean}
            alt={dict.common.brandName}
            width={84}
            height={61}
            loading="eager"
            className="h-12 sm:h-14 w-auto object-contain"
          />
        </Link>

        <nav
          aria-label={dict.nav.primaryNavLabel}
          className="hidden lg:flex items-center gap-1 xl:gap-2"
        >
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3.5 py-2 text-sm transition-colors whitespace-nowrap rounded-md ${
                  active
                    ? 'text-primary-850 font-bold'
                    : 'text-neutral-700 font-medium hover:text-primary-leaf hover:bg-surface-tint'
                }`}
              >
                <span>{link.label}</span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-3.5 right-3.5 h-0.5 bg-primary-leaf rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <LanguageSelect currentLang={lang} />

          <Button
            href={`/${lang}/contact`}
            variant="amber"
            size="sm"
            className="hidden lg:inline-flex shrink-0"
          >
            <span>{dict.nav.requestQuoteBtn}</span>
          </Button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={dict.nav.toggleMenuLabel}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-primary-850 bg-primary-50 hover:bg-primary-100 rounded-lg border border-primary-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-leaf transition-colors shrink-0"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </Container>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-surface-border shadow-lg">
          <Container className="py-4 space-y-3">
            <nav
              aria-label={dict.nav.mobileNavLabel}
              className="flex flex-col space-y-1"
            >
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-3.5 py-2.5 min-h-[44px] flex items-center text-sm rounded-lg transition-colors ${
                      active
                        ? 'bg-primary-50 text-primary-850 font-bold'
                        : 'text-neutral-700 font-medium hover:bg-surface-tint'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="pt-2 border-t border-surface-border">
              <Button
                href={`/${lang}/contact`}
                variant="amber"
                size="md"
                fullWidth
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>{dict.nav.requestQuoteBtn}</span>
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
