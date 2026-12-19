import type { Metadata } from 'next';
import BookList from "./BookList";
import { getBooks } from '@/lib/books';

// Cached for a day; POST /api/revalidate refreshes it sooner. Let database errors
// throw: a failed refresh then keeps serving the last good version of the page.
export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'Books by Joseph LeDoux',
  description: 'Books by Joseph LeDoux: The Emotional Brain, Synaptic Self, Anxious, The Deep History of Ourselves, and more.',
  openGraph: { url: 'https://www.joseph-ledoux.com/author' },
};

export default async function AuthorPage() {
  const books = await getBooks();

  return (
    <main className="bg-lightText">
      <div className="relative mb-8 h-40 bg-cover bg-center bg-[url('/310_Author_Books.webp')] flex items-center justify-center">
        <h3 className="font-bold">BOOKS</h3>
      </div>
      <BookList books={books} />
    </main>
  );
}
