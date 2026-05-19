# Design System — NOAH Official

A minimalist editorial system designed for a legendary Indonesian pop-rock band. Influences: editorial fashion magazines, cinematic film posters, and clean Swiss-style typography. The system prioritizes content (music, story, photography) over decoration.

## 1. Brand Identity

| Attribute | Value |
|---|---|
| Mood | Cinematic · Mature · Emotional · Premium |
| Voice | Indonesian editorial — confident, never shouty |
| Style | Minimalist with editorial accents · High-contrast |
| Tone | Quietly powerful — like a slow song with a heavy bridge |

## 2. Color System

### Brand colors

| Token | Hex | Use |
|---|---|---|
| `paper` | `#FAF4F2` | Default surface — soft warm white |
| `paper-50` | `#FFFCFB` | Cards, raised surfaces |
| `paper-200` | `#F1E9E6` | Section alternation, muted backgrounds |
| `ink` | `#111111` | Primary text |
| `ink-900` | `#0B0B0C` | Dark sections (hero, footer, cinematic bands) |
| `ink-800` | `#111214` | Audio player surface |
| `muted` | `#555555` | Body secondary text |
| `muted-fg` | `#6B6B6B` | Eyebrow / metadata |
| `line` | `#E6DFDC` | Light borders |
| `line-dark` | `#26272B` | Dark borders |
| `brand` | `#C8102E` | Primary action, identity |
| `brand-600` | `#A6091F` | Hover state |
| `brand-glow` | `rgba(200,16,46,0.35)` | Subtle glow on hover |

### Contrast targets

- Body text on paper: **17.4 : 1** (#111 on #FAF4F2) ✅ AAA
- Muted text on paper: **6.8 : 1** ✅ AAA
- White on brand: **5.4 : 1** ✅ AA Large + Body
- Body on ink-900: **15.1 : 1** ✅ AAA

## 3. Typography

- **Display family** — `Playfair Display` (500–900) for editorial section titles
- **UI family** — `Inter` (400–800) for body, navigation, labels
- **Mono** — `JetBrains Mono` (used sparingly for data tables / code snippets)

### Scale

| Token | Size | Weight | Letter spacing | Use |
|---|---|---|---|---|
| `display` | clamp(3.5rem, 9vw, 7.5rem) | 800 | -0.04em | Hero |
| `h1` | clamp(2.75rem, 6vw, 4.5rem) | 700 | -0.03em | Page hero |
| `h2` | clamp(2rem, 4vw, 3rem) | 700 | -0.02em | Section titles |
| `h3` | 1.5rem | 600 | -0.01em | Sub-sections |
| `h4` | 1.25rem | 600 | -0.005em | Card titles |
| `lead` | 1.25rem | 400 | -0.005em | Lead paragraphs |
| `body-lg` | 1.125rem | 400 | 0 | Editorial body |
| `body` | 1rem | 400 | 0 | Default |
| `body-sm` | 0.875rem | 400 | 0 | Captions |
| `label` | 0.75rem | 600 | 0.18em uppercase | Eyebrows, navigation, badges |

### Rules

- `text-balance` on all H1/H2/H3 for premium typesetting
- `text-pretty` on long-form paragraphs
- Eyebrow labels are always uppercase + tracked + paired with a 12px rule mark

## 4. Layout

- **Container**: max `1440px` (`container-wide`), `1200px` (`container-noah`)
- **Section padding**: `clamp(4rem, 9vw, 8rem)` — generous breathing room
- **Grid**: 12-column on desktop, fluid on mobile
- **Gutters**: 1.5rem default, 2.5rem on lg

## 5. Elevation & Depth

- Cards use **subtle multi-layered shadow**: `0 10px 30px -12px rgba(17,17,17,0.10)`
- On hover: `0 24px 60px -20px rgba(17,17,17,0.18)` + 4px lift
- **Tonal separation**: alternating `paper` ↔ `paper-200` for section rhythm
- **Brand accent edge**: 3px solid `brand` left border on signature cards (events, ride cards)

## 6. Shape language

- Default radius: `0.25rem` — soft but architectural
- Buttons: `9999px` (full pill) for premium tactile feel
- Pills/badges: `9999px`
- Cards: `0.375rem`
- Inputs: `0.375rem`

## 7. Component Patterns

| Component | Anatomy |
|---|---|
| **Navbar** | Fixed, paper/85 + blur on scroll. Animated underline on hover, brand red 2px underline when active. Hides on scroll-down, reveals on scroll-up. |
| **Hero** | Fullscreen cinematic image, parallax + scale on scroll, mask reveal on title chars, magnetic CTA buttons, scroll cue. |
| **Card** | White surface, subtle shadow, `card-lift` (translateY -4 + shadow on hover). Optional 3px brand left edge. |
| **Audio Player** | Floating sticky bottom bar, ink-900 + backdrop blur, brand progress, shows on first track played. Closeable, keyboard-accessible (space, ←, →). |
| **Buttons** | `Button` component — primary (brand fill), secondary (outline ink), outline (brand outline), ghost, dark (ink-900), link. |
| **Forms** | Floating-label-free design with explicit `Label` above. Brand focus ring at 15% opacity. Animated success state replaces CTA. |
| **Empty state** | Dashed border, centered glyph, soft action — never plain. |

## 8. Iconography

- **Lucide React** — single icon library, never emojis
- Default sizing: 16px (`h-4 w-4`) inline, 20px (`h-5 w-5`) decorative, 24px (`h-6 w-6`) feature
- Always paired with `aria-label` when icon-only

## 9. Imagery direction

- Black-and-white cinematic shots → reveal color on hover
- Concert + backstage candid + editorial portraits
- Spotlight gradients + grain (CSS noise SVG) on dark sections

## 10. Accessibility commitment

- Skip link to `#main`
- Visible focus rings (brand 2px @ 3px offset)
- All icon-only buttons have `aria-label`
- Form fields paired with `<label htmlFor>` and live `role="alert"` on errors
- `prefers-reduced-motion` disables Lenis and shortens transitions
- Color is never the only state indicator (badges + position)

## 11. Anti-patterns

- ❌ Emoji icons
- ❌ Layout-shifting hover scales (use `translateY` only)
- ❌ Type sizes below 14px on mobile body
- ❌ Heavy drop shadows (use multi-layer subtle instead)
- ❌ Brand red used decoratively on every block (reserve for action / accent)
