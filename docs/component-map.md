# Component Map — NOAH Official

The complete inventory of UI primitives, domain components, and sections.

## Layout

| Component | Path | Notes |
|---|---|---|
| `Navbar` | `components/layout/Navbar.tsx` | Fixed, scroll-aware (hide on scroll-down), with animated underline + lang toggle + cart count |
| `MobileNav` | `components/layout/MobileNav.tsx` | Full-screen panel, slide-down with stagger nav links |
| `Footer` | `components/layout/Footer.tsx` | Dark, 12-column, social, legal, navigation columns |
| `PageHeader` | `components/layout/PageHeader.tsx` | Reusable hero for inner pages with breadcrumbs |

## UI Primitives

| Component | Path |
|---|---|
| `Button` | `components/ui/Button.tsx` (variants: primary, secondary, outline, ghost, dark, link) |
| `MagneticButton` | `components/ui/MagneticButton.tsx` |
| `Input` | `components/ui/Input.tsx` |
| `Textarea` | `components/ui/Textarea.tsx` |
| `Label` | `components/ui/Label.tsx` |
| `Select` | `components/ui/Select.tsx` (Radix) |
| `Accordion` | `components/ui/Accordion.tsx` (Radix) |
| `Card` / `CardAccent` | `components/ui/Card.tsx` |
| `Badge` | `components/ui/Badge.tsx` (variants: default, brand, outline, dark, limited, muted) |
| `EmptyState` | `components/ui/EmptyState.tsx` |
| `FilterTabs` | `components/ui/FilterTabs.tsx` |
| `SectionHeader` | `components/ui/SectionHeader.tsx` |

## Animation

| Component | Path | Use |
|---|---|---|
| `SmoothScrollProvider` | `components/animation/SmoothScrollProvider.tsx` | Mounts Lenis |
| `PageTransition` | `components/animation/PageTransition.tsx` | Routes fade + slide |
| `Reveal` / `RevealItem` | `components/animation/Reveal.tsx` | Scroll-triggered stagger fade-up |
| `AnimatedText` | `components/animation/AnimatedText.tsx` | Word/char mask reveal |
| `ParallaxImage` | `components/animation/ParallaxImage.tsx` | Clip-path mask + Y parallax |
| `CountUp` | `components/animation/CountUp.tsx` | Number count animation on enter |

## Sections (Home)

| Component | Path |
|---|---|
| `Hero` | `components/sections/Hero.tsx` |
| `Marquee` | `components/sections/Marquee.tsx` |
| `AboutPreview` | `components/sections/AboutPreview.tsx` |
| `MusicShelf` | `components/sections/MusicShelf.tsx` |
| `UpcomingPreview` | `components/sections/UpcomingPreview.tsx` |
| `NewsPreview` | `components/sections/NewsPreview.tsx` |
| `CommunityCTA` | `components/sections/CommunityCTA.tsx` |
| `NewsletterFeed` | `components/sections/NewsletterFeed.tsx` |
| `Timeline` | `components/sections/Timeline.tsx` (used on Cerita Band) |

## Domain Cards

| Component | Domain | Path |
|---|---|---|
| `AlbumCard` | Music | `components/cards/AlbumCard.tsx` |
| `EventCard` | Tour | `components/cards/EventCard.tsx` |
| `NewsCard` | Editorial | `components/cards/NewsCard.tsx` (default + featured variants) |
| `ProductCard` | Shop | `components/cards/ProductCard.tsx` (grid + limited variants) |
| `MemberCard` | Band | `components/cards/MemberCard.tsx` |
| `ChapterCard` | Community | `components/cards/ChapterCard.tsx` |
| `CommunityEventCard` | Community | `components/cards/CommunityEventCard.tsx` |
| `FanArtworkCard` | Community | `components/cards/FanArtworkCard.tsx` |

## Forms

| Form | Path | Fields |
|---|---|---|
| `NewsletterForm` | `components/forms/NewsletterForm.tsx` | email |
| `BookingForm` | `components/forms/BookingForm.tsx` | name, email, company, eventType, date, message |
| `SubmissionForm` | `components/forms/SubmissionForm.tsx` | name, email, category, file, message |
| `ContactForm` | `components/forms/ContactForm.tsx` | name, email, subject, message |

## Music

| Component | Path |
|---|---|
| `AudioPlayer` | `components/music/AudioPlayer.tsx` (sticky bottom bar with keyboard shortcuts) |

## Hooks

| Hook | Path |
|---|---|
| `useScrollDirection` | `hooks/useScrollDirection.ts` |
| `useAudioPlayer` | `hooks/useAudioPlayer.ts` |
| `usePrefersReducedMotion` | `hooks/usePrefersReducedMotion.ts` |

## State

| Store | Path | Persistence |
|---|---|---|
| `useAudioStore` | `store/audio-store.ts` | in-memory |
| `useCartStore` | `store/cart-store.ts` | localStorage (`noah-cart`) |

## Data

All page content is data-driven — see `data/`:

```
data/
├── albums.ts        # 6 albums + singles
├── events.ts        # archive events + setlist + management
├── members.ts       # active + alumni + milestones + achievements + inspirations
├── community.ts     # stories + fan artworks + chapters + events
├── products.ts      # 8 products + 2 limited editions + categories
├── news.ts          # 6 news + media items + gallery + press kit
└── navigation.ts    # primary + footer + social links
```
