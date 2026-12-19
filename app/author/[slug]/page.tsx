import type { Metadata } from 'next';
import { getBook, getBooks } from '@/lib/books';
import BookContentTabs from './BookContentTabs';
import { notFound, permanentRedirect } from 'next/navigation';

// Cached for a day; POST /api/revalidate refreshes it sooner. Let database errors
// throw: a failed refresh then keeps serving the last good version of the page.
export const revalidate = 86400;

// Prebuild every book; books added later are rendered on first visit, then cached
export async function generateStaticParams() {
  const books = await getBooks();
  return books.filter((book) => book.slug).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const book = await getBook(slug);
  if (!book) return { title: 'Book' };
  return {
    title: book.title,
    description: book.synopsis?.slice(0, 160) ?? `${book.title} by Joseph LeDoux`,
    openGraph: {
      title: `${book.title} | Joseph LeDoux`,
      description: book.synopsis?.slice(0, 160),
      images: book.imageUrl ? [{ url: `/${book.imageUrl}` }] : undefined,
      url: `https://www.joseph-ledoux.com/author/${book.slug}`,
    },
  };
}

export default async function BookDetails({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;

    const book = await getBook(slug);
    if (!book) notFound();

    // Old ObjectId links resolve via the _id fallback; send them to the canonical slug URL
    if (book.slug && slug !== book.slug) {
        permanentRedirect(`/author/${book.slug}`);
    }

    return(
        <div className='bg-dark'>

            {/*Banner */}
            <div 
                className="relative h-40 z-10 font-bold bg-cover bg-center flex flex-col justify-center items-center gap-2"
                style={{ backgroundImage: `url(/${book.bannerUrl})` }}
            >
                <h3 className="m-0 text-xl px-6 md:px-0 text-center">
                    <i>{book.title.toUpperCase()}</i>
                </h3>
                <h3 className="m-0 px-16 md:px-0 text-base text-center">
                    <i>{book.subhead}</i>
                </h3>
            </div>

            {/*Core */}
            <div className='px-6 flex flex-col'>
                <BookContentTabs book={book} />
            </div>

        </div>
    )
};
