# Field Notes

A minimal, modern blog scaffold built with Vite, React, TypeScript, and React Router. Clean typography (Fraunces + Inter), light/dark theme with no flash-of-wrong-theme, tag filtering, and a couple of sample posts to start from.

## Getting started

```bash
npm install
npm run dev
```

## Adding a post

Posts live in `src/data/posts.ts` as plain objects — no CMS or build step required:

```ts
{
  slug: 'my-new-post',
  title: 'My new post',
  date: '2026-07-01',
  excerpt: 'A short summary shown on the homepage.',
  tags: ['Notes'],
  readingTime: '3 min read',
  content: `
    <p>Post body as HTML.</p>
    <h2>A heading</h2>
    <p>Another paragraph.</p>
  `,
}
```

New posts automatically show up on the homepage, in tag filters, and in the prev/next pagination on post pages.

## Structure

- `src/pages` — route-level views (`Home`, `PostPage`, `About`, `NotFound`)
- `src/components` — `Header`, `Footer`, `PostCard`, `ThemeToggle`
- `src/data/posts.ts` — post content and metadata
- `src/hooks/useTheme.ts` — light/dark theme persisted to `localStorage`
- `src/index.css` — theme variables and all styling

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — type-check and build for production
- `npm run preview` — preview the production build
- `npm run lint` — run Oxlint
