import { NextRequest, NextResponse } from 'next/server';
import { isValidLocale } from '@/lib/i18n';

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 6;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipHits.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS,
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipHits.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipHits.set(ip, timestamps);
  if (ipHits.size > 1000) {
    const firstKey = ipHits.keys().next().value;
    if (firstKey) ipHits.delete(firstKey);
  }
  return false;
}

function cleanField(val: unknown, maxLen: number = 250): string {
  return String(val || '').trim().slice(0, maxLen);
}

const API_MESSAGES = {
  vi: {
    rateLimited: 'Quá nhiều yêu cầu trong thời gian ngắn. Vui lòng thử lại sau ít phút.',
    missingSpec: 'Vui lòng nhập email và tên công ty để tải tài liệu kỹ thuật.',
    missingRequired: 'Vui lòng điền đầy đủ các trường thông tin bắt buộc.',
    invalidEmail: 'Địa chỉ email không hợp lệ.',
    webhookFailed: 'Không thể ghi nhận yêu cầu lúc này. Vui lòng thử lại sau.',
    serverError: 'Có lỗi xảy ra khi gửi yêu cầu. Vui lòng thử lại.',
  },
  en: {
    rateLimited: 'Too many requests. Please try again in a moment.',
    missingSpec: 'Please enter your business email and company name to access the specification.',
    missingRequired: 'Please complete all required fields.',
    invalidEmail: 'Please provide a valid email address.',
    webhookFailed: 'Unable to record inquiry right now. Please try again shortly.',
    serverError: 'An error occurred while submitting your inquiry. Please try again.',
  },
  zh: {
    rateLimited: '请求过于频繁，请稍后再试。',
    missingSpec: '请填写企业邮箱与公司名称以获取技术规格书。',
    missingRequired: '请完整填写所有必填项。',
    invalidEmail: '请输入有效的电子邮箱地址。',
    webhookFailed: '暂时无法提交信息，请稍后重试。',
    serverError: '提交过程中发生错误，请重试。',
  },
} as const;

export async function POST(request: NextRequest) {
  let langParam: 'vi' | 'en' | 'zh' = 'vi';

  try {
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'unknown';

    const body = await request.json();
    if (body?.lang && isValidLocale(String(body.lang))) {
      langParam = body.lang;
    }
    const msg = API_MESSAGES[langParam];

    if (body?.website && String(body.website).trim() !== '') {
      return NextResponse.json({ success: true, botFiltered: true });
    }

    if (isRateLimited(ip)) {
      return NextResponse.json({ error: msg.rateLimited }, { status: 429 });
    }

    const name = cleanField(body.name, 120);
    const company = cleanField(body.company, 160);
    const email = cleanField(body.email, 160);
    const phone = cleanField(body.phone, 60);
    const purpose = cleanField(body.purpose, 60);
    const purposeLabel = cleanField(body.purposeLabel, 160);
    const category = cleanField(body.category, 80);
    const categoryLabel = cleanField(body.categoryLabel, 160);
    const volume = cleanField(body.volume, 80);
    const volumeLabel = cleanField(body.volumeLabel, 160);
    const packaging = cleanField(body.packaging, 80);
    const packagingLabel = cleanField(body.packagingLabel, 160);
    const incoterm = cleanField(body.incoterm, 60);
    const incotermLabel = cleanField(body.incotermLabel, 120);
    const destination = cleanField(body.destination, 160);
    const productSlug = cleanField(body.productSlug, 120);
    const details = cleanField(body.details, 2000);

    const isSpecDownload = purpose === 'spec_download';

    if (isSpecDownload) {
      if (!email || (!company && !name)) {
        return NextResponse.json({ error: msg.missingSpec }, { status: 400 });
      }
    } else if (!name || !company || !email || !phone) {
      return NextResponse.json({ error: msg.missingRequired }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: msg.invalidEmail }, { status: 400 });
    }

    const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
    const isSample = purpose === 'sample';

    const payload = {
      timestamp: new Date().toLocaleString('vi-VN', {
        timeZone: 'Asia/Ho_Chi_Minh',
      }),
      type: isSpecDownload
        ? 'TDS_REQUEST'
        : isSample
          ? 'SAMPLE_REQUEST'
          : 'B2B_INQUIRY',
      name,
      company,
      email,
      phone,
      purpose: purposeLabel || purpose,
      category: categoryLabel || category,
      volume: volumeLabel || volume,
      packaging: packagingLabel || packaging,
      incoterm: incotermLabel || incoterm,
      destination,
      productSlug,
      details,
      lang: langParam,
    };

    if (!webhookUrl) {
      console.warn('GOOGLE_SHEETS_WEBHOOK_URL is not configured.');
      return NextResponse.json({
        success: true,
        mock: true,
      });
    }

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      redirect: 'follow',
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('Google Apps Script error:', response.status, errText);
      return NextResponse.json({ error: msg.webhookFailed }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error handling quote form submission:', error);
    return NextResponse.json(
      { error: API_MESSAGES[langParam].serverError },
      { status: 500 },
    );
  }
}
