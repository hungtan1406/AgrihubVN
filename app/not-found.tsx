import React from 'react';
import Container from '@/components/Container';
import Button from '@/components/Button';

export default function NotFound() {
  return (
    <div className="min-h-[65vh] flex items-center justify-center py-16 bg-white">
      <Container className="text-center max-w-xl">
        <span className="inline-block px-3 py-1 rounded-md bg-primary-50 border border-primary-100 text-primary-leaf text-xs font-bold mb-4">
          404
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-primary-850 mb-3">
          Không tìm thấy trang / Page Not Found
        </h1>
        <p className="text-sm sm:text-base text-neutral-600 leading-relaxed mb-8">
          Đường dẫn bạn truy cập không tồn tại hoặc tài liệu kỹ thuật đã được cập nhật sang địa chỉ mới.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button href="/vi/products" variant="primary" size="md">
            Danh mục sản phẩm
          </Button>
          <Button href="/vi/contact?type=quote" variant="amber" size="md">
            Liên hệ & Báo giá B2B
          </Button>
        </div>
      </Container>
    </div>
  );
}
