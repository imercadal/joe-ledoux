// News page content.
//
// To add news, add an item to the right list below, newest first.
// When an event has happened, move it from `forthcoming` to the top of `pastEvents`.
// If `forthcoming` is empty, the "Forthcoming" section is hidden on the page.

export type NewsTag = 'Music' | 'Awards' | 'Lectures' | 'Books' | 'News';

export interface NewsItem {
  /** Link target: a site path (e.g. "/author/starting-over") or a full URL */
  href: string;
  title: string;
  tag: NewsTag;
  /** ISO date, e.g. "2026-03-08", or with a time, "2026-12-05T19:30:00" */
  date: string;
  /** Optional short description shown under the title */
  description?: string;
  /** Optional image paths under /public. One image sits beside the text; several show as a row above it. */
  images?: string[];
  /** true for links to other websites (they open in a new tab) */
  external?: boolean;
}

// ─── Forthcoming ─────────────────────────────────────────────
export const forthcoming: NewsItem[] = [];

// ─── Past events ─────────────────────────────────────────────
export const pastEvents: NewsItem[] = [
  {
    href: 'http://place.mise-en.org',
    title: 'The Amygdaloids 20th Anniversary — Spectrum X MISE, 45 Saint Nicholas Avenue, New York, NY, 7:30 pm',
    tag: 'Music',
    date: '2026-12-05T19:30:00',
    description:
      'The Amygdaloids celebrated twenty years of songs about the mind and brain with a great night of music at Spectrum X MISE in New York. Thanks to everyone who came out to celebrate with the band!',
    images: [
      '/musicianPictures/MusicPhoto_54.webp',
      '/musicianPictures/MusicPhoto_55.webp',
      '/musicianPictures/MusicPhoto_56.webp',
    ],
    external: true,
  },
  {
    href: 'https://www.cogneurosociety.org/george-a-miller-award/',
    title: 'Joe is awarded the 32nd Annual George A. Miller Prize in Cognitive Neuroscience (GAM)',
    tag: 'Awards',
    date: '2026-03-08',
    external: true,
  },
  {
    href: '/news/history-of-neuroscience',
    title: 'History of Neuroscience Lecture, Society for Neuroscience, San Diego, CA',
    tag: 'Lectures',
    date: '2025-11-18',
  },
  {
    href: 'https://mailchi.mp/bbrfoundation/2025-symposium-goldman-rakic-prize-4241159?e=08baf21cb2',
    images: ['/news/2025-10_Goldman-Rakic-Prize.png'],
    title: 'Joe Wins the 2025 Goldman-Rakic Prize for Outstanding Achievements in Cognitive Science.',
    tag: 'Awards',
    date: '2025-10-24',
    external: true,
  },
  {
    href: '/author/starting-over',
    images: ['/319-2_Starting_Over_Cover.webp'],
    title: 'Joe signs with MIT Press to publish his memoir *(Just Like) Starting Over*',
    tag: 'Books',
    date: '2025-04-30',
  },
  {
    href: '/career-celebration',
    images: ['/retirementPictures/RetirementParty_1_short.webp'],
    title: "Joe's Career Celebration at the Clive Davis Institute, Brooklyn",
    tag: 'News',
    date: '2024-12-06',
  },
];
