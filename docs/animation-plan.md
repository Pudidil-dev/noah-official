# Animation Plan — NOAH Official

A premium, restrained animation system. **Animation is meaning, not decoration.**

## 1. Stack

- **Framer Motion** — page transitions, micro-interactions, hover, scroll reveals, layout animations
- **GSAP** (loaded on demand for ScrollTrigger-style scenes — used in `Timeline` via Framer's `useScroll`)
- **Lenis** — smooth scrolling, automatically disabled if `prefers-reduced-motion`

## 2. Easing & Timing

```ts
easeOutExpo  : [0.22, 1, 0.36, 1]   // primary cinematic curve
easeOutCubic : [0.33, 1, 0.68, 1]   // micro-interactions
easeInOutCubic : [0.65, 0, 0.35, 1] // continuous loops
```

| Use | Duration |
|---|---|
| Micro hover (color, opacity) | 200ms |
| Card lift, button magnetic | 300–500ms |
| Section reveal (fade-up) | 700ms |
| Mask reveal (image clip) | 1000–1100ms |
| Hero entrance stagger | 700–850ms with 50–60ms delay between chars |

## 3. Global behaviors

| Behavior | Implementation |
|---|---|
| Smooth scroll | `Lenis` (1.05s duration, custom easing) |
| Page transition | `PageTransition` wraps each page — fade + 8px slide |
| Navbar hide/show | `useScrollDirection` — translateY -110% on scroll-down, return on scroll-up |
| Nav active underline | 2px brand red underline via `nav-active` |
| Nav hover underline | `animated-underline` — origin-right scale-x 0 → origin-left scale-x 1 |
| Magnetic button | Cursor offset spring (k=220, d=18) with inner counter-translation |

## 4. Page-specific animations

### Home

| Element | Animation |
|---|---|
| Hero background | `useScroll` parallax (translateY 0 → 30%, scale 1 → 1.08) |
| Hero title chars | Mask + slide-up stagger (60ms delay), 1s duration |
| Hero subtext | Fade-up @ 0.65s delay |
| CTA buttons | Sequential fade-up (0.8s, 0.95s, 1.1s) |
| Marquee | Continuous translateX -50% over 35s |
| About image | `ParallaxImage` — clip-path mask reveal + parallax y |
| Music shelf | Stagger fade-up with `Reveal` |
| Newsletter feed | 4-image grid stagger |

### Cerita Band

- Editorial drop-cap "B" reveal
- Timeline: vertical line draws via `useTransform` on scroll progress
- Member cards: image scale 1 → 1.04 + grayscale → color on hover, brand glow ring
- Achievements: `CountUp` from 0 to target on enter
- Inspirations tags: hover border + text color shift

### Diskografi

- Filter tabs: `layoutId` shared transition for active pill
- Album grid: `motion layout` for filter changes
- Album cards: scale 1.05 image + lift + play button reveal on hover
- Singles table rows: row hover background + brand text shift

### Tur & Event

- Hiatus banner: radial gradient fade-in
- Empty state: glyph + dashed border (intentional, never plain)
- Archive cards: 3px brand edge, image scale on hover
- Setlist accordion: smooth open/close (Radix) with chevron rotation

### Sahabat NOAH

- Red hero: spotlight radial gradient + grain
- Stats: `CountUp` with 1.6s duration
- Story cards: stagger reveal, italic blockquote with quote glyph
- Fan artwork: scale + gradient overlay on hover, like badge

### Toko

- Campaign hero: split background image with gradient mask
- Filter sidebar: brand red dot indicator on active
- Product cards: scale 1.06 image, slide-in "Add to cart" CTA
- Limited edition cards: 2-up dark cards with badge + remaining counter

## 5. Reduced Motion

When `prefers-reduced-motion: reduce`:

- Lenis is destroyed (native scroll only)
- All transitions clamped to 0.01ms via `@media` rule in `globals.css`
- `MagneticButton` no-ops cursor offset
- `usePrefersReducedMotion` hook available for component-level decisions

## 6. Performance Rules

- Animate only `transform` and `opacity` (no width/height/top/left)
- Use `will-change: transform` only on long-running animated elements
- Lazy-load video / heavy media; use `next/image` for all imagery
- `viewport={{ once: true, amount: 0.25 }}` on scroll reveals to avoid re-fires
- `requestAnimationFrame` for the audio progress simulator (not setInterval)
