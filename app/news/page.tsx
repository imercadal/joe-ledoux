import type { Metadata } from 'next';
import NewsCard from "../components/NewsCard";
import Link from 'next/link';
import { forthcoming, pastEvents, type NewsItem } from './news-data';

export const metadata: Metadata = {
  title: 'News',
  description: 'Latest news, awards, and events for Joseph LeDoux — neuroscientist, author, and musician.',
  openGraph: { url: 'https://www.joseph-ledoux.com/news' },
};

function NewsList({ items }: { items: NewsItem[] }) {
  return items.map((item) => (
    <NewsCard key={item.href + item.date} {...item} date={new Date(item.date)} />
  ));
}

export default function NewsPage(){

    return(
      <main className="py-4 px-6 sm:px-4 bg-lightText min-h-screen">
        {forthcoming.length > 0 && (
          <>
            <h1 className="max-w-4xl mx-auto mt-4 sm:mt-12 text-3xl font-bold text-dark">Forthcoming</h1>
            <NewsList items={forthcoming} />
          </>
        )}

        <h1 className="max-w-4xl mx-auto my-4 sm:mt-12 text-3xl font-bold text-dark">Past events</h1>
        <NewsList items={pastEvents} />

        <Link href='/'>
          <h1 className="max-w-4xl mx-auto my-6 sm:mt-12 text-3xl font-bold text-dark text-right">
            Back to home
          </h1>
        </Link>
    </main>
    )
}
