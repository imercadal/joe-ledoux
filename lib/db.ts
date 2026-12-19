// Database connection logic
// username and pw are env variables

import { MongoClient, Db, ServerApiVersion } from 'mongodb';

// Cache the promise, not the client, so pages rendered in parallel (e.g. during
// a build) share one connection instead of each opening their own
let clientPromise: Promise<MongoClient> | null = null;

export async function getDb(): Promise<Db> {
  if (!clientPromise) {
    const uri = `mongodb+srv://${process.env.MONGODB_USER}:${process.env.MONGODB_PASSWORD}@cluster0.ofbig78.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

    const client = new MongoClient(uri, {
      serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
      }
    });

    clientPromise = client.connect().catch((error) => {
      // Let the next request retry instead of reusing the failed connection
      clientPromise = null;
      console.error('Error connecting to MongoDB:', error);
      throw error;
    });
  }

  return (await clientPromise).db('websitedb');
}

// Turns MongoDB documents into plain objects (ObjectId and Date → string), safe
// to pass to client components
export function toPlain<T>(data: unknown): T {
  return JSON.parse(JSON.stringify(data));
}
