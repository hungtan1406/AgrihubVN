import React from 'react';
import { SITE_URL } from '@/lib/seo';
import { COMPANY_CONFIG } from '@/lib/config/company';

export default function JsonLdOrganization() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Agrihub Vietnam',
    alternateName: ['Agrihub Việt Nam', 'Agrihub 越南'],
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo-clean.png`,
    image: `${SITE_URL}/images/logo-clean.png`,
    description:
      'Vietnamese supplier and exporter of processed agricultural ingredients (fruit powders, freeze-dried fruits, IQF frozen fruits, purees and concentrates) for food & beverage manufacturers and global importers.',
    slogan: 'From Vietnamese Farms to Global Markets',
    foundingDate: '2014',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '91 Dang Dung, Tan Dinh Ward',
      addressLocality: 'Ho Chi Minh City',
      addressCountry: 'VN',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: COMPANY_CONFIG.email,
        telephone: COMPANY_CONFIG.phoneDisplay,
        areaServed: ['VN', 'AE', 'BG', 'CN', 'KH'],
        availableLanguage: ['Vietnamese', 'English', 'Chinese'],
      },
    ],
    knowsAbout: [
      'Tropical Fruit Powders (Spray-Dried & Milled)',
      'Freeze-Dried Fruits (Mango, Jackfruit, Red Dragon Fruit)',
      'IQF Quick-Frozen Fruits',
      'Fruit Purees & Vacuum Concentrates',
      'OEM/ODM Food Ingredients Manufacturing',
      'Food Safety Management Systems FSSC 22000, ISO 22000, HACCP',
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
