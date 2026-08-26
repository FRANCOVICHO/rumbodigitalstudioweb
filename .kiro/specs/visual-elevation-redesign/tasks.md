# Implementation Plan: Visual Elevation Redesign

## Overview

Elevate the Rumbo Digital Studio marketing site from its current functional-dark baseline to an Awwwards-caliber glassmorphism + editorial experience. Implementation proceeds in four sequential groups: Foundation tokens and utilities (Group 1) must complete before any section work begins. Priority sections (Hero, Projects, Plans) run in Group 2. BudgetCalculator fix and elevation run in Group 3. All remaining sections and layout components run in Group 4. Within each group, tasks are independent and can execute in parallel.

---

## Tasks

### Group 1 — Foundation (blocking dependency for Groups 2–4)

- [ ] 1. Extend `tailwind.config.ts` with new design tokens
  - [x] 1.1 Add `shadow-glass` token: `0 8px 32px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06), inset 0 0 0 1px rgba(255,255,255,0.04)`
    - Also add `shadow-glow-indigo` token: `0 0 40px rgba(61,82,230,0.35), 0 0 80px rgba(61,82,230,0.15)`
    - Add `bg-gradient-editorial` backgroundImage token: `linear-gradient(135deg, rgba(61,82,230,0.12) 0%, rgba(74,144,226,0.06) 50%, transparent 100%)`
    - Add `font-bricolage` to `fontFamily` extend: `["var(--font-bricolage)", "system-ui", "sans-serif"]`
    - Preserve all existing tokens — additions only
    - _Requirements: 1.1, 2.1, 2.2, 2.3_

  - [x] 1.2 Update `app/globals.css` — global CSS layer additions
    - Add `.glass-panel` to `@layer components`: `background: rgba(255,255,255,0.04)`, `backdrop-filter: blur(20px) saturate(180%)`, `-webkit-backdrop-filter: blur(20px) saturate(180%)`, `border: 1px solid rgba(255,255,255,0.08)`
    - Add `.noise-glass::after` to `@layer utilities` at `opacity: 0.03` (grain texture for glass surfaces)
    - Add `.will-change-transform { will-change: transform; }` to `@layer utilities`
    - Update `.btn-primary` in `@layer components`: add `will-change-transform`, add explicit `transition-property: background-color, box-shadow, transform; transition-duration: 200ms;`
    - Update `.btn-ghost` in `@layer components`: add `backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);` and `.btn-ghost:focus-visible { box-shadow: 0 0 0 20px rgba(61,82,230,0.25); }`
    - Update `.card` in `@layer components`: add `hover:border-white/[0.14] transition-colors duration-300` and set `box-shadow` to reference `shadow-glass` value
    - Update `.input` in `@layer components`: add `.input:focus { box-shadow: 0 0 0 3px rgba(61,82,230,0.25), inset 0 1px 0 rgba(255,255,255,0.03); }`
    - Add `h1, h2 { font-family: var(--font-bricolage), system-ui, sans-serif; }` to `@layer base`
    - Add `.display-scale` utility: `font-size: clamp(3rem, 6vw, 7rem); line-height: 1.04; letter-spacing: -0.02em;`
    - Add `.section-scale` utility: `font-size: clamp(2rem, 4vw, 4rem); line-height: 1.1; letter-spacing: -0.02em;`
    - _Requirements: 1.3, 1.4, 2.4, 2.5, 8.1, 8.2, 8.3, 8.4_

  - [x] 1.3 Update `app/layout.tsx` — load Bricolage Grotesque font
    - Import `Bricolage_Grotesque` from `next/font/google` alongside the existing font import
    - Configure with `subsets: ["latin"]`, `variable: "--font-bricolage"`, `display: "swap"`, `weight: ["400","500","600","700","800"]`
    - Add `bricolage.variable` to the `<body>` className string, maintaining all existing classes
    - _Requirements: 1.1, 1.5_

  - [x] 1.4 Create `lib/animations.ts` — shared Framer Motion variant library
    - Export `defaultViewport = { once: true, margin: "-80px" } as const`
    - Export `springTransition = { type: "spring", stiffness: 80, damping: 20 } as const`
    - Export `reducedVariant: Variants` — `hidden: { opacity: 0 }`, `visible: { opacity: 1, transition: { duration: 0.15 } }` (no transforms)
    - Export `fadeUpVariant: Variants` — `hidden: { opacity: 0, y: 40 }`, `visible: { opacity: 1, y: 0, transition: { ...springTransition } }`
    - Export `staggerContainerVariant: Variants` — `hidden: {}`, `visible: { transition: { staggerChildren: 0.12 } }`
    - Export `scaleInVariant: Variants` — `hidden: { opacity: 0, scale: 0.92 }`, `visible: { opacity: 1, scale: 1, transition: { ...springTransition } }`
    - Export `slideInLeftVariant: Variants` — `hidden: { opacity: 0, x: -60 }`, `visible: { opacity: 1, x: 0, transition: { ...springTransition } }`
    - Export `slideInRightVariant: Variants` — `hidden: { opacity: 0, x: 60 }`, `visible: { opacity: 1, x: 0, transition: { ...springTransition } }`
    - _Requirements: 3.1, 3.3, 3.5_

  - [x] 1.5 Create `hooks/useMagneticCTA.ts` — Magnetic CTA hook
    - `"use client"` directive at top
    - Import `useRef, useEffect` from `react`; import `useMotionValue, useSpring, useReducedMotion` from `framer-motion`
    - Constants: `PROXIMITY = 80`, `DAMPING = 20`, `STIFFNESS = 150`
    - `rawX`/`rawY` as `useMotionValue(0)`; `x`/`y` as `useSpring(rawX/rawY, { stiffness: STIFFNESS, damping: DAMPING })`
    - `useReducedMotion()` guard: if reduced or `ref.current` null, skip all event listener setup
    - `onMove`: compute center from `getBoundingClientRect()`, measure distance; if `dist < PROXIMITY` set `rawX.set(dx * 0.4)`, `rawY.set(dy * 0.4)`
    - `onLeave`: reset both to 0
    - Return `{ ref, style: reduced ? {} : { x, y } }`
    - _Requirements: 3.6, 10.2_

---

### Group 2 — Priority Sections (depends on Group 1)

- [x] 2. Elevate `HeroSection.tsx` — cinematic hero redesign
  - [x] 2.1 Add animated background blobs and parallax depth layer
    - Add two `<motion.div>` blob elements with `animate-blob` / `animate-blob-slow` CSS classes, `aria-hidden="true"`, positioned absolutely in the section background
    - Replace existing static radial gradient background divs; keep the grid overlay
    - Add `useRef` for the section element; use `useScroll` + `useTransform` to drive `blobY` at 0.3× scroll velocity on the blobs
    - _Requirements: 4.1, 4.5, 10.6_

  - [x] 2.2 Apply Bricolage Grotesque headline and stagger entrance animations
    - Add `display-scale font-bricolage` classes to the `<h1>` element
    - Import `fadeUpVariant`, `reducedVariant`, `defaultViewport` from `@/lib/animations`
    - Use `useReducedMotion()` to select variant; wrap headline, subtitle, CTA group, and scroll indicator in `motion.div` elements using `initial`/`animate` (not `whileInView` — these run on mount)
    - Delays: headline 0ms, subtitle 150ms, CTAs 300ms, scroll indicator 600ms
    - _Requirements: 4.2, 4.3_

  - [x] 2.3 Add Magnetic CTA to hero primary button
    - Import `useMagneticCTA` from `@/hooks/useMagneticCTA`
    - Wrap the `.btn-primary` `<Link>` in a `<motion.div ref={ref} style={style}>` from the hook
    - Keep `.btn-ghost` secondary CTA unchanged (no magnetic effect needed)
    - _Requirements: 4.4, 3.6_

- [x] 3. Elevate `ProjectsSection.tsx` — stagger entrance and glass hover overlays
  - [x] 3.1 Add stagger container animation to the project card grid
    - Import `staggerContainerVariant`, `fadeUpVariant`, `reducedVariant`, `defaultViewport` from `@/lib/animations`
    - Use `useReducedMotion()` to select container/item variants
    - Replace individual per-card `initial/whileInView` with a `motion.div` stagger container wrapping the grid; each card uses `fadeUpVariant` (override `staggerChildren: 0.10` on the container)
    - Keep `whileHover={{ y: -6 }}` with spring transition on each card
    - _Requirements: 9.1_

  - [x] 3.2 Add glass-panel hover overlay to project cards
    - Inside each card's screenshot `<div>`, add a `<div className="absolute inset-0 glass-panel opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay" aria-hidden="true" />` above the existing gradient overlay
    - _Requirements: 9.1_

- [x] 4. Elevate `PlansSection.tsx` — glass cards, featured tier variant, Bricolage price, mobile snap-scroll
  - [x] 4.1 Apply glass card styling and featured tier variant
    - Replace current per-card inline shadow/background with `.glass-panel shadow-glass` classes on standard tier cards
    - For the featured tier (`plan.highlighted`): keep `bg-[#080d2a]` base, add `bg-gradient-editorial shadow-glow-indigo border-primary-500/50` classes
    - Update the "Most Popular" badge (`plan.badge`) container: add `bg-primary/20 px-3 py-1 rounded-full` and apply `.section-label` class to the text
    - Apply `font-bricolage text-5xl font-bold bg-clip-text text-transparent` with the hero gradient to the price value `<div>` (use the same `backgroundImage` style as the hero)
    - _Requirements: 6.1, 6.3, 6.4_

  - [x] 4.2 Add stagger entrance animation and mobile snap-scroll
    - Import `staggerContainerVariant`, `scaleInVariant`, `reducedVariant`, `defaultViewport` from `@/lib/animations`
    - Use `useReducedMotion()` to select variants; wrap the plans grid in a stagger container with `staggerChildren: 0.12`; each card uses `scaleInVariant`
    - Add `overflow-x-auto snap-x snap-mandatory` to the grid wrapper at `sm:` breakpoint; add `snap-center` to each card at `sm:` breakpoint for horizontal snap-scroll on mobile
    - _Requirements: 6.2, 6.5_

---

### Group 3 — BudgetCalculator Fix + Elevation (depends on Group 1)

- [ ] 5. Fix and elevate `BudgetCalculator.tsx`
  - [x] 5.1 Remove the stray `tod` parse error from line 1
    - Change the first line from `tod"use client";` to `"use client";`
    - Verify the file compiles cleanly after this single-character fix
    - _Requirements: 7.1_

  - [x] 5.2 Apply glass container and elevated component styles
    - Add `glass-panel shadow-glass` classes to the `<section>` element (or its inner container `<div>`)
    - Replace all bare `<input>` elements in the image upload step and any other form inputs with the `.input` CSS class
    - Replace the `Recalculate` button class with `.btn-ghost`
    - _Requirements: 7.2, 7.6_

  - [x] 5.3 Add layoutId selection transitions to step option buttons
    - For project type buttons (step 0), feature toggle buttons (step 1), page count buttons (step 2), and timeline buttons (step 3): wrap the selected-state indicator element in each button with `<motion.div layoutId={pt.id}>` (or the relevant id) so Framer Motion animates between selected states with a spring transition
    - Import `motion` from `framer-motion` if not already present
    - _Requirements: 7.3_

  - [x] 5.4 Apply section-label step indicator and Magnetic CTA
    - In the progress bar `<div>`, add `.section-label` class to step label `<span>` elements; wrap the active step number/label in a `<span className="bg-primary/20 px-2 py-0.5 rounded-full">` pill
    - Import `useMagneticCTA` from `@/hooks/useMagneticCTA`; wrap the WhatsApp CTA `<a>` ("Consultar precio real") in `<motion.div ref={ref} style={style}>` from the hook
    - _Requirements: 7.4, 7.5_

---

### Group 4 — Remaining Sections (depends on Group 1)

- [ ] 6. Elevate `ServicesSection.tsx` — glass cards, hover glow, stagger
  - [x] 6.1 Replace service cards with glass cards and hover glow
    - Add `glass-panel shadow-glass` to each card `motion.div`
    - Add `group-hover:shadow-glow-indigo` via a conditional class or CSS group state on hover
    - Keep the existing per-service `radial-gradient` hover glow overlay (`group-hover:opacity-100`)
    - Add `font-bricolage section-scale` to the section `<h2>`
    - _Requirements: 5.1, 5.4, 5.5_

  - [x] 6.2 Add stagger entrance animation to the service grid
    - Import `staggerContainerVariant`, `fadeUpVariant`, `reducedVariant`, `defaultViewport` from `@/lib/animations`
    - Use `useReducedMotion()`; wrap the grid in a stagger container with `staggerChildren: 0.10`; each card uses `fadeUpVariant`
    - Replace existing individual per-card `initial/whileInView` with the stagger pattern
    - _Requirements: 5.2_

- [x] 7. Elevate `HowWeWorkSection.tsx` — alternating slideIn variants
  - [x] 7.1 Apply alternating `slideInLeft`/`slideInRight` variants per step
    - Import `slideInLeftVariant`, `slideInRightVariant`, `reducedVariant`, `defaultViewport` from `@/lib/animations`
    - Use `useReducedMotion()` to select; for each step element, apply `slideInLeftVariant` when `index % 2 === 0` (1-based odd: 1, 3, 5…) and `slideInRightVariant` when `index % 2 === 1` (1-based even: 2, 4, 6…)
    - Each step uses `whileInView` + `defaultViewport`
    - _Requirements: 9.2_

- [x] 8. Elevate `MaintenanceSection.tsx` — card glass and stagger
  - [x] 8.1 Apply `card shadow-glass` to feature cards and add stagger entrance
    - Add `shadow-glass` to each feature card (they already use `.card`); verify `.card` class now references glass shadow after Task 1.2
    - Import `staggerContainerVariant`, `fadeUpVariant`, `reducedVariant`, `defaultViewport` from `@/lib/animations`; use `useReducedMotion()`; wrap the card grid in a stagger container; each card uses `fadeUpVariant`
    - _Requirements: 9.3_

- [x] 9. Elevate `TestimonialsSection.tsx` — glass cards and scaleIn
  - [x] 9.1 Wrap testimonials in glass panels with scaleIn entrance
    - Add `glass-panel` class to each testimonial card wrapper `<div>`
    - Import `staggerContainerVariant`, `scaleInVariant`, `reducedVariant`, `defaultViewport` from `@/lib/animations`; use `useReducedMotion()`; wrap the testimonials grid in a stagger container; each card uses `scaleInVariant`
    - _Requirements: 9.4_

- [x] 10. Elevate `FAQSection.tsx` — AnimatePresence accordion ARIA
  - [x] 10.1 Add ARIA attributes to accordion trigger and content panel
    - On the trigger `<button>`: confirm `aria-expanded={isOpen}` is present; add `aria-controls={\`faq-panel-\${index}\`}` and `id={\`faq-trigger-\${index}\`}`
    - On the content `<div>` (inside AnimatePresence): add `id={\`faq-panel-\${index}\`}`, `role="region"`, `aria-labelledby={\`faq-trigger-\${index}\`}`
    - The `AnimatePresence` + `height: 0 → auto` transition is already implemented; verify `duration: 0.3s ease-in-out` (currently `0.26s`) is within spec tolerance or adjust to `0.3`
    - _Requirements: 9.5, 10.5_

  - [x] 10.2 Add fadeUpVariant entrance animation to FAQ section header
    - Import `fadeUpVariant`, `reducedVariant`, `defaultViewport` from `@/lib/animations`; use `useReducedMotion()`
    - Wrap the header `motion.div` in the imported variant pattern replacing the current inline animation
    - _Requirements: 9.5_

- [ ] 11. Elevate `ContactSection.tsx` — glass form container and Magnetic CTA submit
  - [x] 11.1 Apply glass panel to form container and elevate inputs
    - Add `glass-panel shadow-glass` classes to the form `<div>` container
    - Ensure all `<input>` and `<textarea>` elements use the `.input` CSS class; the elevated focus glow (`focus:shadow-[0_0_0_3px_rgba(61,82,230,0.25)]`) is already defined in Task 1.2
    - _Requirements: 9.6_

  - [x] 11.2 Add Magnetic CTA to the form submit button
    - Import `useMagneticCTA` from `@/hooks/useMagneticCTA`
    - Wrap the submit `<button className="btn-primary ...">` in `<motion.div ref={ref} style={style}>`
    - _Requirements: 9.6_

- [x] 12. Elevate `Navbar.tsx` — raise scroll threshold
  - [x] 12.1 Update scroll threshold from 20px to 60px
    - In the `onScroll` handler, change `window.scrollY > 20` to `window.scrollY > 60`
    - Verify the existing `bg-black/70 backdrop-blur-2xl` conditional class already achieves `blur(20px) saturate(180%)` (Tailwind's `backdrop-blur-2xl` = 40px; optionally tighten to `backdrop-blur-xl` = 24px or use `backdrop-blur-[20px]` to match spec exactly)
    - Confirm `transition-all duration-500` covers the 300ms requirement (500ms is more generous — keep it)
    - _Requirements: 9.7_

- [x] 13. Elevate `Footer.tsx` — gradient border strip and link hover colors
  - [x] 13.1 Add `bg-gradient-editorial` top border strip
    - At the top of the `<footer>` element (before the main content `<div>`), add `<div className="h-px w-full bg-gradient-editorial" aria-hidden="true" />`
    - Remove or keep the existing `border-t border-white/[0.06]` — keep it as a fallback; the gradient strip sits on top
    - _Requirements: 9.8_

  - [x] 13.2 Add `hover:text-primary-400 transition-colors duration-200` to footer nav links
    - In the `footerLinks.map` render, add `hover:text-primary-400 transition-colors duration-200` to the `<a>` className, replacing the current generic `hover:text-white`
    - _Requirements: 9.8_

- [x] 14. Final checkpoint — Ensure all tests pass
  - Run `next build` (or `next dev` and verify no TypeScript/lint errors) across all modified files
  - Confirm BudgetCalculator compiles without the `tod` parse error
  - Verify `lib/animations.ts` and `hooks/useMagneticCTA.ts` export correctly
  - Verify reduced-motion path: test with `prefers-reduced-motion: reduce` in DevTools — all animations should resolve to instant opacity only
  - Verify ARIA attributes on FAQ accordion with browser accessibility tree
  - Ensure all tests pass, ask the user if questions arise.

---

## Notes

- Tasks marked with `*` are optional. No optional tasks exist in this plan — all redesign tasks are required per the requirements document.
- Groups 2, 3, and 4 **must not start** until all five tasks in Group 1 are complete, because they import `lib/animations.ts`, `hooks/useMagneticCTA.ts`, and consume the new CSS classes from `globals.css` and `tailwind.config.ts`.
- Within Group 2, tasks 2–4 (Hero, Projects, Plans) are independent of each other and can run in parallel.
- Within Group 4, tasks 6–13 are independent of each other and can run in parallel.
- The BudgetCalculator (Group 3) is independent of Group 2 and can run concurrently with it.
- The `tod` parse error (Task 5.1) must be the very first sub-task inside Task 5 to unblock TS compilation for the rest of that component.
- Decorative blobs, parallax layers, and grid overlays must carry `aria-hidden="true"` (Property 7 in the design doc).
- When using `useReducedMotion()`, if it returns `true`, use `reducedVariant` for item animations and `{}` (empty object) for container animations — never pass transform-containing variants.

---

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "1.2", "1.3", "1.4", "1.5"] },
    { "id": 1, "tasks": ["2.1", "2.2", "2.3", "3.1", "3.2", "4.1", "4.2", "5.1"] },
    { "id": 2, "tasks": ["5.2", "5.3", "5.4", "6.1", "6.2", "7.1", "8.1", "9.1", "10.1", "10.2", "11.1", "11.2", "12.1", "13.1", "13.2"] }
  ]
}
```
