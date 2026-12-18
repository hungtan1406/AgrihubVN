import { Locale } from '@/lib/i18n/types';

export interface CompanySocials {
  whatsapp: string | null;
  zalo: string | null;
  facebook: string | null;
}

export interface CompanyAddresses {
  headquarters: string;
  factory: string;
}

export const COMPANY_CONFIG = {
  brandName: 'Agrihub Vietnam',
  email: 'infor@agrihub.vn',
  emailHref: 'mailto:infor@agrihub.vn',
  phoneDisplay: '+84 97 987 29 25',
  phoneHref: 'tel:+84979872925',
  phoneRawDigits: '84979872925',
  addresses: {
    vi: {
      headquarters: '91 Đặng Dung, Tân Định, Hồ Chí Minh, Việt Nam',
      factory: '91 Đặng Dung, Tân Định, Hồ Chí Minh, Việt Nam',
    },
    en: {
      headquarters: '91 Dang Dung, Tan Dinh Ward, Ho Chi Minh City, Vietnam',
      factory: '91 Dang Dung, Tan Dinh Ward, Ho Chi Minh City, Vietnam',
    },
    zh: {
      headquarters: '越南胡志明市新定坊邓容街91号',
      factory: '越南胡志明市新定坊邓容街91号',
    },
  } satisfies Record<Locale, CompanyAddresses>,
  socials: {
    whatsapp: 'https://wa.me/84979872925',
    zalo: 'https://zalo.me/84979872925',
    facebook: 'https://www.facebook.com/profile.php?id=61596337906017&mibextid=wwXIfr&rdid=6tWPpDmXxpnrPQR5&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1CW7HbY1rY%2F%3Fmibextid%3DwwXIfr#',
  } satisfies CompanySocials,
} as const;
