import React from 'react';
import { PackagingStorageSpec } from '@/lib/i18n/product-tech-types';
import { ProductDetailUiLabels } from '@/lib/i18n';
import {
  PackageDrumIcon,
  ShelfLifeIcon,
  ThermometerSnowIcon,
} from '@/components/icons/B2bIcons';

interface ProductLogisticsStripProps {
  title?: string;
  specs: PackagingStorageSpec;
  labels?: {
    packaging?: string;
    shelfLife?: string;
    storage?: string;
  };
  uiLabels?: ProductDetailUiLabels;
}

export default function ProductLogisticsStrip({
  title = 'Quy cách đóng gói và bảo quản',
  specs,
  labels = {
    packaging: 'Quy cách đóng gói',
    shelfLife: 'Hạn sử dụng',
    storage: 'Hướng dẫn bảo quản',
  },
  uiLabels,
}: ProductLogisticsStripProps) {
  const colParam = uiLabels?.specColParameter || 'Hạng mục quy cách';
  const colStandard = uiLabels?.specColStandard || 'Tiêu chuẩn áp dụng';
  const colVerify = uiLabels?.specColVerification || 'Đối chiếu lô hàng';

  const rows = [
    {
      icon: <PackageDrumIcon className="w-4 h-4 text-primary-leaf shrink-0" />,
      label: labels.packaging || 'Quy cách đóng gói',
      value: specs.packaging,
      note:
        uiLabels?.packagingVerifyNote || 'Tiêu chuẩn bao bì công nghiệp B2B',
    },
    {
      icon: <ShelfLifeIcon className="w-4 h-4 text-primary-leaf shrink-0" />,
      label: labels.shelfLife || 'Hạn sử dụng',
      value: specs.shelfLife,
      note:
        uiLabels?.shelfLifeVerifyNote || 'Theo hồ sơ COA từng lô sản xuất',
    },
    {
      icon: (
        <ThermometerSnowIcon className="w-4 h-4 text-primary-leaf shrink-0" />
      ),
      label: labels.storage || 'Hướng dẫn bảo quản',
      value: specs.storage,
      note:
        uiLabels?.storageVerifyNote || 'Kiểm soát nhiệt độ & độ ẩm kho',
    },
  ];

  return (
    <section className="pb-10 sm:pb-12 mb-10 sm:mb-12 border-b border-surface-border">
      <h2 className="text-xl sm:text-2xl font-bold text-primary-850 tracking-tight mb-6">
        {title}
      </h2>

      {/* High-Contrast Industrial Packaging & Storage Spec Table */}
      <div className="overflow-hidden rounded-xl border border-surface-border bg-white shadow-soft">
        <div
          aria-hidden="true"
          className="hidden md:grid md:grid-cols-12 gap-6 px-6 py-3.5 bg-primary-900 text-white text-xs font-semibold tracking-wide"
        >
          <div className="md:col-span-3">{colParam}</div>
          <div className="md:col-span-6">{colStandard}</div>
          <div className="md:col-span-3 md:text-right">{colVerify}</div>
        </div>

        <dl className="divide-y divide-surface-border">
          {rows.map((row, idx) => (
            <div
              key={row.label}
              className={`grid grid-cols-1 md:grid-cols-12 gap-2.5 md:gap-6 px-5 sm:px-6 py-4 sm:py-5 items-center ${
                idx % 2 === 1 ? 'bg-surface-tint/60' : 'bg-white'
              }`}
            >
              <dt className="md:col-span-3 flex items-center gap-3 text-sm font-bold text-primary-850">
                <span className="w-8 h-8 rounded-lg bg-primary-50 border border-primary-200 flex items-center justify-center shrink-0">
                  {row.icon}
                </span>
                <span>{row.label}</span>
              </dt>
              <dd className="md:col-span-6 text-xs sm:text-sm font-medium text-neutral-800 leading-relaxed">
                {row.value}
              </dd>
              <dd className="md:col-span-3 md:text-right">
                <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-surface-tint border border-surface-border text-xs font-medium text-neutral-600">
                  {row.note}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
