import type { Metadata } from 'next';
import PublicationList from "./PublicationsList";
import { Publication } from './publication-data';
import { getPublications } from '@/lib/publications';
import ScrollToTopButton from "@/app/components/ScrollToTop";
import YearAnchorNav from '@/app/components/YearAnchorNav';

// Cached for a day; POST /api/revalidate refreshes it sooner. Let database errors
// throw: a failed refresh then keeps serving the last good version of the page.
export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'Publications',
  description: 'Complete list of peer-reviewed publications by Joseph LeDoux — 244 papers on emotion, memory, and consciousness.',
  openGraph: { url: 'https://www.joseph-ledoux.com/neuroscientist/publications' },
};

export default async function PublicationsPage(){

        const publications = await getPublications();

        const publicationsByYear = publications.reduce((acc, publication) => {
            const year = publication.date.getFullYear();
            if (!acc[year]) {
              acc[year] = [];
            }
            acc[year].push(publication);
            return acc;
        }, {} as Record<number, Publication[]>);
        
          const years = Object.keys(publicationsByYear)
            .map(Number)
            .sort((a, b) => b - a);

    return(
        <main className="bg-darkest">
            <div className="relative h-40 z-10 bg-cover bg-center bg-[url('/210_Neuro_Pubs.webp')] flex items-center justify-center">
                <h3 className="font-bold">PUBLICATIONS</h3>
            </div>
            <YearAnchorNav years={years} />
            <div className='p-6 md:px-16 mx-auto max-w-3xl text-lightText'>
                {years.map((year) => (
                    <div key={year} id={`year-${year}`} className='mb-8 scroll-mt-[var(--year-anchor-offset)]'>
                        <p className="mb-4 px-1 inline-block text-sm font-azeret font-bold bg-accent text-lightText">{year}</p>
                        <PublicationList publications={ publicationsByYear[year] }/>
                    </div>
                ))}
            </div>
            <ScrollToTopButton />
        </main>
    )
}
