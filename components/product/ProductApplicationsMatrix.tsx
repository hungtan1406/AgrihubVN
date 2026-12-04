import React from 'react';
import { ApplicationGroup } from '@/lib/i18n/product-tech-types';
import { ApplicationCategoryIcon, InfoCircleIcon } from '@/components/icons/B2bIcons';

interface ProductApplicationsMatrixProps {
  title?: string;
  groups: ApplicationGroup[];
  noticeLabel?: string;
  noticeText?: string;
}

export default function ProductApplicationsMatrix({
  title = 'Ứng dụng trong sản xuất F&B',
  groups,
  noticeLabel = 'Lưu ý kỹ thuật:',
  noticeText = 'Ứng dụng cần được đánh giá trên công thức thực tế của từng sản phẩm. AGRIHUB cung cấp mẫu thử R&D để khách hàng kiểm nghiệm độ ổn định và cảm quan trước khi sản xuất hàng loạt.',
}: ProductApplicationsMatrixProps) {
  return (
    <section className="pb-10 sm:pb-12 mb-10 sm:mb-12 border-b border-surface-border">
      <h2 className="text-xl sm:text-2xl font-bold text-primary-850 tracking-tight mb-6">
        {title}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 border border-surface-border rounded-xl divide-y md:divide-y-0 md:divide-x divide-surface-border bg-white overflow-hidden mb-5">
        {groups.map((group, index) => (
          <div key={index} className="p-5 sm:p-6 flex flex-col">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-9 h-9 rounded-lg bg-surface-tint border border-surface-border flex items-center justify-center text-primary-leaf shrink-0">
                <ApplicationCategoryIcon
                  groupName={group.group}
                  className="w-5 h-5"
                />
              </span>
              <h3 className="text-sm sm:text-base font-bold text-primary-850 leading-snug">
                {group.group}
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
              {group.items}
            </p>
          </div>
        ))}
      </div>

      <div className="px-4 py-3.5 rounded-lg bg-surface-tint border border-surface-border flex items-start gap-2.5 text-xs sm:text-sm text-neutral-700">
        <InfoCircleIcon className="w-4 h-4 text-primary-leaf shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-primary-850 font-semibold">{noticeLabel}</strong>{' '}
          {noticeText}
        </p>
      </div>
    </section>
  );
}
