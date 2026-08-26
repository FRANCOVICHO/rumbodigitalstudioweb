# Requirements Document

## Introduction

This feature elevates the visual identity of the Rumbo Digital Studio marketing site from its current functional-dark baseline to an Awwwards-caliber editorial + glassmorphism experience. The stack is Next.js 14 App Router, Tailwind CSS (custom token system), Framer Motion, and Lucide React. Identity colors are `#3d52e6` (primary indigo) and `#4A90E2` (electric blue) on a pure-black base.

The redesign is delivered in priority order: Hero → Projects → Plans first, then all remaining sections. Every change must respect the existing Tailwind token system defined in `tailwind.config.ts` and the CSS component classes in `globals.css` (`.btn-primary`, `.btn-ghost`, `.card`, `.input`, `.section-label`).

---

## Glossary

- **Design System**: The combined set of Tailwind tokens, CSS custom properties, and component classes that govern visual output across the site.
- **Glass Card**: A surface element that uses `backdrop-filter: blur` with a semi-transparent background to create depth, bounded by a subtle luminous border.
- **Editorial Typography**: Typographic hierarchy where display headings use a high-contrast variable display font (Bricolage Grotesque) with tight tracking, while body text uses Inter or Geist for legibility.
- **Cinematic Animation**: Framer Motion orchestration using `useInView`, `staggerChildren`, `viewport` triggers, and spring physics to produce scroll-linked, choreographed entrance sequences.
- **Magnetic CTA**: A button whose transform follows the cursor position within a defined proximity radius, creating a tactile, interactive feel.
- **Reduced Motion Mode**: A rendering path activated by `prefers-reduced-motion: reduce` that disables all parallax, stagger, and entrance animations, replacing them with instant opacity transitions.
- **Animation System**: The shared Framer Motion variant library (`fadeUp`, `staggerContainer`, `scaleIn`, `slideInLeft`, `slideInRight`) exported from a central `lib/animations.ts` file.
- **BudgetCalculator**: The interactive pricing estimator component at `components/sections/BudgetCalculator.tsx`, which currently has a stray `tod` token on line 1 causing a TypeScript parse error.
- **Section Order**: Hero → Projects → Services → HowWeWork → Plans → Maintenance → Testimonials → FAQ → Contact.

---

## Requirements

### Requirement 1 — Typography System Upgrade

**User Story:** As a site visitor, I want to read editorial-quality display headings that feel premium and distinct, so that Rumbo Digital Studio is immediately perceived as a high-craft agency.

#### Acceptance Criteria

1. THE Design System SHALL load Bricolage Grotesque from Google Fonts using `next/font/google` with the `display: 'swap'` strategy and expose it as `--font-bricolage` CSS custom property and `font-bricolage` Tailwind utility.
2. THE Design System SHALL retain Inter/Geist for body text at sizes below `text-xl`, applying Bricolage Grotesque exclusively to display headings (`text-4xl` and above).
3. WHEN a page loads, THE Design System SHALL apply Bricolage Grotesque to all `<h1>` and `<h2>` elements site-wide via the `@layer base` block in `globals.css`.
4. THE Design System SHALL define a responsive display scale: `clamp(3rem, 6vw, 7rem)` for hero headlines, `clamp(2rem, 4vw, 4rem)` for section headlines, ensuring no overflow on viewports from 375px to 1920px.
5. IF Bricolage Grotesque fails to load, THEN THE Design System SHALL fall back to `system-ui, sans-serif` without layout shift, as specified by the `display: 'swap'` font loading strategy.

---

### Requirement 2 — Global Design Token Elevation

**User Story:** As a developer, I want a unified set of elevated design tokens for gradients, shadows, and glass effects, so that every component can compose consistent depth and luminosity without reinventing per-component styles.

#### Acceptance Criteria

1. THE Design System SHALL extend `tailwind.config.ts` with a `glass` shadow token: `0 8px 32px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06), inset 0 0 0 1px rgba(255,255,255,0.04)` available as `shadow-glass`.
2. THE Design System SHALL add a `glow-indigo` box-shadow token: `0 0 40px rgba(61,82,230,0.35), 0 0 80px rgba(61,82,230,0.15)` available as `shadow-glow-indigo`.
3. THE Design System SHALL define a `gradient-editorial` background-image token: `linear-gradient(135deg, rgba(61,82,230,0.12) 0%, rgba(74,144,226,0.06) 50%, transparent 100%)` available as `bg-gradient-editorial`.
4. THE Design System SHALL add a `glass` backdrop-filter utility `.glass-panel` in `@layer components` that applies `background: rgba(255,255,255,0.04)`, `backdrop-filter: blur(20px) saturate(180%)`, and `border: 1px solid rgba(255,255,255,0.08)`.
5. THE Design System SHALL add a `noise-overlay` pseudo-element utility in `@layer utilities` (extending the existing `.noise` utility) at `opacity: 0.03` to add grain texture to glass surfaces.

---

### Requirement 3 — Cinematic Framer Motion Animation System

**User Story:** As a site visitor, I want orchestrated, scroll-linked entrance animations that feel cinematic and intentional, so that each section reveals itself with purpose and draws attention to key content.

#### Acceptance Criteria

1. THE Animation System SHALL export a shared variant library from `lib/animations.ts` containing at minimum: `fadeUpVariant` (y: 40 → 0, opacity: 0 → 1), `staggerContainerVariant` (staggerChildren: 0.12s), `scaleInVariant` (scale: 0.92 → 1), `slideInLeftVariant` (x: -60 → 0), and `slideInRightVariant` (x: 60 → 0).
2. WHEN a section enters the viewport, THE Animation System SHALL trigger entrance animations using Framer Motion's `whileInView` with `viewport={{ once: true, margin: "-80px" }}` to prevent re-triggering on scroll-up.
3. THE Animation System SHALL use spring physics (`type: "spring", stiffness: 80, damping: 20`) for all entrance transforms to produce organic, non-robotic motion.
4. THE Animation System SHALL implement scroll-linked parallax on background gradient layers using Framer Motion's `useScroll` + `useTransform` with a `transformTemplate` that moves depth layers at 0.3× scroll velocity.
5. WHERE a user has `prefers-reduced-motion: reduce` enabled, THE Animation System SHALL replace all translate/scale/parallax animations with an instant `opacity: 0 → 1` transition of duration 0.15s, with no transform applied.
6. THE Animation System SHALL support Magnetic CTA behavior: WHEN the cursor enters within 80px of a `.btn-primary` element, THE Magnetic CTA SHALL interpolate the button's x/y transform toward the cursor position at a 0.4 damping factor, resetting on mouse-leave.

---

### Requirement 4 — Hero Section Redesign

**User Story:** As a first-time visitor, I want to land on a visually arresting hero that immediately communicates the studio's premium positioning, so that I feel confident engaging further.

#### Acceptance Criteria

1. THE Hero Section SHALL render a full-viewport (`min-h-screen`) dark base with at least two layered radial gradient blobs animated via `animate-blob` keyframes at 7s and 12s intervals in the indigo/blue palette.
2. THE Hero Section SHALL display the main headline using Bricolage Grotesque at the `clamp(3rem, 6vw, 7rem)` display scale with a `bg-clip-text` gradient treatment from `#ffffff` through `#a8c8f8` to `#4A90E2`.
3. WHEN the Hero Section mounts, THE Hero Section SHALL animate: headline (fadeUp, 0s delay), subheadline (fadeUp, 0.15s delay), CTA group (fadeUp, 0.3s delay), and scroll indicator (fadeUp, 0.6s delay) in a choreographed stagger sequence.
4. THE Hero Section SHALL contain a primary CTA using `.btn-primary` with Magnetic CTA behavior enabled, and a secondary CTA using `.btn-ghost`.
5. THE Hero Section SHALL render a scroll-linked depth layer (abstract geometric or grid element) that translates at 0.3× scroll velocity using `useScroll` + `useTransform`, creating a parallax depth effect.
6. IF a hero background image or project mockup is present, THEN THE Hero Section SHALL apply a `glass-panel` overlay with `mix-blend-mode: overlay` at 30% opacity to integrate it with the dark base.

---

### Requirement 5 — Services Section Elevation

**User Story:** As a potential client, I want to browse service offerings presented on premium glass cards with clear hierarchy and animated reveals, so that I can quickly evaluate what the studio provides.

#### Acceptance Criteria

1. THE Services Section SHALL replace existing plain service cards with Glass Cards using `.glass-panel`, `shadow-glass`, and a `shadow-glow-indigo` on hover.
2. WHEN a Glass Card enters the viewport, THE Services Section SHALL animate it using `staggerContainerVariant` with each card using `fadeUpVariant` and an inter-card stagger of 0.10s.
3. THE Services Section SHALL render a service icon using a Lucide React icon at 24px inside a `40×40px` rounded-full container with `bg-primary/10` background and `text-primary-400` color.
4. WHEN a Glass Card is hovered, THE Services Section SHALL apply a `scale(1.02)` transform with a 200ms spring transition and increase the card's `shadow-glow-indigo` intensity via a CSS custom property override.
5. THE Services Section SHALL display the `.section-label` component above the section headline using the existing `.section-label` CSS class, updated to use Bricolage Grotesque for the headline itself.

---

### Requirement 6 — Plans Section Redesign

**User Story:** As a prospective client evaluating pricing, I want a visually clear, hierarchical plans layout with a highlighted featured plan and animated entrance, so that I can make an informed decision efficiently.

#### Acceptance Criteria

1. THE Plans Section SHALL render plan cards as Glass Cards with a "featured" tier variant that applies `border-primary-500/50`, `shadow-glow-indigo`, and a `bg-gradient-editorial` background to distinguish it from standard tiers.
2. WHEN the Plans Section enters the viewport, THE Plans Section SHALL stagger-animate each plan card using `staggerContainerVariant` with 0.12s inter-card delay and `scaleInVariant` per card.
3. THE Plans Section SHALL display a "Most Popular" badge on the featured tier using `.section-label` styling with a `bg-primary/20` background pill.
4. THE Plans Section SHALL render the price value using Bricolage Grotesque at `text-5xl font-bold` with a gradient text treatment matching the hero headline style.
5. THE Plans Section SHALL maintain a 3-column layout on `lg:` and above, collapsing to a single column with horizontal snap-scroll on mobile (`sm:` and below).
6. IF a plan includes a list of features, THEN THE Plans Section SHALL render each feature with a Lucide `Check` icon at 16px in `text-primary-400`, aligned in a flex row with `gap-2`.

---

### Requirement 7 — BudgetCalculator Fix and Elevation

**User Story:** As a developer, I want the BudgetCalculator component to compile without errors, and as a visitor I want it to render with the elevated glass aesthetic consistent with the rest of the redesign.

#### Acceptance Criteria

1. THE BudgetCalculator SHALL have the stray `tod` token removed from line 1 of `components/sections/BudgetCalculator.tsx`, so that THE BudgetCalculator compiles without TypeScript parse errors.
2. THE BudgetCalculator SHALL replace its container background with `.glass-panel` and `shadow-glass`, matching the elevated card style of the redesign.
3. WHEN a user selects a project type or feature option, THE BudgetCalculator SHALL animate the selection state change using a Framer Motion `layoutId` transition at 200ms spring, providing visual continuity between selected states.
4. THE BudgetCalculator's step-indicator SHALL use `.section-label` for step labels and render the active step with a `bg-primary/20` pill highlight.
5. THE BudgetCalculator's submit/CTA button SHALL use `.btn-primary` with Magnetic CTA behavior enabled.
6. THE BudgetCalculator's form inputs SHALL use the `.input` CSS class, elevated with a `focus:shadow-glow-indigo` utility on focus.

---

### Requirement 8 — Global Button, Card, and Form Components Upgrade

**User Story:** As a developer, I want all shared UI primitives (buttons, cards, inputs) to automatically reflect the elevated design tokens, so that visual consistency is maintained without per-component overrides.

#### Acceptance Criteria

1. THE Design System SHALL update the `.btn-primary` component class in `globals.css` to include Magnetic CTA-ready `will-change: transform` and a `transition-shadow duration-300` for glow-on-hover behaviour, without breaking existing `@apply` declarations.
2. THE Design System SHALL update the `.btn-ghost` component class to add `backdrop-filter: blur(10px)` and an `active:shadow-glow-indigo` on focus-visible for keyboard accessibility.
3. THE Design System SHALL update the `.card` component class to reference `shadow-glass` and add a `hover:border-white/[0.14]` transition for interactive card variants.
4. THE Design System SHALL update the `.input` component class to add `focus:shadow-[0_0_0_3px_rgba(61,82,230,0.25)]` as a glow ring on focus, replacing the current plain border focus treatment.
5. WHEN any `.btn-primary`, `.btn-ghost`, `.card`, or `.input` element is rendered, THE Design System SHALL maintain full keyboard focus visibility with a minimum 2px `outline` in `rgba(61,82,230,0.8)` per the existing `:focus-visible` rule.

---

### Requirement 9 — Remaining Sections Elevation

**User Story:** As a visitor scrolling through the full page, I want every section to feel part of a cohesive elevated visual system, so that the experience is consistent from top to footer.

#### Acceptance Criteria

1. THE Projects Section SHALL animate project cards with `staggerContainerVariant` on viewport entry, with each card using `fadeUpVariant` at 0.10s inter-card stagger, and SHALL apply `.glass-panel` to project card overlays on hover.
2. THE HowWeWork Section SHALL animate each step using `slideInLeftVariant` for odd-numbered steps and `slideInRightVariant` for even-numbered steps, triggered via `whileInView`.
3. THE Maintenance Section SHALL use `.card` with `shadow-glass` for its feature cards and SHALL animate them using `staggerContainerVariant` on viewport entry.
4. THE Testimonials Section SHALL render each testimonial inside a Glass Card using `.glass-panel`, with a `scaleInVariant` entrance animation per card.
5. THE FAQ Section SHALL animate accordion items using Framer Motion's `AnimatePresence` with a `height: 0 → auto` transition at `duration: 0.3s ease-in-out` for open/close, and SHALL use `fadeUpVariant` for initial section entrance.
6. THE Contact Section SHALL apply `.glass-panel` to its form container, use `.input` for all fields with the elevated focus glow treatment from Requirement 8, and SHALL use `.btn-primary` with Magnetic CTA for the submit button.
7. THE Navbar SHALL apply `backdrop-filter: blur(20px) saturate(180%)` with `background: rgba(0,0,0,0.6)` when the scroll position exceeds 60px, transitioning from a fully transparent initial state over 300ms.
8. THE Footer SHALL use a `bg-gradient-editorial` top border strip of 1px height and display links with `hover:text-primary-400 transition-colors duration-200`.

---

### Requirement 10 — Accessibility and Reduced-Motion Compliance

**User Story:** As a user who relies on keyboard navigation or has vestibular sensitivities, I want all animated interactions and interactive states to remain fully accessible and to respect my motion preferences, so that the site is usable regardless of ability.

#### Acceptance Criteria

1. THE Animation System SHALL honour `prefers-reduced-motion: reduce` globally by wrapping all Framer Motion `initial`/`animate`/`whileInView` variants in a hook `useReducedMotion()` that returns instant no-transform variants when the media query is active.
2. WHEN a Magnetic CTA detects `prefers-reduced-motion: reduce`, THE Magnetic CTA SHALL disable the cursor-follow transform entirely, rendering the button in its static default state.
3. THE Design System SHALL ensure all text-on-background combinations in the redesigned components meet WCAG 2.1 AA contrast ratio of at least 4.5:1 for normal text and 3:1 for large text (18px+ bold or 24px+ regular).
4. WHEN a user navigates via keyboard, THE Design System SHALL preserve the existing `:focus-visible` rule (`outline: 2px solid rgba(61,82,230,0.8); outline-offset: 2px`) on all interactive elements, including Magnetic CTA buttons and Glass Card interactive variants.
5. THE FAQ Section accordion SHALL expose correct ARIA attributes: `aria-expanded` on the trigger button and `aria-controls` pointing to the content panel `id`, so that screen readers announce open/closed state.
6. IF an animated background blob or decorative parallax element is purely visual, THEN THE Animation System SHALL mark it `aria-hidden="true"` so that screen readers bypass it.
7. THE Design System SHALL not rely on colour alone to convey state; all interactive state changes (hover, focus, active, selected) SHALL include a non-colour indicator such as a border change, shadow, transform, or icon change in addition to any colour shift.
