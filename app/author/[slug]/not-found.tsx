import Link from 'next/link';
import { ArrowLongRightIcon } from "@heroicons/react/16/solid";

export default function BookNotFound() {
    return (
        <main className="bg-dark h-screen">
            <div className="relative mb-8 h-40 font-bold bg-cover bg-center bg-[url('/317_Deep_History_banner.webp')] flex flex-col justify-center items-center gap-1">
                <h3 className="font-bold">BOOK DETAILS</h3>
            </div>
            <div className='flex flex-col items-center justify-center'>
                <h3 className="text-lightText mb-2">Book not found.</h3>
                <button className='rounded-xl bg-accent px-4 py-2 m-4'>
                    <Link href="/author" className='font-bold text-lightText'>
                        <ArrowLongRightIcon className="inline text-xs text-lightText h-3 w-4"/>
                        Back to BOOKS
                    </Link>
                </button>
            </div>
        </main>
    );
}
