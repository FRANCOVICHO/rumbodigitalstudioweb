"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  staggerContainerVariant,
  fadeUpVariant,
  reducedVariant,
  defaultViewport,
} from "@/lib/animations";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";

interface ProjectsSectionProps {
  projects: Project[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const reduced = useReducedMotion();
  const containerVariant = reduced
    ? {}
    : { ...staggerContainerVariant, visible: { transition: { staggerChildren: 0.10 } } };
  const itemVariant = reduced ? reducedVariant : fadeUpVariant;

  return (
    <section id="proyectos" className="py-24 md:py-36 bg-[#03030a]">
      <div className="container mx-auto px-4 sm:px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-14 md:mb-16"
        >
          <div>
            <p className="section-label mb-3">Portafolio</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-[1.1] tracking-[-0.02em]">
              Resultados que<br />hablan por sí solos.
            </h2>
          </div>
          <p className="text-[#64748b] text-sm max-w-[260px] md:text-right leading-relaxed">
            Proyectos reales para negocios reales. Clic en cualquier tarjeta para ver el demo en vivo.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariant}
              whileHover={{ y: -6 }}
              className="group relative card overflow-hidden"
            >
              {/* Screenshot */}
              <div className="relative aspect-[16/10] overflow-hidden bg-[#06060f]">
                {/* Glass hover overlay — R9.1 */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 glass-panel opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
                  style={{ mixBlendMode: "overlay" }}
                />
                <Image
                  src={project.imageUrl}
                  alt={`Preview de ${project.name}`}
                  fill
                  className="object-cover object-top group-hover:scale-[1.05] transition-transform duration-700 ease-out"
                  unoptimized
                />
                {/* Gradient overlay always visible at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a14]/90 via-[#0a0a14]/20 to-transparent" />

                {/* Demo overlay on hover */}
                {project.demoUrl && (
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/40 backdrop-blur-[2px]">
                    <Link
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black text-sm font-bold transition-all hover:scale-105 shadow-[0_4px_24px_rgba(0,0,0,0.5)]"
                      onClick={e => e.stopPropagation()}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                      Ver demo en vivo
                    </Link>
                  </div>
                )}

                {/* Featured badge */}
                {project.featured && (
                  <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] rounded-full bg-[#3d52e6]/90 text-white font-bold tracking-wide backdrop-blur-sm shadow-[0_0_12px_rgba(61,82,230,0.5)]">
                    DESTACADO
                  </span>
                )}

                {/* Category pill */}
                <span className="absolute bottom-3 right-3 px-2.5 py-1 text-[10px] rounded-full bg-black/60 text-white/70 font-medium backdrop-blur-sm border border-white/[0.1] capitalize">
                  {project.category}
                </span>
              </div>

              {/* Info */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-bold text-white text-[15px] leading-snug group-hover:text-[#a5b8fc] transition-colors duration-200">
                    {project.name}
                  </h3>
                  {project.demoUrl && (
                    <Link
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 p-1.5 rounded-lg text-white/30 hover:text-white hover:bg-white/[0.08] transition-all"
                      aria-label={`Ver demo de ${project.name}`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
                <p className="text-[#64748b] text-[13px] leading-relaxed mb-4">{project.description}</p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-[11px] rounded-lg bg-white/[0.05] text-white/55 border border-white/[0.08] font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
