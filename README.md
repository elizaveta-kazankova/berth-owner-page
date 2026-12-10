# Berth Owner Public Page (Next.js + RTK Query)

An anonymized, production-derived example of a public berth owner profile page built as a single Next.js App Router application, served at `/{locale}/owner/{id}`. Page code lives in `libs/` without app-level `web`/`shared` folders. Product-specific naming, branding, mock mode, linting tooling and the surrounding monorepo were removed.

## Features

- Public owner profile: avatar, name, rating and reviews count.
- Berths list with pagination and a simplified berth card.
- Reviews list with sorting (latest, positive first, negative first) and pagination.
- Server-side prefetch under ISR revalidation tags, with `generateStaticParams` derived from the public berth list.
- Prefetched payload hydrated into class-transformer instances; RTK Query takes over on the client without an empty-list flash.
- Localized in English and French through next-intl.
- Contact action dispatched through a locale-aware `'use server'` redirect.
- Real API only: no mock mode, no fixtures, no fake profile.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack), React 19 |
| State | Redux Toolkit Query, React Redux |
| Data | axios + axios-observable (RxJS), class-transformer |
| i18n | next-intl |
| Styling | SCSS Modules |

## Code highlights

- [`app/[locale]/owner/[id]/page.tsx`](app/%5Blocale%5D/owner/%5Bid%5D/page.tsx) — server component: three parallel ISR-tagged fetches, `generateStaticParams`, and a `'use server'` locale-aware redirect.
- [`libs/user/features/public-berth-owner-info/src/lib/component.tsx`](libs/user/features/public-berth-owner-info/src/lib/component.tsx) — the server/client boundary: hydrates the prefetched payload and keeps using it until RTK Query has a cache entry of its own.
- [`libs/user/features/user-info-layout/src/lib/hooks/use-reviews.ts`](libs/user/features/user-info-layout/src/lib/hooks/use-reviews.ts) — custom hook holding the state of a paginated, filterable collection; filters and page live in one object, and a new sort order resets to page 1.
- [`libs/data-access/api/src/entity-api.ts`](libs/data-access/api/src/entity-api.ts) — the `createEntityApi` factory behind `berthApi` and `userReviewApi`: one paginated `search` endpoint per entity, class-transformer response mapping, cache tags from the returned ids.
