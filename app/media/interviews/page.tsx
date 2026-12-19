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
  title: 'Interviews',
  description: 'Video and audio interviews with Joseph LeDoux on neuroscience, his books, and music.',
  openGraph: { url: 'https://www.joseph-ledoux.com/media/interviews' },
};

export default async function InterviewsPage() {
  const media = await getMedia('interviews');

  return (
    <section className="bg-darkest min-h-[calc(100vh-170px)]">
      <Banner imageUrl={bannerImages['interviews']} title="Interviews" />
      <FilterableMedia initialMedia={media} />
      <ScrollToTopButton />
    </section>
  );
}
