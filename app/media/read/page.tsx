import type { Metadata } from 'next';
import FilterableMedia from '../FilterableMedia';
import { getMedia } from '@/lib/media';
import Banner from '../../components/Banner';
import { bannerImages } from '@/config/bannerConfig';
import ScrollToTopButton from '@/app/components/ScrollToTop';

// Cached for a day; POST /api/revalidate refreshes it sooner. Let database errors
// throw: a failed refresh then keeps serving the last good version of the page.
export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'Articles & Written Media',
  description: 'Articles and written media featuring or by Joseph LeDoux.',
  openGraph: { url: 'https://www.joseph-ledoux.com/media/read' },
};

export default async function ReadMediaPage() {
  const media = await getMedia('read');

  return (
    <section className="bg-darkest min-h-[calc(100vh-170px)]">
      <Banner imageUrl={bannerImages['read']} title="Read" />
      <FilterableMedia initialMedia={media} />
      <ScrollToTopButton />
    </section>
  );
}
