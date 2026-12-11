import type { Variants } from "framer-motion";

/** Viewport config used on every whileInView section */
export const defaultViewport = { once: true, margin: "-80px" } as const;

/** Spring physics used on all entrance transforms */
export const springTransition = {
  type: "spring",
  stiffness: 80,
  damping: 20,
} as const;

/** Reduced-motion-safe fade only — no transforms */
export const reducedVariant: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.15 } },
};

export const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 18 },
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
