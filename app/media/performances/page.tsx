import type { Metadata } from 'next';
import FilterableMedia from '../FilterableMedia';
import { getMedia } from '@/lib/media';
import Banner from '@/app/components/Banner';
import { bannerImages } from '@/config/bannerConfig';

// Cached for a day; POST /api/revalidate refreshes it sooner. Let database errors
// throw: a failed refresh then keeps serving the last good version of the page.
export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'Performances',
  description: 'Live musical performances by Joseph LeDoux and The Amygdaloids.',
  openGraph: { url: 'https://www.joseph-ledoux.com/media/performances' },
};

export default async function PerformancesPage() {
  const media = await getMedia('performances');

  return (
    <section className="bg-darkest min-h-[calc(100vh-170px)]">
      <Banner imageUrl={bannerImages['performances']} title="Performances" />
      <FilterableMedia initialMedia={media} />
    </section>
  );
}