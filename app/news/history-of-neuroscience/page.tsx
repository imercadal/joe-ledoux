import type { Metadata } from 'next';
import PdfIframe from "@/app/components/PdfIframe";

export const metadata: Metadata = {
  title: 'History of Neuroscience Lecture',
  description: 'Joseph LeDoux\'s History of Neuroscience lecture at the Society for Neuroscience, 2025.',
  openGraph: { url: 'https://www.joseph-ledoux.com/news/history-of-neuroscience' },
};

export default function HistoryPage() {
    return (
        <main className="py-4 px-6 sm:px-4 bg-lightText min-h-screen">
            <h1 className="max-w-4xl mx-auto mt-12 text-3xl font-bold text-dark">
                Lecture: History of Neuroscience
            </h1>

            <div className="max-w-4xl mx-auto mt-12">
                <PdfIframe file="/documents/History-of-NS_Nov2025.pdf" height="90vh" />
            </div>
        </main>
    );
}
