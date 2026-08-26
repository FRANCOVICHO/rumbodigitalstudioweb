# Design Document — Visual Elevation Redesign

## Overview

This document describes the architecture and implementation plan for elevating the Rumbo Digital Studio marketing site from its current functional-dark baseline to an Awwwards-caliber glassmorphism + editorial experience. The stack is Next.js 14 App Router, Tailwind CSS, Framer Motion, and Lucide React. All changes layer on top of the existing token system and CSS component classes rather than replacing them.

---

## Architecture

Changes land in five layers, applied in dependency order:

```
1. tailwind.config.ts          → new shadow, backgroundImage tokens
2. app/globals.css             → font loading, @layer base/components/utilities
3. lib/animations.ts           → NEW — shared Framer Motion variant library
4. hooks/useMagneticCTA.ts     → NEW — Magnetic CTA hook
5. components/**               → per-component elevation (consume tokens + variants)
```

No new runtime dependencies are introduced. All changes are additive or upgrade existing class definitions.

---

## 1. Typography System

### Font Loading Strategy

Bricolage Grotesque is loaded via `next/font/google` inside `app/layout.tsx` alongside the existing Inter font. Using the `variable` option exposes it as a CSS custom property, and the Tailwind `fontFamily` extend maps it to a utility class.

```typescript
// app/layout.tsx
import { Inter, Bricolage_Grotesque } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

// Body className:
// `${inter.variable} ${bricolage.variable} font-sans antialiased bg-black text-white`
```

### tailwind.config.ts Extension

```typescript
fontFamily: {
  sans: ["var(--font-inter)", "system-ui", "sans-serif"],
  mono: ["var(--font-geist-mono)", "monospace"],
  display: ["var(--font-inter)", "system-ui", "sans-serif"],   // keep for body
  bricolage: ["var(--font-bricolage)", "system-ui", "sans-serif"], // NEW
},
```

### globals.css — @layer base

```css
@layer base {
  h1, h2 {
    font-family: var(--font-bricolage), system-ui, sans-serif;
  }
  /* Hero headline */
  .display-scale {
    font-size: clamp(3rem, 6vw, 7rem);
    line-height: 1.04;
    letter-spacing: -0.02em;
  }
  /* Section headline */
  .section-scale {
    font-size: clamp(2rem, 4vw, 4rem);
    line-height: 1.1;
    letter-spacing: -0.02em;
  }
}
```

---

## 2. Global Design Token Elevation

### tailwind.config.ts Additions

```typescript
boxShadow: {
  // existing tokens preserved ...
  "glass":      "0 8px 32px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06), inset 0 0 0 1px rgba(255,255,255,0.04)",
  "glow-indigo":"0 0 40px rgba(61,82,230,0.35), 0 0 80px rgba(61,82,230,0.15)",
},
backgroundImage: {
  // existing tokens preserved ...
  "gradient-editorial": "linear-gradient(135deg, rgba(61,82,230,0.12) 0%, rgba(74,144,226,0.06) 50%, transparent 100%)",
},
```

### globals.css — @layer components

```css
@layer components {
  /* Glass panel surface */
  .glass-panel {
    background: rgba(255, 255, 255, 0.04);
    backdrop-filter: blur(20px) saturate(180%);
    -webkit-backdrop-filter: blur(20px) saturate(180%);
    border: 1px solid rgba(255, 255, 255, 0.08);
  }

  /* Updated .btn-primary */
  .btn-primary {
    @apply inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl
           bg-[#3d52e6] hover:bg-[#4d62f0] active:bg-[#2f3fd4]
           text-white font-semibold text-sm
           transition-all duration-200
           shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_4px_16px_rgba(61,82,230,0.5)]
           hover:shadow-[0_0_0_1px_rgba(255,255,255,0.12),0_4px_24px_rgba(61,82,230,0.7)]
           active:scale-[0.98]
           will-change-transform;
    transition-property: background-color, box-shadow, transform;
    transition-duration: 200ms;
  }

  /* Updated .btn-ghost */
  .btn-ghost {
    @apply inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl
           bg-white/[0.06] hover:bg-white/[0.1] active:bg-white/[0.08]
           border border-white/[0.12] hover:border-white/[0.22]
           text-white/80 hover:text-white font-semibold text-sm
           transition-all duration-200
           active:scale-[0.98];
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
  }
  .btn-ghost:focus-visible {
    box-shadow: 0 0 0 20px rgba(61,82,230,0.25);
  }

  /* Updated .card */
  .card {
    @apply rounded-2xl bg-[#0a0a14] border border-white/[0.08]
           hover:border-white/[0.14]
           transition-colors duration-300;
    box-shadow: var(--tw-shadow, 0 8px 32px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06), inset 0 0 0 1px rgba(255,255,255,0.04));
  }

  /* Updated .input */
  .input {
    @apply w-full bg-[#0a0a14] border border-white/[0.1]
           rounded-xl px-4 py-3 text-sm text-white
           placeholder-white/30
           focus:outline-none focus:border-[#3d52e6]/70 focus:bg-[#0c0c1a]
           transition-all duration-200
           shadow-[inset_0_1px_0_rgba(255,255,255,0.03)];
  }
  .input:focus {
    box-shadow: 0 0 0 3px rgba(61, 82, 230, 0.25), inset 0 1px 0 rgba(255,255,255,0.03);
  }
}
```

### globals.css — @layer utilities

```css
@layer utilities {
  /* Noise grain at 0.03 opacity for glass surfaces */
  .noise-glass::after {
    content: "";
    position: absolute;
    inset: 0;
    background-image: url("data:image/svg+xml,...");
    opacity: 0.03;
    pointer-events: none;
    border-radius: inherit;
  }
  .will-change-transform { will-change: transform; }
}
```

---

## 3. Animation System — lib/animations.ts

### File Interface

```typescript
// lib/animations.ts
import type { Variants } from "framer-motion";

/** Viewport config used on every whileInView section */
export const defaultViewport = { once: true, margin: "-80px" } as const;

/** Spring physics used on all entrance transforms */
export const springTransition = {
  type: "spring",
  stiffness: 80,
  damping: 20,
} as const;

/** Reduced-motion-safe fade only */
export const reducedVariant: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.15 } },
};

// --- Full variants (used when reduced motion is NOT active) ---

export const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { ...springTransition } },
};

export const staggerContainerVariant: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export const scaleInVariant: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: { ...springTransition } },
};

export const slideInLeftVariant: Variants = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: { ...springTransition } },
};

export const slideInRightVariant: Variants = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { ...springTransition } },
};
```

### Consumer Pattern

Every section adopts the same pattern:

```tsx
import { useReducedMotion, motion } from "framer-motion";
import { fadeUpVariant, staggerContainerVariant, defaultViewport } from "@/lib/animations";

const reduced = useReducedMotion();
const container = reduced ? {} : staggerContainerVariant;
const item = reduced ? reducedVariant : fadeUpVariant;

<motion.div variants={container} initial="hidden" whileInView="visible" viewport={defaultViewport}>
  {items.map((item, i) => (
    <motion.div key={i} variants={item}>...</motion.div>
  ))}
</motion.div>
```

---

## 4. Magnetic CTA Hook — hooks/useMagneticCTA.ts

```typescript
// hooks/useMagneticCTA.ts
"use client";
import { useRef, useEffect } from "react";
import { useMotionValue, useSpring, useReducedMotion } from "framer-motion";

const PROXIMITY = 80; // px radius
const DAMPING = 20;
const STIFFNESS = 150;

export function useMagneticCTA() {
  const ref = useRef<HTMLElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: STIFFNESS, damping: DAMPING });
  const y = useSpring(rawY, { stiffness: STIFFNESS, damping: DAMPING });
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !ref.current) return;
    const el = ref.current;

    function onMove(e: MouseEvent) {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < PROXIMITY) {
        rawX.set(dx * 0.4);
        rawY.set(dy * 0.4);
      }
    }
    function onLeave() { rawX.set(0); rawY.set(0); }

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [reduced, rawX, rawY]);

  return { ref, style: reduced ? {} : { x, y } };
}
```

Usage in components:

```tsx
import { useMagneticCTA } from "@/hooks/useMagneticCTA";
import { motion } from "framer-motion";

const { ref, style } = useMagneticCTA();

<motion.div ref={ref} style={style}>
  <Link href="..." className="btn-primary">...</Link>
</motion.div>
```

---

## 5. Parallax Strategy

Each section with a parallax depth layer uses `useScroll` + `useTransform` scoped to its section ref:

```tsx
import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";

const sectionRef = useRef<HTMLElement>(null);
const { scrollYProgress } = useScroll({
  target: sectionRef,
  offset: ["start end", "end start"],
});
const blobY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

// In JSX:
<motion.div aria-hidden="true" style={{ y: blobY }} className="absolute ...blob..." />
```

Blob and decorative layers always carry `aria-hidden="true"`.

---

## 6. Section-by-Section Component Changes

### 6.1 HeroSection

- Add `animate-blob` / `animate-blob-slow` decorative elements (two radial blobs, `aria-hidden`)
- Headline: apply `font-bricolage display-scale` classes
- Gradient text: keep existing `bg-clip-text` treatment
- CTA group: wrap `.btn-primary` in `useMagneticCTA` motion wrapper
- Scroll depth layer: `useScroll` + `useTransform` on grid background at 0.3× velocity
- Stagger: headline (0ms), subtitle (150ms), CTAs (300ms), scroll indicator (600ms) — driven by `motion.div` with `initial/animate` + `useReducedMotion` guard

### 6.2 ServicesSection

- Card `div`: add `.glass-panel shadow-glass` classes; on hover add `shadow-glow-indigo` via CSS group state
- Icon container: keep existing per-service color, wrap in `motion.div` with `whileHover={{ scale: 1.15, rotate: 5 }}`
- Section entrance: `staggerContainerVariant` wrapping card grid; each card uses `fadeUpVariant` at 0.10s inter-card stagger (override `staggerChildren: 0.10`)
- Section headline: add `font-bricolage`

### 6.3 PlansSection

- Featured card: keep `bg-[#080d2a]` base; add `bg-gradient-editorial shadow-glow-indigo` and `border-primary-500/50`
- "Most Popular" badge: update to `section-label` class + `bg-primary/20 px-3 py-1 rounded-full`
- Price value: add `font-bricolage text-5xl font-bold bg-clip-text text-transparent` with hero gradient
- Entrance: `staggerContainerVariant` with 0.12s + `scaleInVariant` per card
- Mobile: existing single-column layout; add `overflow-x-auto snap-x snap-mandatory` for landscape snap-scroll at `sm:`

### 6.4 BudgetCalculator

**Bug fix first**: Remove `tod` from line 1 of `BudgetCalculator.tsx` (change `tod"use client";` → `"use client";`).

- Container `section`: add `.glass-panel shadow-glass`
- Step buttons (project type, features, page count, timeline): add `layoutId={pt.id}` on selected state indicator `motion.div` for seamless selection transitions
- Step labels in progress bar: use `.section-label` for text; active step: add `bg-primary/20` pill wrapper
- Submit CTA: wrap in `useMagneticCTA`
- Form inputs: all `<input>` / `<label>` elements get `.input` class
- Recalculate button: `.btn-ghost`

### 6.5 ProjectsSection

- Card overlays on hover: add `.glass-panel` via `group-hover` CSS
- Grid entrance: `staggerContainerVariant` + `fadeUpVariant` at 0.10s inter-card stagger
- Each card: `whileHover={{ y: -6 }}` spring

### 6.6 HowWeWorkSection

- Steps: odd-indexed steps (1, 3, 5…) use `slideInLeftVariant`; even-indexed (2, 4…) use `slideInRightVariant`
- All triggered via `whileInView` + `defaultViewport`

### 6.7 MaintenanceSection

- Feature cards: `.card shadow-glass`
- Grid entrance: `staggerContainerVariant` + `fadeUpVariant`

### 6.8 TestimonialsSection

- Each testimonial: `.glass-panel` wrapper + `scaleInVariant` entrance

### 6.9 FAQSection

- Accordion open/close: Framer `AnimatePresence` wrapping content `motion.div` with `initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}` at `duration: 0.3s ease-in-out`
- Trigger `<button>`: `aria-expanded={isOpen}`, `aria-controls={panelId}`
- Content `div`: `id={panelId}`, `role="region"`, `aria-labelledby={triggerId}`
- Section entrance: `fadeUpVariant`

### 6.10 ContactSection

- Form container: `.glass-panel shadow-glass`
- All inputs: `.input` with `focus:shadow-[0_0_0_3px_rgba(61,82,230,0.25)]`
- Submit button: `.btn-primary` + `useMagneticCTA`

### 6.11 Navbar

- Already has `bg-black/70 backdrop-blur-2xl` on scroll. Upgrade threshold check: existing `window.scrollY > 20` → update to `> 60` per requirement 9.7
- Transition from transparent to `bg-black/60 backdrop-blur-[20px] saturate-180` over 300ms (already handled by `transition-all duration-500`)

### 6.12 Footer

- Top edge: 1px gradient border strip using `bg-gradient-editorial` applied as a `div` pseudo-separator
- Nav links: add `hover:text-primary-400 transition-colors duration-200`

---

## Components and Interfaces

No new data models are required. All changes are purely presentational:

- `lib/animations.ts` — exports Variants and config constants (no state, no I/O)
- `hooks/useMagneticCTA.ts` — encapsulates mouse tracking state, returns `{ ref, style }`
- All section components consume typed props unchanged; visual changes are internal

### Key Exported Types

```typescript
// lib/animations.ts
export type AnimationVariant = import("framer-motion").Variants;
export const defaultViewport: { once: boolean; margin: string };
export const springTransition: { type: string; stiffness: number; damping: number };
export const reducedVariant: AnimationVariant;
export const fadeUpVariant: AnimationVariant;
export const staggerContainerVariant: AnimationVariant;
export const scaleInVariant: AnimationVariant;
export const slideInLeftVariant: AnimationVariant;
export const slideInRightVariant: AnimationVariant;

// hooks/useMagneticCTA.ts
export function useMagneticCTA(): {
  ref: React.RefObject<HTMLElement>;
  style: {} | { x: MotionValue<number>; y: MotionValue<number> };
};
```

---

## Data Models

This feature is purely presentational. No new database schemas, API routes, or data transfer objects are introduced. All sections continue to consume their existing typed props:

| Component | Props Type | Source |
|---|---|---|
| `HeroSection` | `HeroConfig` | `@/types` (unchanged) |
| `ServicesSection` | `Service[]` | `@/types` (unchanged) |
| `PlansSection` | `Plan[]` | `@/types` (unchanged) |
| `BudgetCalculator` | none | internal state (unchanged) |
| `ProjectsSection` | `Project[]` | `@/types` (unchanged) |
| All other sections | existing props | unchanged |

The only new runtime data is motion values (`MotionValue<number>`) created by Framer Motion's `useMotionValue` and `useSpring` inside `useMagneticCTA`, which are ephemeral and do not persist.

---

## Error Handling

- Font loading: `display: 'swap'` ensures fallback to `system-ui` if Bricolage Grotesque fails; no layout shift
- `backdrop-filter`: already prefixed with `-webkit-backdrop-filter` for Safari; graceful degradation to opaque background
- `useReducedMotion()`: Framer Motion hook returns `true` on SSR and when media query matches; all animation variants are guarded
- `useMagneticCTA`: hook is a no-op when `reduced === true` or when `ref.current` is null; no throw paths

---

## 9. Accessibility

- All decorative blobs, parallax layers, and grid overlays: `aria-hidden="true"`
- FAQ accordion: `aria-expanded`, `aria-controls`, `role="region"`, `aria-labelledby`
- Magnetic CTA: fully disabled under `prefers-reduced-motion: reduce`
- Focus ring: the existing `:focus-visible` rule in globals.css (`outline: 2px solid rgba(61,82,230,0.8); outline-offset: 2px`) is preserved unchanged and applies to all interactive elements including Magnetic CTA wrappers (which are non-focusable `motion.div`; the inner `<Link>` or `<button>` retains keyboard focus)
- Color contrast: all white text on dark glass surfaces exceeds 4.5:1 (white `#fff` on `rgba(255,255,255,0.04)` over `#000` base = effectively white on black)
- State indicators: hover/focus/active changes combine color shift + shadow + transform, never color alone

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Animation Variant Shape and Spring Physics

*For any* variant exported from `lib/animations.ts` (other than `reducedVariant` and `staggerContainerVariant`), the `visible` state's `transition` object must include `type: "spring"`, a numeric `stiffness`, and a numeric `damping` — ensuring every entrance transform uses organic spring physics, not linear easing.

**Validates: Requirements 3.1, 3.3**

---

### Property 2: Reduced-Motion Variants Contain No Transform

*For any* animation variant produced when `useReducedMotion()` returns `true`, the `visible` state must contain no `x`, `y`, `scale`, or `rotate` properties, and `transition.duration` must be ≤ 0.15 seconds — ensuring vestibular-sensitive users see only instant opacity changes.

**Validates: Requirements 3.5, 10.1**

---

### Property 3: Magnetic CTA Produces Zero Transform Under Reduced Motion

*For any* cursor position passed to the `useMagneticCTA` hook when `useReducedMotion()` returns `true`, the returned `style` object must be an empty object `{}` — so no transform is applied to the button element.

**Validates: Requirements 3.6, 10.2**

---

### Property 4: Magnetic CTA Transform Proportional to Cursor Distance

*For any* cursor position `(cx, cy)` within the 80px proximity radius of the button center, the interpolated transform `(x, y)` must be non-zero and at a damping factor of 0.4× the raw cursor delta — and for any position outside the radius, both `x` and `y` must reset toward 0.

**Validates: Requirements 3.6**

---

### Property 5: Stagger Container Children Have Ascending Delays

*For any* `staggerContainerVariant` parent wrapping N child elements, the effective animation delay of child `i` must be strictly greater than the delay of child `i-1` (specifically, delay(i) = i × staggerChildren interval) — ensuring cards animate in left-to-right / top-to-bottom visual order, not simultaneously.

**Validates: Requirements 5.2, 6.2, 9.1, 3.2**

---

### Property 6: HowWeWork Alternating Slide Variants

*For any* array of `HowWeWork` steps of length N, step at odd index (1-based: 1, 3, 5…) must receive `slideInLeftVariant` and step at even index (2, 4, 6…) must receive `slideInRightVariant` — preserving visual alternation regardless of total step count.

**Validates: Requirements 9.2**

---

### Property 7: Decorative Background Elements Are Aria-Hidden

*For any* rendered decorative element (blob, parallax layer, grid overlay, gradient background div) that carries no semantic meaning, the element must have `aria-hidden="true"` in the DOM — ensuring screen readers skip purely visual decorations.

**Validates: Requirements 10.6**

---

### Property 8: Navbar Backdrop Applied Above Scroll Threshold

*For any* scroll position `Y > 60px`, the Navbar `<header>` element must have `backdrop-filter: blur(...)` applied (detectable via computed style or class presence) and for `Y ≤ 60px` the backdrop must not be applied — ensuring the transparent-to-frosted transition occurs at the correct threshold.

**Validates: Requirements 9.7**

---

### Property 9: Focus-Visible Ring Preserved on All Interactive Elements

*For any* interactive element (`.btn-primary`, `.btn-ghost`, `.card[role]`, `.input`, `<a>`, `<button>`) that receives keyboard focus, a visible `outline` of at least 2px in the indigo palette must be present in computed styles — ensuring keyboard users can always track their position.

**Validates: Requirements 8.5, 10.4**
