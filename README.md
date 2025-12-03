# Gallery Infinite Scroll

React + TypeScript application that consumes the Unsplash API to display a photo gallery with **infinite scrolling**, debounced search and a detail modal. Remote state is handled by React Query, while key parameters (current search and selected photo) stay in sync with the URL via `nuqs`, making every view shareable.

![Demo](public/vite.svg)

## Key features

- **Random browsing or search**: no query means random photos; typing switches to Unsplash `/search/photos` with real pagination.
- **True infinite scroll**: `IntersectionObserver` plus `useInfiniteQuery` keep loading more images as the sentinel enters the viewport.
- **URL synchronization**: both the search term (`q`) and the selected photo (`photoId`) live in the query string so links stay stateful.
- **Rich detail modal**: clicking a card opens a Radix UI dialog with description, author info, likes and technical data.
- **Thoughtful UX**: 400 ms debounce to avoid extra calls, loading/empty states, floating “back to top” button, and React Query Devtools support.

## Stack and key dependencies

- **Frontend**: React 19, TypeScript, Vite 7.
- **Remote state**: @tanstack/react-query + Devtools.
- **URL state sync**: `nuqs`.
- **UI & styling**: Tailwind CSS 4, Shadcn, lucide-react, react-icons.
- **Utilities**: `clsx`, `tailwind-merge`, custom hooks (`useDebounce`, `useInfiniteScroll`, `useBackToTop`).

## Prerequisites

- Node.js ≥ 20.
- PNPM (project includes `pnpm-lock.yaml`).
- An account on [Unsplash Developers](https://unsplash.com/developers) to obtain an access key.

## Environment variables

Create a `.env` (or `.env.local`) file in the project root:

```bash
VITE_UNSPLASH_ACCESS_KEY=<your_unsplash_access_key>
```

Without this key the app will fail during the first fetch.

## Installation and scripts

```bash
pnpm install      # install dependencies
pnpm dev          # start Vite in dev mode
pnpm build        # production build (tsc + vite build)
pnpm preview      # serve the generated build
pnpm format       # format with Biome
pnpm lint         # lint + automated fixes
pnpm check        # lint + format + extra validations
```

## App flow

1. `GalleryPage` manages the search box, syncs params with `nuqs`, and decides between `random` or `search` mode.
2. `useImageSearch` wraps the Unsplash calls and exposes a flattened photo array plus React Query states.
3. `useInfiniteScroll` observes the sentinel at the bottom of the grid and triggers `fetchNextPage`.
4. `ImageGrid` renders `ImageCard` components that reveal author info and likes on hover.
5. `ImageModal` leverages Radix Dialog to showcase the selected photo with metadata.
6. `BackToTopButton` listens to scroll and appears after 400 px.

## Project structure

```
src/
├── components/
│   ├── gallery/         # Header, grid, card, modal, sentinel, back-to-top
│   └── ui/dialog.tsx    # Radix Dialog wrapper
├── hooks/               # useDebounce, useImageSearch, useInfiniteScroll, etc.
├── lib/
│   └── unsplash/        # Types, adapters and fetchers for the API
├── pages/
│   └── GalleryPage.tsx  # Main view
├── App.tsx              # Mounts the page
└── main.tsx             # React Query + Nuqs + Devtools
```

## Notes and next steps

- Theme switching (light/dark) or extra filters (orientation, colors) would be natural enhancements.
- Random mode currently fetches 6 photos per batch and search mode uses 12 per page; tweaking this affects payload size and cadence.
- Consider edge caching or a backend proxy if you need to hide the Unsplash key in production.

Ready to go: run `pnpm dev`, type your favorite topic, and start discovering photos.
