# Borcelle — Luxury Florist Website

> "Luxury Florals for Bold Souls."

A production-ready, animation-heavy luxury florist website built with Next.js 15, TypeScript, Tailwind CSS v4, and Framer Motion.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Tech Stack

| Tool | Version | Role |
|------|---------|------|
| Next.js | 15 | App Router, Image optimisation |
| TypeScript | 5 | Strict mode |
| Tailwind CSS | v4 | CSS-first config, custom theme |
| Framer Motion | 11 | All animations |
| Zustand | 5 | Gallery lightbox + mobile menu state |
| lucide-react | latest | Icons |

## Swapping Images

All image URLs live in **`/lib/images.ts`**. Change any `src` string to swap an image — the rest of the code is untouched.

```ts
// lib/images.ts
export const images = {
  hero: { src: "YOUR_URL_HERE", alt: "…", width: 1600, height: 900 },
  about: { src: "YOUR_URL_HERE", … },
  // …
};
```

## Customising Colours / Typography

Theme tokens are defined in **`/app/globals.css`** under `@theme {}`:

```css
@theme {
  --color-magenta: #ff1493;      /* Primary accent */
  --color-purple: #8b5cf6;       /* Secondary accent */
  --color-navy-900: #0f0f1e;     /* Main background */
  --font-display: "Playfair Display", …;
}
```

## Sections

| File | Section |
|------|---------|
| `components/sections/Navbar.tsx` | Sticky navbar + mobile drawer |
| `components/sections/Hero.tsx` | Full-viewport hero |
| `components/sections/About.tsx` | Two-column story section |
| `components/sections/Services.tsx` | Three collection cards |
| `components/sections/Testimonials.tsx` | Four client testimonials |
| `components/sections/Gallery.tsx` | Masonry gallery + lightbox |
| `components/sections/FAQ.tsx` | Animated accordion |
| `components/sections/CTABand.tsx` | Full-width gradient CTA |
| `components/sections/Footer.tsx` | Four-column footer |

## Shared UI Components

- `components/ui/WaveDivider.tsx` — SVG wave between sections
- `components/ui/FloatingFlowers.tsx` — ambient drifting flower SVGs
- `components/ui/SectionHeading.tsx` — eyebrow + title + subtitle pattern
- `components/ui/MotionButton.tsx` — primary / outline / ghost button with spring hover

## Animation Library

All Framer Motion variants are centralised in **`/lib/motion.ts`**:

- `fadeUp`, `fadeIn`, `fadeLeft`, `fadeRight` — scroll reveals
- `scaleIn` — card entrances with spring
- `staggerContainer`, `staggerContainerFast` — stagger wrappers
- `heroHeadline` — skewed hero text entrance
- `modalBackdrop`, `modalContent` — lightbox open/close
- `floatY`, `floatRotate` — ambient floating loops
- `viewportConfig` — shared `{ once: true, margin: "-80px" }`

## Accessibility

- `prefers-reduced-motion` respected via `useReducedMotion()` throughout
- All interactive elements have visible focus rings and `aria-label`
- Semantic HTML (`header`, `main`, `nav`, `section`, `article`, `footer`)
- Lightbox has `role="dialog"` and `aria-modal="true"`, closes on ESC

## Replacing Placeholder Content

- **Copy / text** — inline in each section component
- **Phone / email** — `CTABand.tsx` and `Footer.tsx`
- **Social links** — `Footer.tsx` `socials` array
- **Founding story** — `About.tsx` paragraph blocks
