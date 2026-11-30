"use client";

import { useState } from "react";
import Script from "next/script";
import { motion } from "framer-motion";
import { Mail, Send, User, MessageSquare, Sparkles, CheckCircle, ArrowRight, Github, Linkedin, Instagram } from "lucide-react";
import Reveal from "@/components/motion/Reveal";

// Type window.hcaptcha so we don't need ts-ignore
declare global {
  interface Window {
    hcaptcha?: { reset: () => void };
  }
}

// Animated background grid
function GridBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
    </div>
  );
}

// Contact methods data
const contactMethods = [
  {
    icon: Mail,
    label: "Correo",
    value: "me@osvaldorestrepo.dev",
    href: "mailto:me@osvaldorestrepo.dev",
    gradient: "from-accent to-accent-soft",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "osvaldorestrepo",
    href: "https://linkedin.com/in/osvaldorestrepo",
    gradient: "from-accent to-accent-soft",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "bugfreewaldo",
    href: "https://github.com/bugfreewaldo",
    gradient: "from-accent to-accent-soft",
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@waldos.code.lab",
    href: "https://www.instagram.com/waldos.code.lab/",
    gradient: "from-accent to-accent-soft",
  },
];

export default function ContactPageEs() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault();
    setStatus("sending");
    setError(null);

    const form = e.currentTarget;
    const data = new FormData(form);

    // Create a nicer subject line using the name field
    const rawName = data.get("name");
    const name =
      typeof rawName === "string" && rawName.trim() ? rawName.trim() : "Website contact";
    data.set("_subject", `Portfolio Contact — ${name}`);

    // Require hCaptcha token before submitting
    const token = data.get("h-captcha-response");
    if (!token) {
      setStatus("idle");
      setError("Por favor completa el captcha.");
      return;
    }

    try {
      const res = await fetch("https://formspree.io/f/mzzakedj", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setStatus("sent");
        form.reset();
        if (typeof window !== "undefined") window.hcaptcha?.reset();
        return;
      }

      // Try to extract a helpful error message from Formspree
      let message = "Algo salió mal. Inténtalo de nuevo.";
      try {
        const body: unknown = await res.json();
        if (typeof body === "object" && body && "error" in body) {
          const err = (body as { error?: unknown }).error;
          if (typeof err === "string" && err.trim()) message = err;
        }
      } catch {
        /* ignore JSON parse errors */
      }
      setError(message);
      setStatus("error");
    } catch {
      setError("Error de red. Inténtalo de nuevo.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <main className="relative min-h-screen">
        <GridBackground />
        <div className="max-w-xl mx-auto px-4 py-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            role="status"
            aria-live="polite"
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-flex p-4 rounded-full bg-gradient-to-br from-accent to-accent-soft mb-6"
            >
              <CheckCircle className="w-12 h-12 text-accent-fg" />
            </motion.div>

            <h1 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white">
              ¡Mensaje enviado!
            </h1>
            <p className="text-zinc-600 dark:text-zinc-400 mt-3 text-lg">
              Gracias por escribirme. Te respondo lo antes posible.
            </p>

            <motion.button
              onClick={() => setStatus("idle")}
              className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-accent to-accent-soft text-accent-fg font-medium hover:from-accent-soft hover:to-accent-soft transition-all shadow-lg"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Enviar otro mensaje
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </motion.div>
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen">
      <GridBackground />

      {/* hCaptcha script */}
      <Script src="https://hcaptcha.com/1/api.js" async defer />

      {/* Header */}
      <section className="relative pt-16 pb-8 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-4"
          >
            <div className="p-2 rounded-xl bg-gradient-to-br from-accent to-accent-soft">
              <Mail className="w-5 h-5 text-accent-fg" />
            </div>
            <span className="text-sm font-medium text-accent dark:text-accent-soft">
              Contacto
            </span>
          </motion.div>

          <motion.h1
            className="text-4xl sm:text-5xl font-bold"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="text-zinc-900 dark:text-white">Hablemos y </span>
            <span className="bg-gradient-to-r from-accent via-accent-soft to-accent-soft bg-clip-text text-transparent">
              conectemos
            </span>
          </motion.h1>

          <motion.p
            className="mt-4 text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            ¿Tienes un proyecto en mente? ¿Quieres conversar sobre soluciones de IA para tu negocio?
            Escríbeme y te respondo pronto.
          </motion.p>
        </div>
      </section>

      {/* Contact Methods + Form Grid */}
      <section className="relative px-4 pb-16">
        <Reveal staggerMs={120} className="max-w-4xl mx-auto grid lg:grid-cols-5 gap-8">
          {/* Contact Methods Sidebar */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">
              Otras formas de contactarme
            </h2>
            {contactMethods.map((method) => (
              <a
                key={method.label}
                href={method.href}
                target={method.href.startsWith("mailto") ? undefined : "_blank"}
                rel={method.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                className="group flex items-center gap-4 p-4 rounded-xl bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm border border-zinc-200 dark:border-zinc-800 hover:border-accent/50 transition-all duration-300"
              >
                <div className={`p-2.5 rounded-xl bg-gradient-to-br ${method.gradient}`}>
                  <method.icon className="w-5 h-5 text-accent-fg" />
                </div>
                <div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">{method.label}</p>
                  <p className="font-medium text-zinc-900 dark:text-white group-hover:text-accent dark:group-hover:text-accent-soft transition-colors">
                    {method.value}
                  </p>
                </div>
              </a>
            ))}

            {/* Availability Badge */}
            <div className="mt-6 p-4 rounded-xl bg-gradient-to-br from-accent/10 to-accent-soft/10 border border-green-500/20">
              <div className="flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="text-sm font-medium text-green-800 dark:text-green-400">
                  Disponible para nuevos proyectos
                </span>
              </div>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                Abierto a roles de CTO, Head of AI e ingeniería de IA senior, además de asesorías, colaboraciones de investigación y consultoría. Remoto desde Panamá (UTC−5), con horario compatible con EE. UU. y LATAM. Respondo todos los mensajes.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="p-6 sm:p-8 rounded-2xl bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm border border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-xl bg-gradient-to-br from-accent to-accent-soft">
                  <Sparkles className="w-5 h-5 text-accent-fg" />
                </div>
                <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">
                  Envíame un mensaje
                </h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5" aria-busy={status === "sending"}>
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                    <span className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Tu nombre
                    </span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="María Pérez"
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                    <span className="flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      Tu correo
                    </span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="tu@ejemplo.com"
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                    <span className="flex items-center gap-2">
                      <MessageSquare className="w-4 h-4" />
                      Mensaje
                    </span>
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder="Cuéntame sobre tu proyecto, tu idea o simplemente saluda..."
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all resize-none"
                  />
                </div>

                {/* Honeypot (spam trap) */}
                <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" />

                {/* Optional subject */}
                <input type="hidden" name="_subject" value="Portfolio Contact" />

                {/* hCaptcha widget */}
                <div className="h-captcha" data-sitekey="6f145462-4a76-4c5a-9de8-fb5c5d4e5cda" data-theme="light" />

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-accent to-accent-soft text-accent-fg font-medium hover:from-accent-soft hover:to-accent-soft disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-lg"
                  whileHover={{ scale: status === "sending" ? 1 : 1.01 }}
                  whileTap={{ scale: status === "sending" ? 1 : 0.99 }}
                >
                  {status === "sending" ? (
                    <>
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Enviar mensaje
                    </>
                  )}
                </motion.button>

                {/* Error message */}
                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    role="alert"
                    aria-live="polite"
                    className="text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 p-3 rounded-lg"
                  >
                    {error}
                  </motion.p>
                )}

                {/* Security note */}
                <p className="text-xs text-zinc-600 dark:text-zinc-400 text-center">
                  Protegido por hCaptcha. Tus datos están seguros.
                </p>
              </form>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
