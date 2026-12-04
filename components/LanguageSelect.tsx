'use client';

import React, { useState, useRef, useEffect, useId } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Locale, locales, languageNames } from '@/lib/i18n';

interface LanguageSelectProps {
  currentLang: Locale;
  className?: string;
}

function FlagVietnam() {
  return (
    <svg className="w-5 h-3.5 rounded-sm border border-black/10 shrink-0" viewBox="0 0 30 20" fill="none" aria-hidden="true">
      <rect width="30" height="20" fill="#DA251D" />
      <polygon
        points="15,4 17.35,11.23 23.56,6.76 19.72,13.24 22.07,20.47 15,16 7.93,20.47 10.28,13.24 6.44,6.76 12.65,11.23"
        fill="#FFFF00"
        transform="scale(0.7) translate(6.4, 2)"
      />
    </svg>
  );
}

function FlagEnglish({ clipId }: { clipId: string }) {
  return (
    <svg className="w-5 h-3.5 rounded-sm border border-black/10 shrink-0" viewBox="0 0 60 30" fill="none" aria-hidden="true">
      <clipPath id={clipId}>
        <rect width="60" height="30" />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <rect width="60" height="30" fill="#012169" />
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#FFF" strokeWidth="6" />
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="4" />
        <path d="M30,0 v30 M0,15 h60" stroke="#FFF" strokeWidth="10" />
        <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
      </g>
    </svg>
  );
}

function FlagChina() {
  return (
    <svg className="w-5 h-3.5 rounded-sm border border-black/10 shrink-0" viewBox="0 0 30 20" fill="none" aria-hidden="true">
      <rect width="30" height="20" fill="#DE2910" />
      <polygon points="5,2 6.5,6.5 2,3.8 8,3.8 3.5,6.5" fill="#FFDE00" transform="scale(0.8) translate(1,1)" />
      <circle cx="10" cy="3" r="0.7" fill="#FFDE00" />
      <circle cx="12" cy="5" r="0.7" fill="#FFDE00" />
      <circle cx="12" cy="8" r="0.7" fill="#FFDE00" />
      <circle cx="10" cy="10" r="0.7" fill="#FFDE00" />
    </svg>
  );
}

const dropdownTitles: Record<Locale, string> = {
  vi: 'Chọn ngôn ngữ',
  en: 'Select Language',
  zh: '选择语言',
};

export default function LanguageSelect({
  currentLang,
  className = '',
}: LanguageSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();
  const baseClipId = useId();

  const renderFlag = (lang: Locale, suffix: string) => {
    if (lang === 'vi') return <FlagVietnam />;
    if (lang === 'zh') return <FlagChina />;
    return <FlagEnglish clipId={`${baseClipId}-${suffix}`} />;
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const switchLanguage = (targetLang: Locale) => {
    setIsOpen(false);
    if (typeof document !== 'undefined') {
      document.cookie = `NEXT_LOCALE=${targetLang}; path=/; max-age=31536000; SameSite=Lax`;
    }

    const search = typeof window !== 'undefined' ? window.location.search : '';
    const hash = typeof window !== 'undefined' ? window.location.hash : '';

    if (!pathname) {
      router.push(`/${targetLang}${search}${hash}`);
      return;
    }

    const segments = pathname.split('/');
    let nextPath = `/${targetLang}${pathname}`;
    if (segments.length > 1 && locales.includes(segments[1] as Locale)) {
      segments[1] = targetLang;
      nextPath = segments.join('/') || `/${targetLang}`;
    }

    router.push(`${nextPath}${search}${hash}`);
  };

  return (
    <div className={`relative inline-block text-left ${className}`} ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[40px] px-3 py-1.5 bg-white hover:bg-surface-tint text-neutral-800 rounded-lg border border-surface-border shadow-sm hover:border-primary-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-leaf shrink-0"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={`${dropdownTitles[currentLang]}: ${languageNames[currentLang]}`}
        title={languageNames[currentLang]}
      >
        {renderFlag(currentLang, 'trigger')}
        <span className="text-xs font-semibold text-primary-850">
          {languageNames[currentLang]}
        </span>
        <svg
          className={`w-3.5 h-3.5 text-neutral-500 transition-transform duration-150 ${
            isOpen ? 'rotate-180' : ''
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-1.5 w-48 bg-white rounded-xl shadow-lg border border-surface-border py-1.5 z-50">
          <div className="px-3 py-1.5 text-[11px] font-semibold text-neutral-500 border-b border-surface-border/70">
            {dropdownTitles[currentLang]}
          </div>
          <div role="listbox">
            {locales.map((l) => {
              const active = currentLang === l;
              return (
                <button
                  key={l}
                  type="button"
                  onClick={() => switchLanguage(l)}
                  className={`w-full flex items-center justify-between min-h-[44px] sm:min-h-[40px] px-3 py-2 text-xs transition-colors text-left ${
                    active
                      ? 'bg-primary-50 text-primary-850 font-bold'
                      : 'text-neutral-700 hover:bg-surface-tint font-medium'
                  }`}
                  role="option"
                  aria-selected={active}
                >
                  <span className="flex items-center gap-2.5">
                    {renderFlag(l, `opt-${l}`)}
                    <span>{languageNames[l]}</span>
                  </span>
                  <span className="text-[11px] font-semibold text-neutral-500 uppercase">
                    {l}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
