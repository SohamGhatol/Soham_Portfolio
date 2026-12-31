# Design System — Soham Ghatol Editorial Engineering Portfolio

## 1. Visual Direction
- **Aesthetic:** Editorial software engineering — restrained, typography-driven, asymmetrical 12-column layouts, hairline structural rules, generous whitespace, and zero decorative clutter.
- **Avoid:** Glassmorphism blurs, neon glows, floating particle canvases, repetitive rounded card grids, and purple/blue gradients.

## 2. Colour Tokens (`src/styles/globals.css`)
### Dark Mode (Default)
- `--background`: `#101112` (primary canvas)
- `--surface`: `#181818` (secondary surface)
- `--elevated`: `#222325` (hover / active surface)
- `--foreground`: `#F5F5F5` (primary ink)
- `--muted`: `#B0AEA8` (secondary body)
- `--muted-foreground`: `#999999` (captions / metadata)
- `--border`: `#2A2C2E` / `--border-strong`: `#383838` (1px hairline dividers)
- `--primary`: `#FF7900` (burnt-orange signal) / `--primary-hover`: `#E56A00`

### Light Mode (`.light`)
- `--background`: `#F6F5F2`
- `--surface`: `#FFFFFF`
- `--elevated`: `#ECEAE4`
- `--foreground`: `#141517`
- `--muted`: `#525252`
- `--muted-foreground`: `#666666`
- `--border`: `rgba(16, 17, 18, 0.10)` / `--border-strong`: `rgba(16, 17, 18, 0.20)`
- `--primary`: `#E06300` / `--primary-hover`: `#C85600`

## 3. Typography (`src/app/layout.tsx` + `tailwind.config.ts`)
- **Display / Headings (`font-heading`):** `Space Grotesk` (`--font-space`), tight tracking (`-0.02em` to `-0.03em`), `overflow-wrap: break-word`.
- **Body (`font-sans`):** `Inter` (`--font-inter`), `16px` base, `65ch–75ch` measure.
- **Technical / Data (`font-mono`):** `JetBrains Mono` (`--font-jetbrains`), reserved for code, dates, measurements, and tabular numerals (`tabular-nums`).

## 4. Layout, Spacing & Motion
- **Container:** `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` (1280px cap; gutters expand on 1920px+ screens).
- **Rhythm:** Consistent section vertical rhythm (`py-16 sm:py-24`) separated by 1px `--border-strong` horizontal rules where appropriate.
- **Accessibility & Craft:** `overflow-x: clip` on `html`/`body`, instant `:focus-visible` outline (`2px solid var(--primary)`), and `prefers-reduced-motion: reduce` support.
