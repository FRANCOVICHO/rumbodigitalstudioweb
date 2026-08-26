"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Code, ShoppingCart, Rocket, Palette, Smartphone, Server,
  Search, Cloud, Wrench, Lightbulb, RefreshCw, Plug, Zap, LucideIcon,
} from "lucide-react";
import type { Service } from "@/types";
import {
  staggerContainerVariant,
  fadeUpVariant,
  reducedVariant,
  defaultViewport,
} from "@/lib/animations";

const iconMap: Record<string, LucideIcon> = {
  Code, ShoppingCart, Rocket, Palette, Smartphone, Server,
  Search, Cloud, Wrench, Lightbulb, RefreshCw, Plug, Zap,
};

interface ServicesSectionProps {
  services: Service[];
}

export function ServicesSection({ services }: ServicesSectionProps) {
  const reduced = useReducedMotion();
  const containerVariant = reduced
    ? {}
    : { ...staggerContainerVariant, visible: { transition: { staggerChildren: 0.10 } } };
  const itemVariant = reduced ? reducedVariant : fadeUpVariant;

  return (
    <section id="servicios" className="py-24 md:py-36 bg-black">
      {/* Top separator */}
      <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="container mx-auto px-4 sm:px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-12 md:mb-16"
        >
          <p className="section-label mb-3">Servicios</p>
          <h2 className="font-bricolage section-scale font-bold text-white leading-[1.1] tracking-[-0.02em] mb-4">
            Todo lo que tu negocio<br className="hidden sm:block" /> necesita, en un solo lugar.
          </h2>
          <p className="text-[#64748b] text-sm sm:text-base max-w-lg mx-auto leading-[1.7]">
            Desde tu primera web hasta integraciones avanzadas — construimos exactamente lo que necesitás.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4"
        >
          {services.map((service) => {
            const Icon = iconMap[service.icon] ?? Zap;
            return (
              <motion.div
                key={service.id}
                variants={itemVariant}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group relative p-4 sm:p-5 rounded-2xl glass-panel shadow-glass hover:border-white/[0.16] hover:shadow-glow-indigo transition-all duration-300 overflow-hidden"
              >
                {/* Hover radial glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle at 30% 20%, ${service.color}20 0%, transparent 65%)`,
                  }}
                />
                {/* Inset top highlight */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                  className="relative w-10 h-10 rounded-xl flex items-center justify-center mb-3.5"
                  style={{ backgroundColor: `${service.color}18`, color: service.color }}
                >
                  <Icon className="w-5 h-5" />
                </motion.div>

                {/* Text */}
                <h3 className="relative text-[13px] font-bold text-white/90 group-hover:text-white mb-1.5 transition-colors duration-200 leading-snug">
                  {service.name}
                </h3>
                <p className="relative text-[12px] text-[#64748b] group-hover:text-[#94a3b8] leading-relaxed transition-colors duration-200">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
