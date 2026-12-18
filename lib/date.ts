import { Locale } from '@/lib/i18n/types';

interface DateParts {
  year: number;
  month: number; // 1-12
  day: number; // 1-31
}

const EN_MONTHS_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

const EN_MONTHS_LONG = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function normalizeLocale(locale?: string): Locale {
  if (locale === 'en' || locale === 'zh' || locale === 'vi') {
    return locale;
  }
  return 'vi';
}

function parseDateParts(input: string): DateParts | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  // 1. ISO date or ISO datetime: YYYY-MM-DD or YYYY-MM-DDTHH:mm:ss...
  const isoMatch = trimmed.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:$|T|\s)/);
  if (isoMatch) {
    const year = Number(isoMatch[1]);
    const month = Number(isoMatch[2]);
    const day = Number(isoMatch[3]);
    if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      return { year, month, day };
    }
  }

  // 2. DD/MM/YYYY or D/M/YYYY
  const dmyMatch = trimmed.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (dmyMatch) {
    const day = Number(dmyMatch[1]);
    const month = Number(dmyMatch[2]);
    const year = Number(dmyMatch[3]);
    if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      return { year, month, day };
    }
  }

  // 3. Fallback Date.parse
  const parsed = new Date(trimmed);
  if (!Number.isNaN(parsed.getTime())) {
    return {
      year: parsed.getUTCFullYear(),
      month: parsed.getUTCMonth() + 1,
      day: parsed.getUTCDate(),
    };
  }

  return null;
}

function formatParts(
  parts: DateParts,
  locale: Locale,
  variant: 'short' | 'long' = 'short',
): string {
  if (locale === 'en') {
    const monthName =
      variant === 'long'
        ? EN_MONTHS_LONG[parts.month - 1]
        : EN_MONTHS_SHORT[parts.month - 1];
    return `${monthName} ${parts.day}, ${parts.year}`;
  }

  if (locale === 'zh') {
    return `${parts.year}年${pad2(parts.month)}月${pad2(parts.day)}日`;
  }

  // Vietnamese B2B standard: DD/MM/YYYY
  return `${pad2(parts.day)}/${pad2(parts.month)}/${parts.year}`;
}

/**
 * Unified, hydration-safe date formatter across News, Events, and Detail pages.
 * - vi: DD/MM/YYYY (e.g. 16/11/2026)
 * - en: MMM D, YYYY (short) or MMMM D, YYYY (long) (e.g. Nov 16, 2026)
 * - zh: YYYY年MM月DD日 (e.g. 2026年11月16日)
 */
export function formatDate(
  dateInput: string | Date | undefined | null,
  locale: Locale | string = 'vi',
  variant: 'short' | 'long' = 'short',
): string {
  if (!dateInput) return '';
  const lang = normalizeLocale(locale);

  if (dateInput instanceof Date) {
    if (Number.isNaN(dateInput.getTime())) return '';
    return formatParts(
      {
        year: dateInput.getUTCFullYear(),
        month: dateInput.getUTCMonth() + 1,
        day: dateInput.getUTCDate(),
      },
      lang,
      variant,
    );
  }

  const parts = parseDateParts(dateInput);
  if (!parts) return dateInput.trim();
  return formatParts(parts, lang, variant);
}

/**
 * Formats single event dates or date ranges consistently per locale.
 * Supports ISO single dates ("2025-11-19"), ISO ranges ("2025-11-19 – 2025-11-22"),
 * and DD/MM/YYYY ranges ("27/05/2025 – 31/05/2025").
 */
export function formatEventDate(
  rawEventDate: string | undefined | null,
  locale: Locale | string = 'vi',
): string {
  if (!rawEventDate) return '';
  const trimmed = rawEventDate.trim();
  if (!trimmed) return '';
  const lang = normalizeLocale(locale);

  // Check for explicit range separator: en-dash, em-dash, " - ", or " to "
  const rangeParts = trimmed
    .split(/\s*(?:–|—|\s-\s|\sto\s)\s*/i)
    .map((s) => s.trim())
    .filter(Boolean);

  if (rangeParts.length === 2) {
    const start = parseDateParts(rangeParts[0]);
    const end = parseDateParts(rangeParts[1]);
    if (start && end) {
      // Compact same-month range for EN & ZH; consistent DD/MM/YYYY – DD/MM/YYYY for VI
      if (start.year === end.year && start.month === end.month) {
        if (lang === 'en') {
          return `${EN_MONTHS_SHORT[start.month - 1]} ${start.day}–${end.day}, ${start.year}`;
        }
        if (lang === 'zh') {
          return `${start.year}年${pad2(start.month)}月${pad2(start.day)}日–${pad2(end.day)}日`;
        }
        return `${pad2(start.day)}/${pad2(start.month)}/${start.year} – ${pad2(end.day)}/${pad2(end.month)}/${end.year}`;
      }
      return `${formatParts(start, lang, 'short')} – ${formatParts(end, lang, 'short')}`;
    }
  }

  const single = parseDateParts(trimmed);
  if (single) {
    return formatParts(single, lang, 'short');
  }

  return trimmed;
}
