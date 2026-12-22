'use client';

import React, { useState, useEffect, useId } from 'react';
import { Locale, getFormTranslations } from '@/lib/i18n';
import Button from './Button';

interface SpecSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName: string;
  productSlug: string;
  pdfUrl?: string;
  lang: Locale;
}

export default function SpecSheetModal({
  isOpen,
  onClose,
  productName,
  productSlug,
  pdfUrl,
  lang,
}: SpecSheetModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    website: '',
  });
  const [loading, setLoading] = useState(false);
  const [downloadReady, setDownloadReady] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const baseId = useId();

  const t = getFormTranslations(lang);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      await fetch('/api/quote', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name || 'B2B Lead',
          company: formData.company,
          email: formData.email,
          phone: 'N/A (Direct Spec Download)',
          purpose: 'spec_download',
          purposeLabel: `TDS Download: ${productName}`,
          category: 'spec-sheet',
          productSlug,
          details: `Downloaded Technical Specification (TDS) for ${productName} (${productSlug})`,
          website: formData.website,
          lang,
        }),
      });

      setDownloadReady(true);
      if (pdfUrl) {
        window.open(pdfUrl, '_blank', 'noopener,noreferrer');
      }
    } catch {
      if (pdfUrl) {
        window.open(pdfUrl, '_blank', 'noopener,noreferrer');
      }
      setDownloadReady(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary-950/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`${baseId}-title`}
    >
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-card border border-surface-border p-6 sm:p-8 z-10">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center text-neutral-500 hover:text-primary-850 rounded-lg hover:bg-surface-tint transition-colors"
          aria-label="Close"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {downloadReady ? (
          <div className="text-center py-3 space-y-4">
            <div className="w-12 h-12 bg-primary-50 text-primary-leaf rounded-xl flex items-center justify-center mx-auto border border-primary-100">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 id={`${baseId}-title`} className="text-lg font-bold text-primary-850">
                {t.successTitle}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 mt-2 max-w-md mx-auto leading-relaxed">
                {t.successDesc}
              </p>
            </div>
            <div className="pt-2">
              <Button onClick={onClose} variant="pill" size="md">
                {lang === 'vi' ? 'Đóng' : lang === 'zh' ? '关闭' : 'Close'}
              </Button>
            </div>
          </div>
        ) : (
          <div>
            <h3 id={`${baseId}-title`} className="text-base sm:text-lg font-bold text-primary-850 pr-8 mb-1">
              {t.specModalTitle}
            </h3>
            <span className="text-xs text-primary-leaf font-semibold block mb-3">
              {productName}
            </span>
            <p className="text-xs sm:text-sm text-neutral-600 mb-5 leading-relaxed text-justify">
              {t.specModalSubtitle}
            </p>

            {errorMsg && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <input
                type="text"
                name="website"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div>
                <label htmlFor={`${baseId}-email`} className="block text-xs font-bold text-primary-850 mb-1">
                  {t.emailLabel}
                </label>
                <input
                  id={`${baseId}-email`}
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder={t.emailPlaceholder}
                  className="w-full min-h-[42px] px-3.5 py-2 text-sm rounded-lg border border-surface-border text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-leaf/30 focus:border-primary-leaf bg-white"
                />
              </div>

              <div>
                <label htmlFor={`${baseId}-company`} className="block text-xs font-bold text-primary-850 mb-1">
                  {t.companyLabel}
                </label>
                <input
                  id={`${baseId}-company`}
                  type="text"
                  required
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  placeholder={t.companyPlaceholder}
                  className="w-full min-h-[42px] px-3.5 py-2 text-sm rounded-lg border border-surface-border text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-leaf/30 focus:border-primary-leaf bg-white"
                />
              </div>

              <div>
                <label htmlFor={`${baseId}-name`} className="block text-xs font-bold text-primary-850 mb-1">
                  {t.nameLabel.replace(' *', '')}
                </label>
                <input
                  id={`${baseId}-name`}
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={t.namePlaceholder}
                  className="w-full min-h-[42px] px-3.5 py-2 text-sm rounded-lg border border-surface-border text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-leaf/30 focus:border-primary-leaf bg-white"
                />
              </div>

              <div className="pt-2">
                <Button type="submit" variant="amber" size="md" fullWidth disabled={loading}>
                  <span>{t.specModalDownloadBtn}</span>
                </Button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
