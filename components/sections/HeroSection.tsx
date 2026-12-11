"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import type { HeroConfig } from "@/types";
import { useMagneticCTA } from "@/hooks/useMagneticCTA";

interface HeroSectionProps {
  config: HeroConfig;
}

const stats = [
  { value: "Diseño", label: "hecho para tu negocio" },
  { value: "Móvil", label: "claro en cada pantalla" },
  { value: "Cercano", label: "del boceto al lanzamiento" },
];

const ease = [0.16, 1, 0.3, 1] as const;

export function HeroSection({ config }: HeroSectionProps) {
  const reduced = useReducedMotion();
  const offset = reduced ? 0 : 20;

  const sectionRef = useRef<HTMLElement>(null);
  const { ref: magnetRef, style: magnetStyle } = useMagneticCTA();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const blobY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 42]);

  return (
    <section
      ref={sectionRef}
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden bg-black"
    >
      {/* Animated blobs — parallax depth */}
      <motion.div
        aria-hidden="true"
        style={{ y: blobY }}
        className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(61,82,230,0.11),transparent_70%)] blur-3xl pointer-events-none"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: blobY }}
        className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(74,144,226,0.08),transparent_70%)] blur-3xl pointer-events-none"
      />

      {/* ── Background layers ───────────────────────────── */}
      {/* Primary glow */}
      <div aria-hidden="true" className="hero-background-glow absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_-5%,rgba(61,82,230,0.22),transparent_70%)]" />
      {/* Secondary glow — bottom right */}
      <div aria-hidden="true" className="hero-background-glow-secondary absolute bottom-0 right-0 w-[600px] h-[400px] bg-[radial-gradient(circle,rgba(74,144,226,0.08),transparent_70%)]" />
      {/* Fine grid */}
      <div aria-hidden="true" className="hero-background-grid absolute inset-0" />
      <div aria-hidden="true" className="hero-orbit">
        <span className="hero-orbit-marker" />
      </div>
      {/* Top gradient fade */}
      <div aria-hidden="true" className="hero-background-fade absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-black to-transparent" />

      {/* ── Content ───────────────────────────────────── */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 pt-28 pb-20 md:pt-40 md:pb-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* LEFT */}
          <div className="space-y-7 text-center lg:text-left">

            {/* Badge */}
            {config.badgeText && (
              <motion.div
                initial={{ opacity: 0, y: offset }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease }}
                className="flex justify-center lg:justify-start"
              >
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-[#3157e8]/20 text-[11px] font-bold text-[#3157e8] tracking-[0.12em] uppercase shadow-[0_0_20px_rgba(61,82,230,0.2)]">
                  <Sparkles className="w-3 h-3" />
                  {config.badgeText}
                </span>
              </motion.div>
            )}

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: offset }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease }}
              className="display-scale font-bricolage font-bold leading-[1.04] tracking-[-0.02em]"
            >
              <span className="text-white">Una web que</span>
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #3157e8 0%, #4d6cf0 65%, #4A90E2 100%)",
                }}
              >
                abre camino
              </span>
              <br />
              <span className="text-white">a tu negocio.</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: offset }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease }}
              className="text-base sm:text-lg text-[#94a3b8] max-w-[480px] mx-auto lg:mx-0 leading-[1.7]"
            >
              Del primer boceto al lanzamiento: diseño y desarrollo web a medida, claro en cada pantalla y fácil de usar.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: offset }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease }}
              className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
            >
              <motion.div ref={magnetRef} style={magnetStyle} className="inline-flex">
                <Link href={config.ctaPrimaryHref} className="btn-primary group">
                  Explorar proyectos
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
              </motion.div>
              <Link href="#contacto" className="btn-ghost">
                Hablemos de tu idea
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: offset }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34, ease }}
              className="flex items-center gap-8 justify-center lg:justify-start pt-1"
            >
              {stats.map((s, i) => (
                <div
                  key={i}
                  className={`text-center lg:text-left ${i > 0 ? "pl-8 border-l border-white/[0.08]" : ""}`}
                >
                  <div className="text-2xl font-extrabold text-white tracking-tight">{s.value}</div>
                  <div className="text-xs text-[#64748b] mt-0.5 font-medium">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT — image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: reduced ? 0 : 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease }}
            className="relative flex items-center justify-center"
          >
            {/* Multi-layer glow */}
            <div className="absolute -inset-8 bg-[radial-gradient(ellipse,rgba(61,82,230,0.25),transparent_70%)] blur-2xl" />
            <div className="absolute -inset-4 bg-[radial-gradient(ellipse,rgba(74,144,226,0.12),transparent_60%)] blur-xl" />

            {/* Image container */}
            <div className="hero-artwork relative w-full max-w-[520px] mx-auto">
              <div className="relative aspect-[4/3]">
                <Image
                  src={config.heroImageUrl}
                  alt="Rumbo Digital Studio — Proyectos web premium"
                  fill
                  className="object-contain drop-shadow-[0_20px_60px_rgba(61,82,230,0.4)]"
                  priority
                />
              </div>
              {/* Bottom reflection */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-primary-600/20 blur-2xl rounded-full" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="hero-scroll-cue absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={reduced ? undefined : { y: [0, 6, 0] }}
          transition={reduced ? undefined : { repeat: Infinity, duration: 2.6, ease: "easeInOut" }}
          className="hero-scroll-line w-px h-12 bg-gradient-to-b from-white/40 via-white/20 to-transparent"
        />
      </motion.div>
    </section>
  );
}
