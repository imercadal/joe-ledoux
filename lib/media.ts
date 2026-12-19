import type { Filter } from 'mongodb';
import { getDb, toPlain } from './db';
import { MediaItem } from '@/app/media/media-data';

const GROUPS = {
  read: { types: ['read'], tags: null },
  interviews: { types: ['watch', 'listen'], tags: ['neuroscience', 'books'] },
  performances: { types: ['watch', 'listen'], tags: ['music'] },
};

// Media for one of the /media pages, newest first
export async function getMedia(group: keyof typeof GROUPS): Promise<MediaItem[]> {
  const { types, tags } = GROUPS[group];
  const query: Filter<MediaItem> = { type: { $in: types } };
  if (tags) query.tags = { $in: tags };

  const db = await getDb();
  const media = await db.collection<MediaItem>('media').find(query).sort({ date: -1 }).toArray();
  return toPlain<MediaItem[]>(media);
}
