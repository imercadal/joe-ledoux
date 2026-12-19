import { createHash, timingSafeEqual } from 'crypto';
import { revalidatePath } from 'next/cache';
import { getDb } from '@/lib/db';

const hash = (value: string) => createHash('sha256').update(value).digest();

// Refreshes every database-backed page after a manual MongoDB edit:
//   curl -X POST -H "Authorization: Bearer $REVALIDATE_SECRET" https://www.joseph-ledoux.com/api/revalidate
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) {
    return Response.json({ error: 'REVALIDATE_SECRET is not set' }, { status: 500 });
  }

  const auth = request.headers.get('authorization') ?? '';
  if (!timingSafeEqual(hash(auth), hash(`Bearer ${secret}`))) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Revalidating discards the cached pages, so make sure they can be rebuilt first
  try {
    await (await getDb()).command({ ping: 1 });
  } catch {
    return Response.json({ error: 'Database unavailable, nothing was revalidated' }, { status: 503 });
  }

  revalidatePath('/author');
  revalidatePath('/author/[slug]', 'page');
  revalidatePath('/neuroscientist/publications');
  revalidatePath('/media/interviews');
  revalidatePath('/media/performances');
  revalidatePath('/media/read');
  revalidatePath('/sitemap.xml');

  return Response.json({ revalidated: true });
}
