import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Briefcase, BookOpen, Code, Mic, Brain } from "lucide-react";
import Reveal from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Ahora",
  description:
    "En qué está trabajando Osvaldo Restrepo ahora mismo: proyectos actuales, aprendizaje, escritura y áreas de enfoque. Se actualiza con frecuencia.",
  openGraph: {
    images: ["/og.png"],
    title: "Ahora | Osvaldo Restrepo",
    description:
      "En qué está trabajando Osvaldo Restrepo ahora mismo: proyectos actuales, aprendizaje y áreas de enfoque.",
    url: "/es/now",
    locale: "es_PA",
  },
  alternates: {
    canonical: "/es/now",
    languages: { en: "/now", es: "/es/now", "x-default": "/now" },
  },
};

export default function NowPageEs() {
  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <Reveal>
          <h1 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white">
            En qué estoy ahora
          </h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            Última actualización: noviembre 2026 · <span className="text-green-700 dark:text-green-400 font-medium">Disponible para nuevos proyectos</span> · <span className="inline-flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> Ciudad de Panamá, Panamá</span>
          </p>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Esta es una <a href="https://nownownow.com/about" target="_blank" rel="noopener noreferrer" className="underline hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors">página &quot;now&quot;</a>. Es como una página de &quot;sobre mí&quot;, pero centrada en lo que me ocupa en este momento de mi vida.
          </p>
        </Reveal>

        <Reveal staggerMs={80} className="mt-10 space-y-10">
          {/* Work */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-accent/10 dark:bg-accent/15">
                <Briefcase className="w-5 h-5 text-accent dark:text-accent-soft" />
              </div>
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Trabajo</h2>
            </div>
            <div className="space-y-3 text-zinc-600 dark:text-zinc-400 leading-relaxed">
              <p>
                CTO de <strong className="text-zinc-900 dark:text-white">TheGreyMatter.ai</strong> (desde marzo de 2026): lidero la tecnología detrás de <strong className="text-zinc-900 dark:text-white">The Grey Matter</strong>, una plataforma de decisiones ejecutivas construida sobre el marco patentado 9Vectors. La mayor parte de mi tiempo va a los modelos propios de TGM: TGM Nano 5.0, TGM Keel 5.0 (nuestro modelo conversacional sobre una base de pesos abiertos, entrenado y evaluado contra Claude en un ciclo nocturno) y el LoLM, un Local Language Model privado por empresa. También estoy sacando el conector MCP para Claude, la instalación en la suscripción de Azure del propio cliente y las apps nativas.
              </p>
              <p>
                En paralelo, sigo manteniendo y evolucionando <strong className="text-zinc-900 dark:text-white">MILA</strong>, un asistente de IA para familias en la UCIN, y <strong className="text-zinc-900 dark:text-white">BudgetCopilot</strong>, un agente de IA para finanzas personales.
              </p>
            </div>
          </section>

          {/* Learning */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-900/30">
                <BookOpen className="w-5 h-5 text-zinc-600 dark:text-zinc-400" />
              </div>
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Aprendiendo</h2>
            </div>
            <div className="space-y-3 text-zinc-600 dark:text-zinc-400 leading-relaxed">
              <p>
                Cursando mi <strong className="text-zinc-900 dark:text-white">doctorado en IA con enfoque en investigación médica</strong> en University of the Cumberlands. Actualmente investigo aplicaciones de IA en sistemas de apoyo a la decisión clínica.
              </p>
              <p>
                También estoy haciendo una <strong className="text-zinc-900 dark:text-white">maestría en IA</strong> en el Tecnológico de Monterrey, profundizando en arquitecturas de deep learning, NLP y visión por computadora.
              </p>
            </div>
          </section>

          {/* Building */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-900/30">
                <Code className="w-5 h-5 text-zinc-600 dark:text-zinc-400" />
              </div>
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Construyendo</h2>
            </div>
            <ul className="space-y-2 text-zinc-600 dark:text-zinc-400">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-500 mt-2 flex-shrink-0" />
                Servidores MCP (Model Context Protocol) que exponen APIs reales de producto a agentes de Claude, con autenticación, rate limiting y registros de auditoría
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-500 mt-2 flex-shrink-0" />
                Sistemas de IA agéntica para remediación de cumplimiento, análisis basado en ontologías y escaneo automatizado de seguridad
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-500 mt-2 flex-shrink-0" />
                Clientes nativos para iOS (Swift + SwiftUI) y Android (Kotlin) con federación OAuth contra el núcleo de la plataforma
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-500 mt-2 flex-shrink-0" />
                Pipelines de GraphRAG que combinan grafos de conocimiento con recuperación vectorial
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-500 mt-2 flex-shrink-0" />
                Este portafolio: siempre sumando funciones, artículos y experimentos
              </li>
            </ul>
          </section>

          {/* Interested In */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-amber-100 dark:bg-amber-900/30">
                <Brain className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              </div>
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Me interesa</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                "Agentes de IA en producción",
                "Model Context Protocol",
                "GraphRAG",
                "Inferencia de IA en el edge",
                "IA en salud",
                "Herramientas para desarrolladores",
                "Enseñar programación a niños",
              ].map((interest) => (
                <span
                  key={interest}
                  className="px-3 py-1.5 rounded-full bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 text-sm border border-amber-200 dark:border-amber-800"
                >
                  {interest}
                </span>
              ))}
            </div>
          </section>

          {/* Teaching */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-900/30">
                <Mic className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Enseñando</h2>
            </div>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Dirijo <strong className="text-zinc-900 dark:text-white">Waldo&apos;s Code Lab</strong>: una escuela de programación gratuita que ayuda a niños y adolescentes a aprender a programar paso a paso. Si conoces a algún chico o chica con curiosidad por el código, envíalo a{" "}
              <a href="https://waldoscodelab.com" target="_blank" rel="noopener noreferrer" className="text-accent dark:text-accent-soft underline hover:no-underline">
                waldoscodelab.com
              </a>.
            </p>
          </section>
        </Reveal>

        {/* CTA */}
        <Reveal className="mt-16 pt-8 border-t border-zinc-200 dark:border-zinc-800 text-center">
          <p className="text-zinc-600 dark:text-zinc-400 mb-4">
            ¿Quieres que trabajemos juntos o solo saludar?
          </p>
          <Link
            href="/es/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-accent to-accent-soft text-accent-fg font-medium hover:from-accent-soft hover:to-accent-soft transition-all shadow-lg"
          >
            Escríbeme
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>
      </div>
    </main>
  );
}
