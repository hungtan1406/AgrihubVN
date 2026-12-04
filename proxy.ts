import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { locales, defaultLocale, Locale, isValidLocale } from './lib/i18n';

function resolvePreferredLocale(request: NextRequest): Locale {
  // 1. User explicit cookie preference
  const cookieLocale = request.cookies.get('NEXT_LOCALE')?.value;
  if (cookieLocale && isValidLocale(cookieLocale)) {
    return cookieLocale;
  }

  // 2. Parse Accept-Language header; default to 'vi' per project rule & x-default
  const acceptLang = request.headers.get('accept-language')?.toLowerCase() || '';
  if (!acceptLang) {
    return defaultLocale;
  }

  const languages = acceptLang
    .split(',')
    .map((item) => {
      const [lang, q] = item.trim().split(';q=');
      return { lang: lang.trim(), q: q ? parseFloat(q) : 1.0 };
    })
    .sort((a, b) => b.q - a.q);

  for (const { lang } of languages) {
    if (lang.startsWith('vi')) return 'vi';
    if (lang.startsWith('zh')) return 'zh';
    if (lang.startsWith('en')) return 'en';
  }

  return 'en';
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`,
  );

  if (pathnameHasLocale) {
    return NextResponse.next();
  }

  const targetLocale = resolvePreferredLocale(request);
  const newPath =
    pathname === '/' ? `/${targetLocale}` : `/${targetLocale}${pathname}`;
  const url = request.nextUrl.clone();
  url.pathname = newPath;

  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|images|favicon.ico|.*\\..*).*)',
  ],
};
