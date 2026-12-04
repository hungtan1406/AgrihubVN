import type { Metadata, Viewport } from 'next';
import { Be_Vietnam_Pro } from 'next/font/google';
import './globals.css';
import { SITE_URL } from '@/lib/seo';
import JsonLdOrganization from '@/components/JsonLdOrganization';

const beVietnamPro = Be_Vietnam_Pro({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin', 'vietnamese'],
  display: 'swap',
  variable: '--font-be-vietnam-pro',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Agrihub Việt Nam - Nhà Cung Cấp & Xuất Khẩu Nguyên Liệu Nông Sản Chế Biến',
  description:
    'Agrihub Việt Nam cung ứng ổn định Bột trái cây, Trái cây sấy thăng hoa, Cấp đông IQF và Nước cốt chuẩn quốc tế cho các nhà máy F&B và nhà nhập khẩu toàn cầu.',
  icons: {
    icon: [
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon-32.png',
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#1b5e2e',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="vi"
      data-scroll-behavior="smooth"
      className={`scroll-smooth ${beVietnamPro.variable}`}
    >
      <head>
        <JsonLdOrganization />
      </head>
      <body
        className={`${beVietnamPro.className} font-sans min-h-screen flex flex-col bg-white text-neutral-700 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
