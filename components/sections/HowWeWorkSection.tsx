"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MessageSquare, Lightbulb, Code, CheckSquare, Rocket, LucideIcon } from "lucide-react";
import { slideInLeftVariant, slideInRightVariant, reducedVariant, defaultViewport } from "@/lib/animations";

interface Step {
  num: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    num: "01",
    icon: MessageSquare,
    title: "Consulta inicial",
    description: "Entendemos tu negocio, objetivos y qué querés lograr con tu presencia digital.",
  },
  {
    num: "02",
    icon: Lightbulb,
    title: "Propuesta y diseño",
    description: "Una propuesta técnica y visual personalizada. Sin plantillas genéricas.",
  },
  {
    num: "03",
    icon: Code,
    title: "Desarrollo",
    description: "Construimos con tecnología de primer nivel: rápido, seguro y optimizado.",
  },
  {
    num: "04",
    icon: CheckSquare,
    title: "Revisión y ajustes",
    description: "Probamos todo a fondo y ajustamos según tu feedback antes de salir al aire.",
  },
  {
    num: "05",
    icon: Rocket,
    title: "Lanzamiento",
    description: "Publicamos y te acompañamos en los primeros pasos para que todo salga perfecto.",
  },
];

export function HowWeWorkSection() {
  const reduced = useReducedMotion();

  return (
    <section id="como-trabajamos" className="py-24 md:py-36 bg-[#03030a] relative overflow-hidden">
      {/* Ambient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[radial-gradient(ellipse,rgba(61,82,230,0.07),transparent_70%)] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-16 md:mb-20"
        >
          <p className="section-label mb-3">Proceso</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-[1.1] tracking-[-0.02em] mb-4">
            Simple, transparente,<br className="hidden sm:block" /> sin sorpresas.
          </h2>
          <p className="text-[#64748b] text-sm sm:text-base max-w-md mx-auto leading-[1.7]">
            Un proceso probado que llevó decenas de proyectos del concepto a la realidad.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative max-w-5xl mx-auto">
          {/* Desktop connector line */}
          <div className="hidden lg:block absolute top-[38px] left-[10%] right-[10%] h-px">
            <div className="h-full bg-gradient-to-r from-transparent via-[#3d52e6]/25 to-transparent" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-6">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.num}
                  variants={reduced ? reducedVariant : (i % 2 === 0 ? slideInLeftVariant : slideInRightVariant)}
                  initial="hidden"
                  whileInView="visible"
                  viewport={defaultViewport}
                  className="flex flex-col items-center text-center group"
                >
                  {/* Icon box */}
                  <motion.div
                    whileHover={{ scale: 1.08, y: -2 }}
                    transition={{ duration: 0.2 }}
                    className="relative z-10 mb-5 w-[76px] h-[76px] rounded-2xl bg-[#0a0a14] border border-white/[0.1] group-hover:border-[#3d52e6]/50 flex items-center justify-center transition-colors duration-300 shadow-[0_1px_0_rgba(255,255,255,0.05),0_4px_20px_rgba(0,0,0,0.5)]"
                  >
                    {/* Hover glow */}
                    <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle,rgba(61,82,230,0.2),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <Icon className="w-7 h-7 text-[#7b93f8] relative z-10" />
                    {/* Step number */}
                    <span className="absolute -top-2.5 -right-2.5 w-5 h-5 rounded-full bg-[#3d52e6] text-white text-[9px] font-extrabold flex items-center justify-center border-2 border-[#03030a] shadow-[0_0_8px_rgba(61,82,230,0.6)]">
                      {i + 1}
                    </span>
                  </motion.div>

                  <h3 className="text-[13px] font-bold text-white mb-1.5 group-hover:text-[#a5b8fc] transition-colors duration-200">{s.title}</h3>
                  <p className="text-[12px] text-[#64748b] leading-relaxed max-w-[150px]">{s.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
