# InfluencerSearch

A modern influencer discovery dashboard built with React 19, TypeScript, Vite, and Tailwind CSS v4.

---

## Features

- **Multi-platform search** — Browse top creators on Instagram, YouTube, and TikTok
- **Real-time filtering** — Case-insensitive search across username and full name
- **Profile detail page** — Engagement stats, follower counts, platform links
- **Add to List** — Save influencers to a persistent sidebar list
  - Duplicate prevention
  - Remove individual entries or clear all
  - Persisted in `localStorage` via Zustand persist middleware (survives page refresh)
- **Responsive layout** — Works on mobile, tablet, and desktop
- **Accessible** — ARIA roles, keyboard navigation, focus rings
- **Loading skeletons** and empty state illustrations

---

## Changes Made

### Bugs Fixed

| Bug | Location | Fix |
|-----|----------|-----|
| Case-sensitive username search | `dataHelpers.ts` | Added `.toLowerCase()` on both sides |
| Duplicate `formatFollowers` function | `ProfileCard`, `ProfileDetailPage` | Deleted local copies; use shared `formatCount` from `formatters.ts` |
| Engagement rate off by 100× | `ProfileDetailPage` | Was `rate * 10000`; fixed to `rate * 100` via `formatEngagementRate` |
| Stale closure on `clickCount` | `SearchPage` | Removed entirely — was unused debug state causing unnecessary re-renders |
| `react-beautiful-dnd` peer conflict | `package.json` | Removed unused package (was blocking npm installs on React 19) |
| YouTube profiles missing `username` | `UserProfileSummary` type | Made `username` optional; added `resolveUsername()` utility |
| Inline `data-search` attribute | `ProfileCard` | Removed — pointless DOM attribute |
| `SearchBar` component unused | Entire project | Now used properly in `SearchPage` |

### Architecture

- **Zustand store** (`src/store/useListStore.ts`) — Single global store for `list[]` and `drawerOpen` state, replaces any Context usage. Persists `list` to localStorage via `persist` middleware.
- **`resolveUsername()`** — Centralized helper that returns `username ?? handle ?? custom_name` for YouTube profiles that lack a `username` field.
- **Renamed `formatFollowers` → `formatCount`** — More semantically accurate, also used for view counts, comments, etc.

### UI Redesign

- Full SaaS dashboard aesthetic using Tailwind utility classes
- Hero gradient banner with decorative blobs
- Platform filter pills with icons (SVG inline, no icon library needed)
- Profile cards with hover lift effect, platform badge overlay, and progressive "Add" button reveal
- Sticky navbar with badge counter on "My List" button
- Side drawer with slide-in animation for the saved list
- Skeleton loading cards
- Empty states with illustrated icons and helpful copy
- Profile detail page with stat grid cards

### Performance

- `useMemo` for `extractProfiles` and `filterProfiles` — prevents re-running on every keystroke if platform hasn't changed
- `useCallback` on all event handlers passed as props
- `React.memo` on `ProfileCard`, `ProfileList`, `PlatformFilter`, `SearchBar`, `VerifiedBadge`, `MyListDrawer`
- Avatar `loading="lazy"` for below-fold images

---

## Libraries Added

| Package | Version | Purpose |
|---------|---------|---------|
| `zustand` | ^5.0.6 | Global state management with persist middleware |

### Libraries Removed

| Package | Reason |
|---------|--------|
| `react-beautiful-dnd` | Was never used and caused peer dependency conflict with React 19 |

---

## Trade-offs

- **No real API** — All data comes from static JSON files in `src/assets/data/`. A real implementation would replace `dataHelpers.ts` with API calls (e.g. using React Query).
- **Profile detail only for 6 users** — Only the profiles with matching JSON files in `/profiles` return data; others show a "not found" state. This matches the original design.
- **No drag-and-drop reorder** — `react-beautiful-dnd` was removed due to React 19 incompatibility and was never implemented. Could be replaced with `@dnd-kit/core` in the future.
- **Tailwind v4** — Uses the new Vite plugin approach (`@import "tailwindcss"` in CSS). No `tailwind.config.js` needed but some older ecosystem tooling may not support it.

---

## Future Improvements

- Replace static JSON with a real REST/GraphQL API using TanStack Query for caching, pagination, and loading states
- Add sorting (by followers, engagement rate, etc.)
- Add `@dnd-kit/core` for reordering the saved list via drag-and-drop
- Export saved list as CSV
- Add dark mode using Tailwind's `dark:` variant
- Add influencer comparison view (side-by-side stat cards)
- End-to-end tests with Playwright

---

## How to Run

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Production build
npm run build

# Preview production build locally
npm run preview
```

Requires **Node.js ≥ 18**.

---

## Deployment

Deploy the `dist/` folder to any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages).

For Vercel:
```bash
npx vercel --prod
```

Deployment link: _[Add your deployment URL here after deploying]_
