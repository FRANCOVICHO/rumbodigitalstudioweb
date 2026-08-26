"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import type { FAQItem } from "@/types";
import { fadeUpVariant, reducedVariant, defaultViewport } from "@/lib/animations";

interface FAQSectionProps {
  items: FAQItem[];
}

export function FAQSection({ items }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const reduced = useReducedMotion();

  return (
    <section id="faq" className="py-24 md:py-36 bg-[#03030a]">
      <div className="container mx-auto px-4 sm:px-6">

        {/* Header */}
        <motion.div
          variants={reduced ? reducedVariant : fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="text-center mb-12 md:mb-16"
        >
          <p className="section-label mb-3">FAQ</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-[1.1] tracking-[-0.02em] mb-4">
            Preguntas frecuentes.
          </h2>
          <p className="text-[#64748b] text-sm sm:text-base max-w-md mx-auto">
            Si no encontrás lo que buscás,{" "}
            <a href="#contacto" className="text-[#7b93f8] hover:text-[#a5b8fc] transition-colors underline underline-offset-2">
              escribinos directamente.
            </a>
          </p>
        </motion.div>

        {/* Accordion */}
        <div className="max-w-2xl mx-auto space-y-2.5">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.04 }}
                className={`rounded-xl overflow-hidden border transition-all duration-300 ${
                  isOpen
                    ? "bg-[#080d2a] border-[#3d52e6]/40 shadow-[0_0_20px_rgba(61,82,230,0.1)]"
                    : "bg-[#0a0a14] border-white/[0.08] hover:border-white/[0.16]"
                }`}
              >
                <button
                  className="w-full flex items-center justify-between px-5 py-4.5 py-[18px] text-left gap-4"
                  onClick={() => setOpenIndex(prev => prev === index ? null : index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  id={`faq-trigger-${index}`}
                >
                  <span className={`text-[14px] font-semibold leading-snug transition-colors duration-200 ${isOpen ? "text-white" : "text-white/80"}`}>
                    {item.question}
                  </span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className={`shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-200 ${
                      isOpen
                        ? "bg-[#3d52e6]/25 text-[#7b93f8]"
                        : "bg-white/[0.06] text-white/50"
                    }`}
                  >
                    {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      id={`faq-panel-${index}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                    >
                      <p className="px-5 pb-5 text-[13px] text-[#94a3b8] leading-[1.75]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
