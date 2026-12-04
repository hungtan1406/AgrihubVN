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

      {/* Industrial Packaging & Logistics Datasheet Table */}
      <div className="overflow-hidden rounded-xl border border-surface-border bg-white">
        <div
          aria-hidden="true"
          className="hidden md:grid md:grid-cols-12 gap-6 px-6 py-3 bg-surface-tint border-b border-surface-border text-xs font-semibold text-neutral-600"
        >
          <div className="md:col-span-3">{colParam}</div>
          <div className="md:col-span-6">{colStandard}</div>
          <div className="md:col-span-3 md:text-right">{colVerify}</div>
        </div>

        <dl className="divide-y divide-surface-border">
          {rows.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 px-5 sm:px-6 py-4 sm:py-5 items-baseline"
            >
              <dt className="md:col-span-3 flex items-center gap-2.5 text-sm font-bold text-primary-850">
                {row.icon}
                <span>{row.label}</span>
              </dt>
              <dd className="md:col-span-6 text-xs sm:text-sm text-neutral-700 leading-relaxed">
                {row.value}
              </dd>
              <dd className="md:col-span-3 text-xs text-neutral-500 md:text-right">
                {row.note}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
