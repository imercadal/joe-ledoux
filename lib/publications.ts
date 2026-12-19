import { getDb, toPlain } from './db';
import { Publication } from '@/app/neuroscientist/publications/publication-data';

// Newest first
export async function getPublications(): Promise<Publication[]> {
  const db = await getDb();
  const docs = await db.collection('publications').find({}).sort({ date: -1 }).toArray();
  return toPlain<Publication[]>(docs).map((pub) => ({ ...pub, date: new Date(pub.date) }));
}
