"use client";
import { useRef, useEffect } from "react";
import { useMotionValue, useSpring, useReducedMotion } from "framer-motion";

const PROXIMITY = 80; // px radius
const DAMPING = 20;
const STIFFNESS = 150;

export function useMagneticCTA() {
  const ref = useRef<HTMLDivElement>(null);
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

    function onLeave() {
      rawX.set(0);
      rawY.set(0);
    }

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [reduced, rawX, rawY]);

  return { ref, style: reduced ? {} : { x, y } };
}
