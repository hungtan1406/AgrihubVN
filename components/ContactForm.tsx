'use client';

import React, { useState, useId, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Dictionary,
  Locale,
  getFormTranslations,
  getSampleModalTranslations,
} from '@/lib/i18n';
import {
  SelectableProductItem,
  mapSampleCategoryToFormCategory,
  formatSelectedProductsSummary,
  normalizeSampleCategory,
} from '@/lib/sample-catalog';
import Button from './Button';
import SampleProductPicker from './SampleProductPicker';
import { ChevronDownIcon } from './icons/B2bIcons';

interface ContactFormProps {
  dict: Dictionary;
  lang?: Locale;
  initialProduct?: string;
  initialType?: string;
  catalogProducts?: SelectableProductItem[];
}

function resolveInitialPurpose(initialType?: string): string {
  switch (initialType) {
    case 'sample':
      return 'sample';
    case 'oem':
      return 'oem';
    case 'consult':
    case 'consultation':
      return 'consultation';
    case 'export':
      return 'export';
    case 'distributor':
      return 'distributor';
    case 'quote':
    default:
      return 'quote';
  }
}

function resolveInitialProducts(
  initialProduct: string | undefined,
  catalogProducts: SelectableProductItem[],
): SelectableProductItem[] {
  if (!initialProduct) return [];
  const slugs = initialProduct
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const items: SelectableProductItem[] = [];
  for (const slug of slugs) {
    const found = catalogProducts.find((p) => p.slug === slug);
    if (found) {
      if (!items.some((i) => i.slug === found.slug)) {
        items.push(found);
      }
    } else if (!items.some((i) => i.slug === slug)) {
      items.push({
        slug,
        name: slug.replace(/-/g, ' '),
        category: normalizeSampleCategory(slug),
        categoryName: '',
      });
    }
  }
  return items;
}

export default function ContactForm({
  lang = 'vi',
  initialProduct,
  initialType,
  catalogProducts = [],
}: ContactFormProps) {
  const baseId = useId();
  const searchParams = useSearchParams();
  const t = getFormTranslations(lang);
  const s = getSampleModalTranslations(lang);

  const effectiveType = initialType || searchParams?.get('type') || undefined;
  const effectiveProduct =
    initialProduct || searchParams?.get('product') || undefined;

  const initialSelected = useMemo(
    () => resolveInitialProducts(effectiveProduct, catalogProducts),
    [effectiveProduct, catalogProducts],
  );

  const [selectedProducts, setSelectedProducts] =
    useState<SelectableProductItem[]>(initialSelected);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showB2bSpecs, setShowB2bSpecs] = useState(
    Boolean(effectiveProduct || effectiveType === 'export'),
  );

  const initialPurpose = resolveInitialPurpose(effectiveType);
  const initialCategory =
    initialSelected.length > 0
      ? mapSampleCategoryToFormCategory(initialSelected.map((p) => p.category))
      : 'fruit-powder';

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    purpose: initialPurpose,
    category: initialCategory,
    volume: '',
    packaging: '',
    incoterm: '',
    destination: '',
    sampleWeight: '100g',
    carrierAccount: '',
    details: '',
    website: '',
  });

  useEffect(() => {
    if (effectiveType) {
      setFormData((prev) => ({
        ...prev,
        purpose: resolveInitialPurpose(effectiveType),
      }));
    }
  }, [effectiveType]);

  useEffect(() => {
    setSelectedProducts(initialSelected);
    if (initialSelected.length > 0) {
      setFormData((prev) => ({
        ...prev,
        category: mapSampleCategoryToFormCategory(
          initialSelected.map((p) => p.category),
        ),
      }));
    }
  }, [initialSelected]);

  const isSample = formData.purpose === 'sample';

  const purposeLabels: Record<string, string> = {
    quote: t.purposeQuote,
    sample: t.purposeSample,
    oem: t.purposeOem,
    consultation: t.purposeConsultation,
    export: t.purposeExport,
    distributor: t.purposeDistributor,
  };

  const intentButtons = [
    { value: 'quote', label: t.intentTabs.quote },
    { value: 'sample', label: t.intentTabs.sample },
    { value: 'oem', label: t.intentTabs.oem },
    { value: 'consultation', label: t.intentTabs.consultation },
  ] as const;

  const categoryLabels: Record<string, string> = {
    'fruit-powder': t.catPowder,
    'dried-fruits': t.catDried,
    'frozen-fruits': t.catFrozen,
    puree: t.catPuree,
    multiple: t.catMultiple,
  };

  const volumeLabels: Record<string, string> = {
    trial: t.volumeTrial,
    pallet: t.volumePallet,
    fcl: t.volumeFcl,
    contract: t.volumeContract,
  };

  const packagingLabels: Record<string, string> = {
    drum: t.packagingDrum,
    carton: t.packagingCarton,
    retail: t.packagingRetail,
    custom: t.packagingCustom,
  };

  const incotermLabels: Record<string, string> = {
    fob: t.incotermFob,
    cif: t.incotermCif,
    exw: t.incotermExw,
  };

  const handleAddProduct = (item: SelectableProductItem) => {
    setSelectedProducts((prev) => {
      if (prev.some((p) => p.slug === item.slug)) return prev;
      const next = [...prev, item];
      setFormData((f) => ({
        ...f,
        category: mapSampleCategoryToFormCategory(next.map((p) => p.category)),
      }));
      return next;
    });
  };

  const handleRemoveProduct = (slug: string) => {
    setSelectedProducts((prev) => {
      const next = prev.filter((p) => p.slug !== slug);
      if (next.length > 0) {
        setFormData((f) => ({
          ...f,
          category: mapSampleCategoryToFormCategory(
            next.map((p) => p.category),
          ),
        }));
      }
      return next;
    });
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    const consolidatedDetails = [
      selectedProducts.length > 0
        ? formatSelectedProductsSummary(selectedProducts, lang)
        : '',
      formData.purpose === 'consultation'
        ? '[Request Type: Technical Consultation]'
        : '',
      isSample ? `[Sample Weight: ${formData.sampleWeight}]` : '',
      isSample && formData.carrierAccount
        ? `[Courier Account (DHL/FedEx): ${formData.carrierAccount}]`
        : '',
      formData.details.trim(),
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          productSlug: selectedProducts.map((p) => p.slug).join(', '),
          details: consolidatedDetails,
          purposeLabel: purposeLabels[formData.purpose] || formData.purpose,
          categoryLabel: categoryLabels[formData.category] || formData.category,
          volumeLabel: isSample
            ? `Sample Kit: ${formData.sampleWeight}${
                selectedProducts.length > 0
                  ? ` (${selectedProducts.length} SKU)`
                  : ''
              }`
            : volumeLabels[formData.volume] || formData.volume,
          packagingLabel:
            packagingLabels[formData.packaging] || formData.packaging,
          incotermLabel: incotermLabels[formData.incoterm] || formData.incoterm,
          lang,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Error submitting inquiry.');
      }

      setSubmitted(true);
      setFormData({
        name: '',
        company: '',
        email: '',
        phone: '',
        purpose: 'quote',
        category: 'fruit-powder',
        volume: '',
        packaging: '',
        incoterm: '',
        destination: '',
        sampleWeight: '100g',
        carrierAccount: '',
        details: '',
        website: '',
      });
      setSelectedProducts([]);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Error submitting inquiry.',
      );
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-primary-50/70 border border-primary-100 p-6 sm:p-8 rounded-2xl text-center space-y-4">
        <div className="w-12 h-12 bg-white text-primary-leaf rounded-xl border border-primary-100 flex items-center justify-center mx-auto shadow-sm">
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.3}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <div className="text-primary-850 text-xl font-bold">{t.successTitle}</div>
        <p className="text-xs sm:text-sm text-neutral-600 max-w-md mx-auto leading-relaxed">
          {t.successDesc}
        </p>
        <div className="pt-1">
          <Button onClick={() => setSubmitted(false)} variant="pill" size="sm">
            {t.anotherBtn}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${baseId}-website`}>Website</label>
        <input
          type="text"
          id={`${baseId}-website`}
          name="website"
          value={formData.website}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs sm:text-sm font-medium flex items-center gap-2"
        >
          <svg
            className="w-4 h-4 shrink-0 text-red-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Quick Intent Selector Tabs (Quote / Sample / OEM / Consultation) */}
      <div
        role="group"
        aria-label={t.intentGroupLabel}
        className="grid grid-cols-2 sm:grid-cols-4 gap-2"
      >
        {intentButtons.map((tab) => {
          const isActive = formData.purpose === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              aria-pressed={isActive}
              onClick={() =>
                setFormData((prev) => ({ ...prev, purpose: tab.value }))
              }
              className={`min-h-[40px] px-3 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-leaf/40 ${
                isActive
                  ? 'bg-primary-900 text-white border-primary-900 shadow-sm'
                  : 'bg-white text-primary-850 border-surface-border hover:border-primary-leaf/50 hover:bg-primary-50/50'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Row 1: Name & Company */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
            value={formData.name}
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
            value={formData.company}
            onChange={handleChange}
            placeholder={t.companyPlaceholder}
            className="w-full min-h-[42px] px-3.5 py-2 text-xs sm:text-sm bg-white rounded-xl border border-surface-border text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-leaf/30 focus:border-primary-leaf"
          />
        </div>
      </div>

      {/* Row 2: Email & Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
            value={formData.email}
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
            value={formData.phone}
            onChange={handleChange}
            placeholder={t.phonePlaceholder}
            className="w-full min-h-[42px] px-3.5 py-2 text-xs sm:text-sm bg-white rounded-xl border border-surface-border text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-leaf/30 focus:border-primary-leaf"
          />
        </div>
      </div>

      {/* Row 3: Purpose & Category */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`${baseId}-purpose`}
            className="block text-xs font-bold text-primary-850 mb-1"
          >
            {t.purposeLabel}
          </label>
          <select
            id={`${baseId}-purpose`}
            name="purpose"
            value={formData.purpose}
            onChange={handleChange}
            className="w-full min-h-[42px] px-3.5 py-2 text-xs sm:text-sm bg-white rounded-xl border border-surface-border text-neutral-800 focus:outline-none focus:ring-2 focus:ring-primary-leaf/30 focus:border-primary-leaf"
          >
            <option value="quote">{t.purposeQuote}</option>
            <option value="sample">{t.purposeSample}</option>
            <option value="oem">{t.purposeOem}</option>
            <option value="consultation">{t.purposeConsultation}</option>
            <option value="export">{t.purposeExport}</option>
            <option value="distributor">{t.purposeDistributor}</option>
          </select>
        </div>

        <div>
          <label
            htmlFor={`${baseId}-category`}
            className="block text-xs font-bold text-primary-850 mb-1"
          >
            {t.categoryLabel}
          </label>
          <select
            id={`${baseId}-category`}
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full min-h-[42px] px-3.5 py-2 text-xs sm:text-sm bg-white rounded-xl border border-surface-border text-neutral-800 focus:outline-none focus:ring-2 focus:ring-primary-leaf/30 focus:border-primary-leaf"
          >
            <option value="fruit-powder">{t.catPowder}</option>
            <option value="dried-fruits">{t.catDried}</option>
            <option value="frozen-fruits">{t.catFrozen}</option>
            <option value="puree">{t.catPuree}</option>
            <option value="multiple">{t.catMultiple}</option>
          </select>
        </div>
      </div>

      {/* Row 3.5: Core Volume / Sample Weight (Always Visible) */}
      <div>
        {isSample ? (
          <div>
            <label
              htmlFor={`${baseId}-sampleWeight`}
              className="block text-xs font-bold text-primary-850 mb-1"
            >
              {s.sampleWeightLabel}
            </label>
            <select
              id={`${baseId}-sampleWeight`}
              name="sampleWeight"
              value={formData.sampleWeight}
              onChange={handleChange}
              className="w-full min-h-[42px] px-3.5 py-2 text-xs sm:text-sm bg-white rounded-xl border border-surface-border text-neutral-800 focus:outline-none focus:ring-2 focus:ring-primary-leaf/30 focus:border-primary-leaf"
            >
              <option value="100g">{s.weight100g}</option>
              <option value="500g">{s.weight500g}</option>
              <option value="1kg-2kg">{s.weight1kg}</option>
              <option value="custom">{s.weightCustom}</option>
            </select>
          </div>
        ) : (
          <div>
            <label
              htmlFor={`${baseId}-volume`}
              className="block text-xs font-bold text-primary-850 mb-1"
            >
              {t.volumeLabel}
            </label>
            <select
              id={`${baseId}-volume`}
              name="volume"
              value={formData.volume}
              onChange={handleChange}
              className="w-full min-h-[42px] px-3.5 py-2 text-xs sm:text-sm bg-white rounded-xl border border-surface-border text-neutral-800 focus:outline-none focus:ring-2 focus:ring-primary-leaf/30 focus:border-primary-leaf"
            >
              <option value="">{s.selectVolumePlaceholder}</option>
              <option value="trial">{t.volumeTrial}</option>
              <option value="pallet">{t.volumePallet}</option>
              <option value="fcl">{t.volumeFcl}</option>
              <option value="contract">{t.volumeContract}</option>
            </select>
          </div>
        )}
      </div>

      {/* Row 3.8: Selected Ingredients Card(s) & Quick Catalog Selector */}
      {(catalogProducts.length > 0 || selectedProducts.length > 0) && (
        <SampleProductPicker
          lang={lang}
          selectedProducts={selectedProducts}
          availableProducts={catalogProducts}
          onAdd={handleAddProduct}
          onRemove={handleRemoveProduct}
          allowEmpty={true}
          label={isSample ? s.selectedLabel : s.selectedFormLabel}
        />
      )}

      {/* Row 4: Expandable Optional Logistics & Export Specifications */}
      <div className="rounded-2xl border border-surface-border bg-surface-tint/80 p-4">
        <button
          type="button"
          onClick={() => setShowB2bSpecs(!showB2bSpecs)}
          aria-expanded={showB2bSpecs}
          className="w-full flex items-center justify-between text-left text-xs font-bold text-primary-850 hover:text-primary-leaf transition-colors cursor-pointer"
        >
          <span className="flex flex-wrap items-center gap-2 pr-2">
            <svg
              className="w-4 h-4 text-primary-leaf shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
              />
            </svg>
            <span>{isSample ? s.sampleSpecsToggle : s.b2bSpecsToggle}</span>
            <span className="text-[11px] font-normal text-neutral-500">
              {t.optionalBadge}
            </span>
          </span>
          <ChevronDownIcon
            className={`w-4 h-4 text-neutral-500 shrink-0 transition-transform duration-150 motion-reduce:transition-none ${
              showB2bSpecs ? 'rotate-180 text-primary-leaf' : ''
            }`}
          />
        </button>

        {showB2bSpecs && (
          <div className="mt-4 pt-3.5 border-t border-surface-border space-y-3.5">
            {isSample ? (
              <div>
                <label
                  htmlFor={`${baseId}-carrierAccount`}
                  className="block text-[11px] font-semibold text-neutral-700 mb-1"
                >
                  {s.courierLabel}
                </label>
                <input
                  id={`${baseId}-carrierAccount`}
                  type="text"
                  name="carrierAccount"
                  value={formData.carrierAccount}
                  onChange={handleChange}
                  placeholder={s.courierPlaceholder}
                  className="w-full min-h-[38px] px-3 py-2 text-xs bg-white rounded-xl border border-surface-border text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-leaf/30"
                />
                <span className="text-[10px] text-neutral-500 mt-0.5 block">
                  {s.courierHint}
                </span>
              </div>
            ) : (
              <div className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor={`${baseId}-packaging`}
                      className="block text-[11px] font-semibold text-neutral-700 mb-1"
                    >
                      {t.packagingLabel}
                    </label>
                    <select
                      id={`${baseId}-packaging`}
                      name="packaging"
                      value={formData.packaging}
                      onChange={handleChange}
                      className="w-full min-h-[38px] px-3 py-2 text-xs bg-white rounded-xl border border-surface-border text-neutral-800 focus:outline-none focus:ring-2 focus:ring-primary-leaf/30"
                    >
                      <option value="">{s.selectPackagingPlaceholder}</option>
                      <option value="drum">{t.packagingDrum}</option>
                      <option value="carton">{t.packagingCarton}</option>
                      <option value="retail">{t.packagingRetail}</option>
                      <option value="custom">{t.packagingCustom}</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor={`${baseId}-incoterm`}
                      className="block text-[11px] font-semibold text-neutral-700 mb-1"
                    >
                      {t.incotermLabel}
                    </label>
                    <select
                      id={`${baseId}-incoterm`}
                      name="incoterm"
                      value={formData.incoterm}
                      onChange={handleChange}
                      className="w-full min-h-[38px] px-3 py-2 text-xs bg-white rounded-xl border border-surface-border text-neutral-800 focus:outline-none focus:ring-2 focus:ring-primary-leaf/30"
                    >
                      <option value="">{s.selectIncotermPlaceholder}</option>
                      <option value="fob">{t.incotermFob}</option>
                      <option value="cif">{t.incotermCif}</option>
                      <option value="exw">{t.incotermExw}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor={`${baseId}-destination`}
                    className="block text-[11px] font-semibold text-neutral-700 mb-1"
                  >
                    {t.destinationLabel}
                  </label>
                  <input
                    id={`${baseId}-destination`}
                    type="text"
                    name="destination"
                    value={formData.destination}
                    onChange={handleChange}
                    placeholder={t.destinationPlaceholder}
                    className="w-full min-h-[38px] px-3 py-2 text-xs bg-white rounded-xl border border-surface-border text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-leaf/30"
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Row 5: Detailed Message */}
      <div>
        <label
          htmlFor={`${baseId}-details`}
          className="block text-xs font-bold text-primary-850 mb-1"
        >
          {t.detailsLabel}
        </label>
        <textarea
          id={`${baseId}-details`}
          name="details"
          rows={3}
          value={formData.details}
          onChange={handleChange}
          placeholder={t.detailsPlaceholder}
          className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white rounded-xl border border-surface-border text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-leaf/30 focus:border-primary-leaf"
        />
      </div>

      <div className="pt-2">
        <Button
          type="submit"
          variant="amber"
          size="lg"
          fullWidth
          disabled={loading}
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
            <span>{t.submitBtn}</span>
          )}
        </Button>
      </div>
    </form>
  );
}
