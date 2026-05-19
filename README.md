# NOAH Official — Premium Band Website

> Official Indonesian legendary pop-rock band — built with Next.js 15, TypeScript, Tailwind CSS, Framer Motion, GSAP, and Lenis. Premium, cinematic, production-ready.

## ✦ Highlights

- **Next.js 15 App Router** with React 19 server components by default
- **Strong identity**: black, soft warm white (`#FAF4F2`), refined deep red (`#C8102E`)
- **Editorial typography**: Playfair Display for display headings, Inter for UI
- **Cinematic animation system**: Framer Motion + GSAP scroll concepts + Lenis smooth scroll
- **Functional mock audio player** with global Zustand state and keyboard shortcuts
- **Functional mock cart** with localStorage persistence (Zustand `persist`)
- **Forms**: React Hook Form + Zod validation, accessible error feedback
- **SEO**: Metadata API, OG/Twitter cards, MusicGroup / WebSite / Event / Breadcrumb JSON-LD
- **Accessibility**: keyboard nav, focus rings, skip link, `prefers-reduced-motion`
- **Vercel deployment-ready**

## ✦ Pages

1. `/` — Home (cinematic hero, marquee, about, music shelf, hiatus, news, community, newsletter)
2. `/cerita-band` — About (editorial intro, milestones timeline, active members, alumni, achievements, legacy)
3. `/diskografi` — Discography (era + type filters, album grid, singles table, audio player)
4. `/tur-event` — Tour & Events (hiatus banner, empty state, archive, setlist accordion, booking, rider)
5. `/berita-media` — News & Media (featured, grid, behind the scenes, gallery, press kit)
6. `/sahabat-noah` — Community (red hero, count-up stats, stories, fan art, chapters, events, submission)
7. `/toko` — Shop (campaign hero, category sidebar, grid, limited edition, newsletter)
8. `/contact` — Contact (form, management info)

## ✦ Tech Stack

| Domain | Tooling |
|---|---|
| Framework | Next.js 15 (App Router) · React 19 |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS · `tailwindcss-animate` · `class-variance-authority` |
| Components | shadcn-style primitives · Radix UI (Accordion, Select, Label) |
| Animation | Framer Motion · GSAP · Lenis |
| State | Zustand (audio + cart, with `persist`) |
| Forms | React Hook Form · Zod |
| Icons | Lucide React |
| SEO | Metadata API · JSON-LD (`schema.org`) |

## ✦ Get Started

```bash
# 1. Install
npm install

# 2. Dev
npm run dev
# → http://localhost:3000

# 3. Type-check
npm run typecheck

# 4. Lint
npm run lint

# 5. Production build
npm run build
npm run start
```

## ✦ Project Structure

```
noah-official/
├── app/                      # Next.js App Router pages
│   ├── layout.tsx            # Root layout, fonts, providers, JSON-LD
│   ├── page.tsx              # Home
│   ├── cerita-band/          # About
│   ├── diskografi/           # Discography (server + client)
│   ├── tur-event/            # Tour & Events
│   ├── berita-media/         # News & Media
│   ├── sahabat-noah/         # Community
│   ├── toko/                 # Shop (server + client)
│   └── contact/              # Contact
├── components/
│   ├── animation/            # Reveal, AnimatedText, ParallaxImage, CountUp, providers
│   ├── cards/                # AlbumCard, ProductCard, MemberCard, NewsCard, etc.
│   ├── forms/                # NewsletterForm, BookingForm, SubmissionForm, ContactForm
│   ├── layout/               # Navbar, MobileNav, Footer, PageHeader
│   ├── music/                # AudioPlayer
│   ├── sections/             # Hero, Marquee, AboutPreview, Timeline, etc.
│   └── ui/                   # Button, MagneticButton, Input, Textarea, Card, Badge, etc.
├── data/                     # Albums, events, products, news, members, community, navigation
├── hooks/                    # useScrollDirection, useAudioPlayer, usePrefersReducedMotion
├── lib/                      # utils, seo, animation, schema
├── store/                    # audio-store, cart-store
├── styles/                   # globals.css
└── docs/                     # design-system, animation-plan, component-map, deployment-guide
```

## ✦ Design Tokens (excerpt)

```ts
ink:    "#111111"    // primary text
paper:  "#FAF4F2"    // background
brand:  "#C8102E"    // deep red
ink-900:"#0B0B0C"    // dark sections
muted:  "#555555"    // secondary text
line:   "#E6DFDC"    // borders
```

See `docs/design-system.md` for the full system.

## ✦ Deployment

- One-click on **Vercel** — no env vars required for the demo build.
- See `docs/deployment-guide.md` for staging, env, image domains, and asset replacement.

## ✦ License

Code: MIT (template). All NOAH band assets, names, lyrics, and likenesses remain property of their respective owners. This is a demonstration build using realistic placeholder content.
