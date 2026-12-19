import { cache } from 'react';
import { ObjectId } from 'mongodb';
import { getDb, toPlain } from './db';
import { Book } from '@/app/author/book-data';

export async function getBooks(): Promise<Book[]> {
  const db = await getDb();
  const books = await db.collection('books').find({}).toArray();
  return toPlain<Book[]>(books);
}

// Looks a book up by slug, falling back to _id for legacy ObjectId links.
// cache() dedupes the call between generateMetadata and the page render.
export const getBook = cache(async (slugOrId: string): Promise<Book | null> => {
  const db = await getDb();

  let book = await db.collection('books').findOne({ slug: slugOrId });

  if (!book && ObjectId.isValid(slugOrId)) {
    book = await db.collection('books').findOne({ _id: new ObjectId(slugOrId) });
  }

  return book ? toPlain<Book>(book) : null;
});
