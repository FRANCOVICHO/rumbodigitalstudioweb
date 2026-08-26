"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MessageCircle, Send, CheckCircle, ArrowRight } from "lucide-react";
import { useMagneticCTA } from "@/hooks/useMagneticCTA";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
}

const PB_URL = process.env.NEXT_PUBLIC_POCKETBASE_URL;

const DEFAULTS = {
  email: "digitalstudiorumbo@gmail.com",
  phone: "+54 02920 245637",
  whatsapp_number: "5402920245637",
  instagram_url: "https://instagram.com/_rumbodigitalstudio",
};

function buildWhatsAppUrl(waNumber: string, name: string, email: string, service: string, message: string) {
  const text = `Hola! Soy ${name} (${email}).${service ? ` Me interesa: ${service}.` : ""} ${message}`;
  return `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
}

export function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);
  const [contactInfo, setContactInfo] = useState(DEFAULTS);
  const { ref: magnetRef, style: magnetStyle } = useMagneticCTA();

  useEffect(() => {
    if (!PB_URL) return;
    fetch(`${PB_URL}/api/collections/site_config/records`)
      .then(r => r.json())
      .then(d => {
        const cfg: Record<string, string> = {};
        (d.items || []).forEach((item: { key: string; value: string }) => { cfg[item.key] = item.value; });
        setContactInfo(prev => ({ ...prev, ...cfg }));
      })
      .catch(() => {});
  }, []);

  function validate() {
    const e: Record<string, string> = {};
    if (form.name.length < 2 || form.name.length > 100) e.name = "Mínimo 2 caracteres";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Email inválido";
    if (form.message.length < 10 || form.message.length > 1000) e.message = "Mínimo 10 caracteres";
    if (form.phone && !/^\+?[\d\s\-()]{7,20}$/.test(form.phone)) e.phone = "Formato inválido";
    return e;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    window.open(buildWhatsAppUrl(contactInfo.whatsapp_number, form.name, form.email, form.service, form.message), "_blank");
    setSubmitted(true);
    setForm({ name: "", email: "", phone: "", service: "", message: "" });
  }

  const contactItems = [
    {
      href: `mailto:${contactInfo.email}`,
      icon: Mail,
      label: "Email",
      value: contactInfo.email,
      iconBg: "bg-[#3d52e6]/15",
      iconBorder: "border-[#3d52e6]/30",
      iconColor: "text-[#7b93f8]",
      hoverBorder: "hover:border-[#3d52e6]/40",
      hoverText: "group-hover:text-[#a5b8fc]",
      target: undefined,
    },
    {
      href: `tel:${contactInfo.phone}`,
      icon: Phone,
      label: "Teléfono",
      value: contactInfo.phone,
      iconBg: "bg-[#3d52e6]/15",
      iconBorder: "border-[#3d52e6]/30",
      iconColor: "text-[#7b93f8]",
      hoverBorder: "hover:border-[#3d52e6]/40",
      hoverText: "group-hover:text-[#a5b8fc]",
      target: undefined,
    },
    {
      href: `https://wa.me/${contactInfo.whatsapp_number}?text=Hola%2C%20me%20interesa%20un%20presupuesto`,
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Chatear ahora",
      iconBg: "bg-green-500/10",
      iconBorder: "border-green-500/25",
      iconColor: "text-green-400",
      hoverBorder: "hover:border-green-500/40",
      hoverText: "group-hover:text-green-300",
      target: "_blank",
    },
    {
      href: contactInfo.instagram_url,
      icon: InstagramIcon,
      label: "Instagram",
      value: "@_rumbodigitalstudio",
      iconBg: "bg-pink-500/10",
      iconBorder: "border-pink-500/25",
      iconColor: "text-pink-400",
      hoverBorder: "hover:border-pink-500/40",
      hoverText: "group-hover:text-pink-300",
      target: "_blank",
    },
  ];

  return (
    <section id="contacto" className="py-24 md:py-36 bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,rgba(61,82,230,0.09),transparent_65%)]" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-12 md:mb-16"
        >
          <p className="section-label mb-3">Contacto</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-[1.1] tracking-[-0.02em] mb-4">
            Contanos tu proyecto.<br className="hidden sm:block" /> Empecemos hoy.
          </h2>
          <p className="text-[#64748b] text-sm sm:text-base max-w-md mx-auto leading-[1.7]">
            Respondemos en menos de 24 horas. Sin compromiso.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-14 max-w-5xl mx-auto">

          {/* LEFT — contact info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-2 space-y-3"
          >
            <div className="mb-6">
              <h3 className="text-lg font-bold text-white mb-2">Contacto directo</h3>
              <p className="text-[13px] text-[#64748b] leading-relaxed">
                Elegí el canal que prefieras. Respondemos en todos.
              </p>
            </div>

            {contactItems.map(({ href, icon: Icon, label, value, iconBg, iconBorder, iconColor, hoverBorder, hoverText, target }) => (
              <motion.a
                key={label}
                href={href}
                target={target}
                rel={target === "_blank" ? "noopener noreferrer" : undefined}
                whileHover={{ x: 3, transition: { duration: 0.15 } }}
                className={`flex items-center gap-3.5 p-4 rounded-xl bg-[#0a0a14] border border-white/[0.08] ${hoverBorder} hover:bg-[#0d0d1e] transition-all duration-200 group shadow-[0_1px_0_rgba(255,255,255,0.03)]`}
              >
                <div className={`w-9 h-9 rounded-xl ${iconBg} border ${iconBorder} flex items-center justify-center shrink-0`}>
                  <Icon className={`w-4 h-4 ${iconColor}`} />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] text-[#475569] uppercase tracking-[0.12em] font-semibold mb-0.5">{label}</div>
                  <div className={`text-[13px] text-[#94a3b8] ${hoverText} transition-colors duration-200 truncate font-medium`}>{value}</div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-white/20 group-hover:text-white/50 ml-auto shrink-0 group-hover:translate-x-0.5 transition-all duration-200" />
              </motion.a>
            ))}
          </motion.div>

          {/* RIGHT — form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-3 glass-panel shadow-glass"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center justify-center h-full text-center p-12 rounded-2xl bg-green-500/[0.05] border border-green-500/20 space-y-4"
              >
                <div className="w-14 h-14 rounded-2xl bg-green-500/15 border border-green-500/25 flex items-center justify-center">
                  <CheckCircle className="w-7 h-7 text-green-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1.5">¡Se abrió WhatsApp!</h3>
                  <p className="text-[#64748b] text-sm">Tu mensaje está listo. Te respondemos pronto.</p>
                </div>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2.5 rounded-xl bg-white/[0.07] hover:bg-white/[0.12] border border-white/[0.1] text-white text-sm font-medium transition-all active:scale-[0.98]"
                >
                  Enviar otro mensaje
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-3">
                {/* Row 1 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <div className={`relative rounded-xl transition-all duration-200 ${focused === "name" ? "ring-1 ring-[#3d52e6]/70" : ""}`}>
                      <input
                        className="input"
                        placeholder="Nombre *"
                        value={form.name}
                        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                        onFocus={() => setFocused("name")}
                        onBlur={() => setFocused(null)}
                      />
                    </div>
                    {errors.name && <p className="text-red-400 text-[11px] mt-1 pl-1">{errors.name}</p>}
                  </div>
                  <div>
                    <div className={`relative rounded-xl transition-all duration-200 ${focused === "email" ? "ring-1 ring-[#3d52e6]/70" : ""}`}>
                      <input
                        className="input"
                        type="email"
                        placeholder="Email *"
                        value={form.email}
                        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                        onFocus={() => setFocused("email")}
                        onBlur={() => setFocused(null)}
                      />
                    </div>
                    {errors.email && <p className="text-red-400 text-[11px] mt-1 pl-1">{errors.email}</p>}
                  </div>
                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <div className={`relative rounded-xl transition-all duration-200 ${focused === "phone" ? "ring-1 ring-[#3d52e6]/70" : ""}`}>
                      <input
                        className="input"
                        type="tel"
                        placeholder="Teléfono (opcional)"
                        value={form.phone}
                        onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                        onFocus={() => setFocused("phone")}
                        onBlur={() => setFocused(null)}
                      />
                    </div>
                    {errors.phone && <p className="text-red-400 text-[11px] mt-1 pl-1">{errors.phone}</p>}
                  </div>
                  <select
                    className="input cursor-pointer"
                    value={form.service}
                    onChange={e => setForm(f => ({ ...f, service: e.target.value }))}
                  >
                    <option value="" className="bg-[#0a0a14]">Servicio de interés</option>
                    <option value="Landing Page" className="bg-[#0a0a14]">Landing Page</option>
                    <option value="E-commerce" className="bg-[#0a0a14]">E-commerce</option>
                    <option value="Desarrollo Web" className="bg-[#0a0a14]">Desarrollo Web</option>
                    <option value="Diseño UI/UX" className="bg-[#0a0a14]">Diseño UI/UX</option>
                    <option value="Mantenimiento" className="bg-[#0a0a14]">Mantenimiento</option>
                    <option value="Otro" className="bg-[#0a0a14]">Otro</option>
                  </select>
                </div>

                {/* Textarea */}
                <div>
                  <div className={`relative rounded-xl transition-all duration-200 ${focused === "message" ? "ring-1 ring-[#3d52e6]/70" : ""}`}>
                    <textarea
                      className="input resize-none"
                      rows={5}
                      placeholder="Contanos tu proyecto... *"
                      value={form.message}
                      onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                      onFocus={() => setFocused("message")}
                      onBlur={() => setFocused(null)}
                    />
                  </div>
                  {errors.message && <p className="text-red-400 text-[11px] mt-1 pl-1">{errors.message}</p>}
                </div>

                {/* Submit */}
                <motion.div ref={magnetRef} style={magnetStyle}>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-primary w-full py-4 text-base shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_4px_20px_rgba(61,82,230,0.5)] hover:shadow-[0_4px_28px_rgba(61,82,230,0.7)]"
                >
                  <Send className="w-4 h-4" />
                  Enviar por WhatsApp
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
                </motion.div>

                <p className="text-[11px] text-[#475569] text-center pt-0.5">
                  Al hacer clic se abrirá WhatsApp con tu mensaje prellenado.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
