"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Check, X, ArrowRight, Sparkles } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import {
  staggerContainerVariant,
  scaleInVariant,
  reducedVariant,
  defaultViewport,
} from "@/lib/animations";
import type { Plan } from "@/types";

interface PlansSectionProps {
  plans: Plan[];
}

export function PlansSection({ plans }: PlansSectionProps) {
  const reduced = useReducedMotion();
  const containerVariant = reduced ? {} : staggerContainerVariant;
  const itemVariant = reduced ? reducedVariant : scaleInVariant;

  return (
    <section id="planes" className="py-24 md:py-36 bg-black relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_100%,rgba(61,82,230,0.08),transparent)]" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-12 md:mb-16"
        >
          <p className="section-label mb-3">Precios</p>
          <h2 className="font-bricolage section-scale font-bold text-white mb-4">
            Invertí en tu negocio<br className="hidden sm:block" /> con precios claros.
          </h2>
          <p className="text-[#64748b] text-sm sm:text-base max-w-md mx-auto leading-[1.7]">
            Sin letra chica. Sin costos ocultos. El precio que ves es el precio que pagás.
          </p>
        </motion.div>

        {/* Plans */}
        <motion.div
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 items-start max-w-5xl mx-auto sm:overflow-x-auto sm:snap-x sm:snap-mandatory"
        >
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              variants={itemVariant}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className={`relative flex flex-col rounded-2xl overflow-hidden transition-all duration-300 sm:snap-center ${
                plan.highlighted
                  ? "bg-[#080d2a] bg-gradient-editorial shadow-glow-indigo border border-primary-500/50"
                  : "glass-panel shadow-glass"
              }`}
            >
              {/* Background */}
              {plan.highlighted ? (
                <div className="absolute inset-0 bg-[#080d2a]">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(61,82,230,0.3),transparent)]" />
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#3d52e6] to-transparent" />
                </div>
              ) : (
                <div className="absolute inset-0 bg-[#0a0a14]">
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
                </div>
              )}

              {/* Content */}
              <div className="relative p-6 flex flex-col h-full">

                {/* Popular badge */}
                {plan.badge && (
                  <div className="flex items-center gap-1.5 mb-5">
                    <Sparkles className="w-3 h-3 text-[#7b93f8]" aria-hidden="true" />
                    <span className="bg-primary/20 px-3 py-1 rounded-full inline-flex">
                      <span className="section-label">{plan.badge}</span>
                    </span>
                  </div>
                )}

                {/* Plan name + desc */}
                <div className="mb-6 pt-1">
                  <h3 className="text-lg font-bold text-white mb-1.5">{plan.name}</h3>
                  <p className="text-[13px] text-[#64748b] leading-relaxed">{plan.description}</p>
                </div>

                {/* Price */}
                <div className="mb-6 pb-6 border-b border-white/[0.07]">
                  {plan.price === 0 ? (
                    <div>
                      <div
                        className="font-bricolage text-5xl font-bold bg-clip-text text-transparent"
                        style={{ backgroundImage: "linear-gradient(90deg, #ffffff 0%, #c7d7fe 40%, #7b93f8 75%, #4A90E2 100%)" }}
                      >
                        A consultar
                      </div>
                      <div className="text-[12px] text-[#64748b] mt-1">Presupuesto personalizado</div>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-baseline gap-1.5">
                        <span
                          className="font-bricolage text-5xl font-bold bg-clip-text text-transparent leading-none"
                          style={{ backgroundImage: "linear-gradient(90deg, #ffffff 0%, #c7d7fe 40%, #7b93f8 75%, #4A90E2 100%)" }}
                        >
                          {formatPrice(plan.price, plan.currency)}
                        </span>
                      </div>
                      <div className="text-[12px] text-[#64748b] mt-1.5">por {plan.period}</div>
                    </div>
                  )}
                </div>

                {/* Features */}
                <ul className="space-y-3 flex-1 mb-7">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <div className="w-4 h-4 rounded-full bg-[#3d52e6]/20 border border-[#3d52e6]/40 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-2.5 h-2.5 text-[#7b93f8]" />
                      </div>
                      <span className="text-[13px] text-[#94a3b8] leading-snug">{feat}</span>
                    </li>
                  ))}
                  {plan.notIncluded.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <div className="w-4 h-4 rounded-full bg-white/[0.04] flex items-center justify-center shrink-0 mt-0.5">
                        <X className="w-2.5 h-2.5 text-white/25" />
                      </div>
                      <span className="text-[13px] text-white/30 leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href={plan.ctaHref}
                  className={`group flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl text-sm font-semibold transition-all duration-200 active:scale-[0.98] ${
                    plan.highlighted
                      ? "bg-[#3d52e6] hover:bg-[#4d62f0] text-white shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_4px_20px_rgba(61,82,230,0.5)] hover:shadow-[0_4px_28px_rgba(61,82,230,0.7)]"
                      : "bg-white/[0.07] hover:bg-white/[0.12] border border-white/[0.1] hover:border-white/[0.2] text-white/85 hover:text-white"
                  }`}
                >
                  {plan.ctaLabel}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Footnote */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-[12px] text-[#475569] mt-8"
        >
          ¿Proyecto especial?{" "}
          <a href="#contacto" className="text-[#7b93f8] hover:text-[#a5b8fc] transition-colors underline underline-offset-2">
            Hablemos y armamos algo a medida.
          </a>
        </motion.p>
      </div>
    </section>
  );
}
