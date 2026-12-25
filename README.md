# JG Scripts website recreation

A Next.js App Router and TypeScript recreation of the JG Scripts storefront, with shared layout, typed page definitions, local fonts and imagery, and legacy gift-card redirects.

## Development

```bash
npm install
npm run dev
```

## Verification

```bash
npm run typecheck
npm run build
```

## Structure

- `app/layout.tsx` defines the shared HTML shell, header, footer, fonts, and global styles.
- `app/page.tsx` and `app/[...slug]/page.tsx` render the canonical routes from `lib/pages.ts`.
- `components/pages/` contains the typed page components.
- `components/site-header.tsx` and `components/site-footer.tsx` contain the shared navigation and footer.
- `public/assets/` contains the local images, fonts, brand assets, and stylesheets.
- `next.config.ts` redirects the four legacy `/scripts/gift-card-*` URLs to their canonical gift-card pages.
