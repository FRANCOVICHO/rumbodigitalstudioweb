"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import type { HeroConfig } from "@/types";
import { useMagneticCTA } from "@/hooks/useMagneticCTA";
import { fadeUpVariant, reducedVariant, defaultViewport } from "@/lib/animations";

interface HeroSectionProps {
  config: HeroConfig;
}

const stats = [
  { value: "+50", label: "Proyectos" },
  { value: "100%", label: "Satisfacción" },
  { value: "<48h", label: "Respuesta" },
];

const ease = [0.16, 1, 0.3, 1] as const;

export function HeroSection({ config }: HeroSectionProps) {
  const reduced = useReducedMotion();
  const offset = reduced ? 0 : 20;
  const itemVariant = reduced ? reducedVariant : fadeUpVariant;

  const sectionRef = useRef<HTMLElement>(null);
  const { ref: magnetRef, style: magnetStyle } = useMagneticCTA();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const blobY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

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
        className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(61,82,230,0.18),transparent_70%)] blur-3xl animate-blob pointer-events-none"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: blobY }}
        className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(74,144,226,0.12),transparent_70%)] blur-3xl animate-blob-slow pointer-events-none"
      />

      {/* ── Background layers ───────────────────────────── */}
      {/* Primary glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_-5%,rgba(61,82,230,0.22),transparent_70%)]" />
      {/* Secondary glow — bottom right */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-[radial-gradient(circle,rgba(74,144,226,0.08),transparent_70%)]" />
      {/* Fine grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.03) 1px,transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
      {/* Top gradient fade */}
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-black to-transparent" />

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
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0d1140] border border-[#3d52e6]/40 text-[11px] font-bold text-[#7b93f8] tracking-[0.12em] uppercase shadow-[0_0_20px_rgba(61,82,230,0.2)]">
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
              <span className="text-white">Tu negocio</span>
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #ffffff 0%, #c7d7fe 40%, #7b93f8 75%, #4A90E2 100%)",
                }}
              >
                merece una web
              </span>
              <br />
              <span className="text-white">que venda.</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: offset }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease }}
              className="text-base sm:text-lg text-[#94a3b8] max-w-[480px] mx-auto lg:mx-0 leading-[1.7]"
            >
              Diseñamos y desarrollamos sitios web premium para emprendedores y empresas que quieren atraer más clientes, sin complicaciones técnicas.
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
                  Ver proyectos
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
              </motion.div>
              <Link href="#contacto" className="btn-ghost">
                Solicitar presupuesto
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
            <div className="relative w-full max-w-[520px] mx-auto">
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
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-px h-12 bg-gradient-to-b from-white/40 via-white/20 to-transparent"
        />
      </motion.div>
    </section>
  );
}
