# Deployment Guide — NOAH Official

## ✦ One-Click Vercel Deployment

The project is Vercel-ready out of the box.

```bash
# Install Vercel CLI (optional)
npm i -g vercel

# From project root
vercel
```

Or push to a GitHub repo and import via **vercel.com/new** — Vercel auto-detects Next.js 15.

## ✦ Environment Variables

The demo build does **not** require any environment variables. When wiring real services:

| Key | Use |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Override `SITE_CONFIG.url` |
| `NEXT_PUBLIC_GA_ID` | Google Analytics |
| `RESEND_API_KEY` | Forwarding form submissions to email |
| `STRIPE_PUBLIC_KEY` / `STRIPE_SECRET_KEY` | Payment if you graduate the cart from mock to real |

Update `lib/seo.ts` `SITE_CONFIG.url` to match your production domain.

## ✦ Image Domains

Configured in `next.config.mjs`:

- `images.unsplash.com` (placeholders)
- `lh3.googleusercontent.com` (legacy assets)
- `picsum.photos` (fallback)

Add real production CDNs (e.g., `cdn.noah-band.com`) when replacing placeholder imagery.

## ✦ Replacing placeholder assets

1. Hero & cinematic shots → swap URLs in `components/sections/Hero.tsx`, `AboutPreview.tsx`, etc.
2. Album covers → update `data/albums.ts`
3. Member photos → update `data/members.ts`
4. Product images → update `data/products.ts`
5. Press-kit downloads → drop real PDFs/ZIPs in `public/press/` and update `data/news.ts`
6. Replace `public/og/og-default.jpg` for social sharing.

## ✦ Pre-launch Checklist

- [ ] Update `SITE_CONFIG.url` in `lib/seo.ts`
- [ ] Replace `og-default.jpg` (1200×630) in `/public/og/`
- [ ] Add `favicon.ico`, `apple-touch-icon.png` in `/public/`
- [ ] Update social links in `data/navigation.ts`
- [ ] Wire form submissions (currently mock 700-800ms delays)
- [ ] Add real audio sources (currently simulated progress in `useAudioPlayer.ts`)
- [ ] Run `npm run build` and inspect `route` table — all 8 pages should pre-render statically
- [ ] Run **Lighthouse** on the production URL — target 90+ across the board

## ✦ Performance Tips

The codebase is already optimized for Lighthouse 90+. To squeeze more:

1. **Replace Unsplash URLs** with self-hosted, properly sized variants (next/image will handle responsive `srcset`).
2. **Enable image priority** carefully — currently set on Hero only.
3. **Tree-shake icons**: `optimizePackageImports` is already enabled for `lucide-react` and `framer-motion`.
4. **Audit fonts** — fonts use `display: swap` and `next/font` for self-hosting.

## ✦ Lighthouse Targets

| Category | Target |
|---|---|
| Performance | ≥ 90 |
| Accessibility | ≥ 95 |
| Best Practices | ≥ 95 |
| SEO | 100 |

The site implements complete metadata, OG/Twitter tags, JSON-LD `MusicGroup` / `WebSite` / `BreadcrumbList` / `ItemList<MusicEvent>`, semantic HTML, and accessible forms.

## ✦ Troubleshooting

| Problem | Fix |
|---|---|
| Lenis "not defined" SSR errors | Ensure `SmoothScrollProvider` only mounts in `useEffect` (already implemented) |
| Audio player not appearing | Click play on any album / single — the player only appears when there's a track |
| Cart not persisting | Persist key is `noah-cart`. Clear localStorage if migrating schema |
| Build fails on missing env | None required for demo. Add the env vars listed above only when needed |

## ✦ License

MIT for code; band IP belongs to its rightful owners.
