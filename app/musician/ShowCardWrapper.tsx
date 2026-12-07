import { ReactNode } from 'react';

// Makes a show card link to its showUrl (tickets/event page) when one exists.
export default function ShowCardWrapper({ url, children }: { url?: string; children: ReactNode }) {
  if (!url) return <div>{children}</div>;
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="block w-full">
      {children}
    </a>
  );
}
