# Berth Owner Public Page

A minimal, self-contained Next.js (App Router) example of a public **berth owner profile
page**: the owner's card, their berths, and their reviews with sorting and pagination.

Reduced from a larger Nx monorepo to the smallest thing that still shows the page working
end to end. All client-identifying data has been removed or replaced with placeholders.

Route: `/{locale}/owner/{id}` — for example `/en/owner/1`.

---

## Code fragments

- [`hooks/use-reviews.ts`](hooks/use-reviews.ts) — custom hook holding the state of a
  paginated, filterable RTK Query collection. Derives the review direction from the viewer's
  role, keeps filters and page number in one state object so they cannot race, resets to
  page 1 whenever the sort order changes, and stays dormant through `skip` until an owner id
  is known.
- [`app/[locale]/owner/[id]/page.tsx`](app/%5Blocale%5D/owner/%5Bid%5D/page.tsx) — server
  component: three parallel fetches under one ISR tag set, `generateStaticParams` derived
  from the public berth list, and a `'use server'` action for the locale-aware redirect.
- [`features/berth-owner-info/component.tsx`](features/berth-owner-info/component.tsx) — the
  server/client boundary. Hydrates the payload the server component fetched into the same
  class instances the client produces, and keeps using it until RTK Query has a cache entry
  of its own, so pagination and sorting do not flash an empty list on first paint.
- [`api/entity-api.ts`](api/entity-api.ts) — the small `createEntityApi` factory behind
  `berthApi` and `userReviewApi`: one paginated `search` endpoint per entity, response
  mapping through class-transformer, and cache tags derived from the returned ids.
