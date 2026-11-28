# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run lint     # Run ESLint
```

No test framework is configured.

- Don't run `npm run build` while `npm run dev` is running — both write to `.next`, and the dev server starts returning 500s until it's restarted (`rm -rf .next` if needed).
- `npm run build` prerenders `/author`, which fetches `NEXT_PUBLIC_SITE_URL/api/books` — locally that needs a healthy server on port 3000, so a local build can fail for reasons unrelated to the code. Lint + `npx tsc --noEmit` is the reliable local check; full builds are best verified on a Vercel preview.
- Workflow: push a feature branch → check the Vercel Preview deployment → merge to `main` (production). Database changes are applied manually by the user in the MongoDB for VS Code Playground (`use('websitedb'); db.getCollection('books')...`); when code depends on new fields, the DB change must land before the deploy.

## Environment Variables

Required in `.env.local`:
- `MONGODB_USER` — MongoDB Atlas username
- `MONGODB_PASSWORD` — MongoDB Atlas password
- `NEXT_PUBLIC_SITE_URL` — Full base URL (e.g. `http://localhost:3000`), used to construct internal API fetch URLs in server components

## Architecture

This is a **Next.js 15 App Router** site for Joseph LeDoux (neuroscientist, author, musician), deployed on Vercel.

### Route Structure

The site is organized around three personas:

| Route | Content |
|-------|---------|
| `/neuroscientist` | Lab photos, publications (from MongoDB), lectures |
| `/author` | Books (from MongoDB), individual book pages (`/author/[slug]`), columns, lectures |
| `/musician` | Albums (static data), shows (static data), gigs list |
| `/media` | Interviews, performances, read — filterable media lists |
| `/news` | News page; a dismissable `NewsBanner` appears on all other pages |
| `/career-celebration` | Static article listing page |

### Data Sources

Two patterns coexist:

1. **MongoDB (dynamic)** — Publications and books are stored in MongoDB Atlas (`websitedb` database, `publications` and `books` collections). Server components fetch from internal API routes (`/api/publications`, `/api/books`, `/api/books/[id]`, `/api/media`). All dynamic pages use `export const dynamic = 'force-dynamic'`. The DB connection is cached in module scope (`app/api/db.ts`). Each book document has a unique `slug` field. The lookup (slug first, `_id` fallback for legacy ObjectId links) lives in `getBook()` in `app/api/books/get-book.ts`, shared by `/api/books/[id]` and `/author/[slug]`; the page `permanentRedirect`s ObjectId URLs to the slug URL. The book page calls `getBook()` directly rather than fetching its own API — self-fetching via `NEXT_PUBLIC_*_URL` makes Vercel preview deployments hit the *production* API, so previews don't test their own API changes. Prefer direct DB helpers like this for new server components.

2. **Static TypeScript data files** — Albums, shows, media items, lectures, columns, articles, and nav structure (`app/components/header-data.ts`) are hardcoded in `*-data.ts` files co-located with their feature routes/components.

### Styling

- **Tailwind CSS v3** with a custom dark blue palette defined in `tailwind.config.ts`:
  - `lightText` (#ebf5fc), `lightAccent` (#d8f5fa), `accent`/`subMenu` (#0091bd), `dark` (#0d3a4e), `darker` (#0b2f42), `darkest` (#062637)
- **Fonts** defined in `styles/fonts.ts` and applied in the root layout: Inter (body), Azeret Mono (`font-azeret`), Cardo (`font-cardo` — used for headings)
- Global heading/element styles are set in `app/globals.css`

### Key Shared Components

- `app/components/Header.tsx` — Nav bar with active-section tracking (`activeSubmenu`, synced to `pathname`). Composed from local subcomponents (`DesktopNavLink`, `SubmenuBar`, `MobileNavPanel`); nav data/types and the `isActivePath` helper live in the co-located `app/components/header-data.ts`. On mobile, the hamburger menu's `Disclosure` for the current section renders pre-expanded via `defaultOpen`; this only re-evaluates because the `Dialog` unmounts its children on close, forcing a remount each time the menu opens — don't switch the `Dialog` to stay mounted (e.g. a `static` Transition) without replacing `defaultOpen` with controlled `open` state
- `app/components/Banner.tsx` — Full-width hero banner with image and title
- `app/components/NewsBanner.tsx` — Dismissable top announcement bar (client component, hides on `/news`)
- `app/components/ImageGrid.tsx` / `ImageGallery.tsx` — Image display layouts
- `app/components/TagSidebar.tsx` — Filter sidebar used in media pages
- `app/components/YearAnchorNav.tsx` — Sticky year-jump nav bar (`#year-YYYY` anchors), used by `/neuroscientist/publications`, `/neuroscientist/lectures`, `/author/lectures`, and `/musician/gigs`. It measures its own rendered height (via `ResizeObserver`, since it wraps to a different number of lines depending on year count and viewport width) and writes that to a `--year-anchor-offset` CSS variable on `<html>`, with a `4rem` fallback defined in `app/globals.css`. Each page's `#year-YYYY` target div applies `scroll-mt-[var(--year-anchor-offset)]` so anchor jumps land below the sticky bar instead of underneath it — don't replace this with a static `scroll-mt-*` value, since the bar's height isn't fixed
- `config/bannerConfig.ts` — Maps media sub-route names to banner image paths

## Planned Work

- **Starting Over companion page** — staged roadmap (slugs → `/author/starting-over` with tabs for endorsements, reviews, events, photos, merch) documented in the `ROADMAP` section of `README.md`, which is the source of truth for stage status and decisions; original plan at `~/.claude/plans/with-this-information-from-curried-eclipse.md`. Stage 1 (book slugs + direct `getBook()` lookup) is done and deployed; Stage 2 is next. Key decisions: static route `app/author/starting-over/` (overrides `[slug]`), tab content in a static `starting-over-data.ts`, merch links out to external stores (no checkout), related lectures tagged with an optional `book: "starting-over"` field in `lecture-data.ts` rather than duplicated. Don't invent placeholder endorsements/reviews — only use client-provided content. The book title isn't final; the user will update it in the DB.
- **Legacy ObjectId redirect** — `/author/<ObjectId>` → `/author/<slug>` uses `permanentRedirect()` in the page, which in dev returns a 200 with a meta-refresh rather than a true 308 (the response is already streaming). Works for browsers; if a real 308 is wanted, move it to `middleware.ts`.
- **Search bar for list/database pages** — client-side search (stage 1: simple substring match; stage 2: filter by section/page) across Publications, Books, Media, Lectures (both routes), Columns, Musician Gigs/Albums, and Career Celebration. Full design (new `SearchBar` component, shared `searchItems` util, per-page wiring) written up at `~/.claude/plans/i-would-like-to-luminous-heron.md` — read that file before starting implementation.
