'use client';

import React, { useState, useEffect, useId } from 'react';
import Link from 'next/link';
import {
  Locale,
  getFormTranslations,
  getSampleModalTranslations,
} from '@/lib/i18n';
import {
  SelectableProductItem,
  mapSampleCategoryToFormCategory,
  formatSelectedProductsSummary,
  FormCategoryKey,
} from '@/lib/sample-catalog';
import Button from './Button';
import SampleProductPicker from './SampleProductPicker';
import { LabFlaskIcon } from './icons/B2bIcons';

interface SampleRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProduct: SelectableProductItem | null;
  availableProducts: SelectableProductItem[];
  lang: Locale;
}

export default function SampleRequestModal({
  isOpen,
  onClose,
  initialProduct,
  availableProducts,
  lang,
}: SampleRequestModalProps) {
  const baseId = useId();
  const t = getFormTranslations(lang);
  const s = getSampleModalTranslations(lang);

  const [selectedProducts, setSelectedProducts] = useState<
    SelectableProductItem[]
  >([]);
  const [sampleWeight, setSampleWeight] = useState('100g');
  const [contact, setContact] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    notes: '',
    website: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setSubmitted(false);
    setErrorMsg(null);
    if (initialProduct) {
      setSelectedProducts([initialProduct]);
    } else if (availableProducts.length > 0) {
      setSelectedProducts([availableProducts[0]]);
    } else {
      setSelectedProducts([]);
    }
  }, [isOpen, initialProduct, availableProducts]);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const categoryLabels: Record<FormCategoryKey, string> = {
    'fruit-powder': t.catPowder,
    'dried-fruits': t.catDried,
    'frozen-fruits': t.catFrozen,
    puree: t.catPuree,
    multiple: t.catMultiple,
  };

  const handleAddProduct = (item: SelectableProductItem) => {
    setSelectedProducts((prev) =>
      prev.some((p) => p.slug === item.slug) ? prev : [...prev, item],
    );
  };

  const handleRemoveProduct = (slug: string) => {
    setSelectedProducts((prev) =>
      prev.length > 1 ? prev.filter((p) => p.slug !== slug) : prev,
    );
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setContact((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedProducts.length === 0) return;

    setLoading(true);
    setErrorMsg(null);

    const resolvedCategory = mapSampleCategoryToFormCategory(
      selectedProducts.map((p) => p.category),
    );

    const detailsParts = [
      formatSelectedProductsSummary(selectedProducts, lang),
      `[Sample Weight]: ${sampleWeight}`,
      contact.notes.trim() ? `[Notes]: ${contact.notes.trim()}` : '',
    ].filter(Boolean);

    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: contact.name,
          company: contact.company,
          email: contact.email,
          phone: contact.phone,
          purpose: 'sample',
          purposeLabel: t.purposeSample,
          category: resolvedCategory,
          categoryLabel: categoryLabels[resolvedCategory],
          volume: 'trial',
          volumeLabel: `Sample Kit: ${sampleWeight} (${selectedProducts.length} SKU)`,
          productSlug: selectedProducts.map((p) => p.slug).join(', '),
          details: detailsParts.join('\n'),
          website: contact.website,
          lang,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Error submitting sample request.');
      }

      setSubmitted(true);
      setContact((prev) => ({ ...prev, notes: '', website: '' }));
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Error submitting sample request.',
      );
    } finally {
      setLoading(false);
    }
  };

  const primarySlug = selectedProducts[0]?.slug || '';
  const fullQuoteHref = primarySlug
    ? `/${lang}/contact?product=${encodeURIComponent(primarySlug)}&type=quote`
    : `/${lang}/contact?type=quote`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-primary-950/50 backdrop-blur-sm transition-opacity duration-200 motion-reduce:transition-none"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`${baseId}-title`}
    >
      <div
        className="absolute inset-0"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-xl max-h-[92vh] overflow-y-auto no-scrollbar bg-white rounded-2xl shadow-card border border-surface-border p-5 sm:p-6">
        <button
          type="button"
          onClick={onClose}
          aria-label={s.closeBtn}
          className="absolute top-3.5 right-3.5 w-10 h-10 flex items-center justify-center text-neutral-500 hover:text-primary-850 rounded-lg hover:bg-surface-tint transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-leaf cursor-pointer"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {submitted ? (
          <div className="py-5 text-center space-y-4">
            <div className="w-12 h-12 bg-primary-50 text-primary-leaf rounded-xl border border-primary-100 flex items-center justify-center mx-auto">
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>

            <div className="space-y-2">
              <h3
                id={`${baseId}-title`}
                className="text-lg sm:text-xl font-bold text-primary-850"
              >
                {t.successTitle}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 max-w-md mx-auto leading-relaxed">
                {t.successDesc}
              </p>
            </div>

            {selectedProducts.length > 0 && (
              <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
                {selectedProducts.map((item) => (
                  <span
                    key={item.slug}
                    className="px-2.5 py-1 rounded-md bg-surface-tint border border-surface-border text-xs font-semibold text-primary-850"
                  >
                    {item.name}
                  </span>
                ))}
              </div>
            )}

            <div className="pt-2">
              <Button onClick={onClose} variant="pill" size="md">
                <span>{s.closeBtn}</span>
              </Button>
            </div>
          </div>
        ) : (
          <div>
            <div className="pr-9 mb-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-leaf mb-1.5">
                <LabFlaskIcon className="w-4 h-4 shrink-0" />
                <span>{s.badge}</span>
              </div>
              <h2
                id={`${baseId}-title`}
                className="text-lg sm:text-xl font-bold text-primary-850 tracking-tight leading-snug"
              >
                {s.title}
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 mt-1 leading-relaxed text-justify">
                {s.subtitle}
              </p>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs sm:text-sm font-medium"
              >
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <input
                type="text"
                name="website"
                value={contact.website}
                onChange={handleChange}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              {/* Selected Product(s) + Quick Add Picker */}
              <SampleProductPicker
                lang={lang}
                selectedProducts={selectedProducts}
                availableProducts={availableProducts}
                onAdd={handleAddProduct}
                onRemove={handleRemoveProduct}
                allowEmpty={false}
                label={s.selectedLabel}
              />

              {/* Sample Volume Selector (No confidential documents section) */}
              <div>
                <label
                  htmlFor={`${baseId}-weight`}
                  className="block text-xs font-bold text-primary-850 mb-1"
                >
                  {s.sampleWeightLabel}
                </label>
                <select
                  id={`${baseId}-weight`}
                  value={sampleWeight}
                  onChange={(e) => setSampleWeight(e.target.value)}
                  className="w-full min-h-[42px] px-3.5 py-2 text-xs sm:text-sm bg-white rounded-xl border border-surface-border text-neutral-800 focus:outline-none focus:ring-2 focus:ring-primary-leaf/30 focus:border-primary-leaf"
                >
                  <option value="100g">{s.weight100g}</option>
                  <option value="500g">{s.weight500g}</option>
                  <option value="1kg-2kg">{s.weight1kg}</option>
                  <option value="custom">{s.weightCustom}</option>
                </select>
              </div>

              {/* Contact Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor={`${baseId}-name`}
                    className="block text-xs font-bold text-primary-850 mb-1"
                  >
                    {t.nameLabel}
                  </label>
                  <input
                    id={`${baseId}-name`}
                    type="text"
                    name="name"
                    required
                    value={contact.name}
                    onChange={handleChange}
                    placeholder={t.namePlaceholder}
                    className="w-full min-h-[42px] px-3.5 py-2 text-xs sm:text-sm bg-white rounded-xl border border-surface-border text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-leaf/30 focus:border-primary-leaf"
                  />
                </div>

                <div>
                  <label
                    htmlFor={`${baseId}-company`}
                    className="block text-xs font-bold text-primary-850 mb-1"
                  >
                    {t.companyLabel}
                  </label>
                  <input
                    id={`${baseId}-company`}
                    type="text"
                    name="company"
                    required
                    value={contact.company}
                    onChange={handleChange}
                    placeholder={t.companyPlaceholder}
                    className="w-full min-h-[42px] px-3.5 py-2 text-xs sm:text-sm bg-white rounded-xl border border-surface-border text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-leaf/30 focus:border-primary-leaf"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor={`${baseId}-email`}
                    className="block text-xs font-bold text-primary-850 mb-1"
                  >
                    {t.emailLabel}
                  </label>
                  <input
                    id={`${baseId}-email`}
                    type="email"
                    name="email"
                    required
                    value={contact.email}
                    onChange={handleChange}
                    placeholder={t.emailPlaceholder}
                    className="w-full min-h-[42px] px-3.5 py-2 text-xs sm:text-sm bg-white rounded-xl border border-surface-border text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-leaf/30 focus:border-primary-leaf"
                  />
                </div>

                <div>
                  <label
                    htmlFor={`${baseId}-phone`}
                    className="block text-xs font-bold text-primary-850 mb-1"
                  >
                    {t.phoneLabel}
                  </label>
                  <input
                    id={`${baseId}-phone`}
                    type="tel"
                    name="phone"
                    required
                    value={contact.phone}
                    onChange={handleChange}
                    placeholder={t.phonePlaceholder}
                    className="w-full min-h-[42px] px-3.5 py-2 text-xs sm:text-sm bg-white rounded-xl border border-surface-border text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-leaf/30 focus:border-primary-leaf"
                  />
                </div>
              </div>

              {/* Optional Notes */}
              <div>
                <label
                  htmlFor={`${baseId}-notes`}
                  className="block text-xs font-bold text-primary-850 mb-1"
                >
                  {s.notesLabel}
                </label>
                <textarea
                  id={`${baseId}-notes`}
                  name="notes"
                  rows={2}
                  value={contact.notes}
                  onChange={handleChange}
                  placeholder={s.notesPlaceholder}
                  className="w-full px-3.5 py-2 text-xs sm:text-sm bg-white rounded-xl border border-surface-border text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-leaf/30 focus:border-primary-leaf"
                />
              </div>

              <div className="pt-1">
                <Button
                  type="submit"
                  variant="amber"
                  size="lg"
                  fullWidth
                  disabled={loading || selectedProducts.length === 0}
                >
                  {loading ? (
                    <span className="inline-flex items-center gap-2">
                      <svg
                        className="animate-spin w-4 h-4 text-primary-950"
                        fill="none"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      <span>{s.submittingText}</span>
                    </span>
                  ) : (
                    <span>{s.submitSampleBtn}</span>
                  )}
                </Button>
              </div>

              <div className="pt-2 border-t border-surface-border text-center text-xs text-neutral-600">
                <span>{s.fullQuotePrompt} </span>
                <Link
                  href={fullQuoteHref}
                  onClick={onClose}
                  className="font-semibold text-primary-leaf hover:text-primary-850 underline"
                >
                  {s.fullQuoteLink}
                </Link>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
