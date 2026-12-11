import { timingSafeEqual } from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { revalidateTag, revalidatePath } from 'next/cache';

function isAuthorizedSecret(provided: string | null, expected: string): boolean {
  if (!provided) return false;
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

async function handleRevalidate(request: NextRequest) {
  try {
    const expectedSecret = process.env.REVALIDATION_SECRET;

    if (!expectedSecret) {
      console.error('REVALIDATION_SECRET environment variable is not configured.');
      return NextResponse.json(
        { message: 'Revalidation endpoint is not configured securely' },
        { status: 500 },
      );
    }

    const { searchParams } = new URL(request.url);
    const body =
      request.method === 'POST'
        ? await request.json().catch(() => ({}))
        : {};

    const authHeader = request.headers.get('authorization');
    const bearerSecret = authHeader?.startsWith('Bearer ')
      ? authHeader.slice(7).trim()
      : null;

    const secret =
      searchParams.get('secret') ||
      request.headers.get('x-revalidate-secret') ||
      bearerSecret ||
      (typeof body?.secret === 'string' ? body.secret : null);

    if (!isAuthorizedSecret(secret, expectedSecret)) {
      return NextResponse.json({ message: 'Invalid secret token' }, { status: 401 });
    }

    const tag =
      (typeof body?.tag === 'string' ? body.tag : null) ||
      searchParams.get('tag');
    const path =
      (typeof body?.path === 'string' ? body.path : null) ||
      searchParams.get('path');

    if (tag) {
      revalidateTag(tag, { expire: 0 });
    }

    if (path) {
      revalidatePath(path);
    }

    if (tag || path) {
      return NextResponse.json({
        revalidated: true,
        tag: tag || undefined,
        path: path || undefined,
        now: Date.now(),
      });
    }

    // Mặc định: làm hết hạn ngay lập tức toàn bộ Data Cache WordPress và Full Route Cache đa ngôn ngữ
    const defaultTags = ['products', 'news', 'wordpress'];
    for (const t of defaultTags) {
      revalidateTag(t, { expire: 0 });
    }
    revalidatePath('/', 'layout');
    revalidatePath('/sitemap.xml');

    return NextResponse.json({
      revalidated: true,
      tags: defaultTags,
      paths: ['/', '/vi', '/en', '/zh', '/sitemap.xml'],
      now: Date.now(),
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error revalidating';
    return NextResponse.json({ message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  return handleRevalidate(request);
}

export async function GET(request: NextRequest) {
  return handleRevalidate(request);
}
