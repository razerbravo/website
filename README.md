# JG Scripts website recreation

A Next.js App Router and TypeScript recreation of the JG Scripts storefront, with shared layout, typed page definitions, Google fonts, local imagery, and legacy gift-card redirects.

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

- `app/layout.tsx` defines the shared HTML shell, header, footer, and global styles.
- `app/page.tsx` and `app/[...slug]/page.tsx` render the canonical routes from `lib/pages.ts`.
- `app/cart/page.tsx` renders the original-style shopping cart at `/cart`.
- `components/cart-provider.tsx` manages unique packages, gift details, and saved codes; `components/cart-preview.tsx` provides the original desktop dropdown and mobile sheet.
- `components/site-interactions.tsx` wires the captured page controls to React behavior.
- `components/ui/` contains live resource-monitor and mileage UI components.
- `lib/fonts.ts` loads Plus Jakarta Sans and JetBrains Mono with `next/font/google`.
- `lib/pages.ts` and `lib/metadata.ts` define typed routes and per-page social metadata.
- `components/pages/` contains the typed page components.
- `components/site-header.tsx` and `components/site-footer.tsx` contain the shared navigation and footer.
- `app/globals.css` contains the combined site styles.
- `public/assets/` contains the local images and brand assets.
- `next.config.ts` redirects the four legacy `/scripts/gift-card-*` URLs to their canonical gift-card pages.
