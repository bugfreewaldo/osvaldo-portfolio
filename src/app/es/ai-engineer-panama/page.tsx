import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Brain, Cpu, MessageSquare, Zap, MapPin, Globe, CheckCircle } from "lucide-react";
import Reveal from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Ingeniero de IA en Panamá",
  description:
    "Ingeniero de inteligencia artificial en Ciudad de Panamá. Osvaldo Restrepo, CTO de TheGreyMatter.ai, construye LLMs, sistemas RAG, agentes de IA e IA de voz para empresas de Panamá, Latinoamérica y EE. UU.",
  keywords: [
    "Ingeniero de IA Panamá",
    "Ingenieros de IA en Panamá",
    "Ingeniero de inteligencia artificial Panamá",
    "Desarrollador de IA Panamá",
    "Experto en IA Panamá",
    "AI Engineer Panama",
    "Inteligencia Artificial Panamá",
    "Machine Learning Panamá",
    "Consultor de IA Panamá",
    "Ingeniero de IA Latinoamérica",
    "Ingeniero de IA Centroamérica",
    "Osvaldo Restrepo Panamá",
  ],
  alternates: {
    canonical: "/es/ai-engineer-panama",
    languages: { en: "/ai-engineer-panama", es: "/es/ai-engineer-panama", "x-default": "/ai-engineer-panama" },
  },
  openGraph: {
    images: ["/og.png"],
    title: "Ingeniero de IA en Panamá — Osvaldo Restrepo",
    description:
      "Uno de los pocos ingenieros de IA en Panamá. Construye LLMs, sistemas RAG, agentes de IA e IA de voz para empresas de Latinoamérica y EE. UU.",
    url: "/es/ai-engineer-panama",
    type: "website",
    locale: "es_PA",
  },
};

const faqs = [
  {
    q: "¿Hay ingenieros de IA en Panamá?",
    a: "Sí, aunque todavía somos pocos. El ecosistema de inteligencia artificial en Panamá es pequeño y está creciendo. Yo trabajo desde Ciudad de Panamá como CTO de TheGreyMatter.ai y curso un doctorado en inteligencia artificial en University of the Cumberlands, previsto para 2027.",
  },
  {
    q: "¿Qué hace un ingeniero de inteligencia artificial?",
    a: "Diseña, construye y opera sistemas de IA que funcionan con usuarios reales: aplicaciones con modelos de lenguaje (LLMs), generación aumentada por recuperación (RAG), agentes autónomos y asistentes de voz. Mi trabajo cubre todo el recorrido, desde el prototipo hasta el sistema en producción.",
  },
  {
    q: "¿Trabajas con empresas panameñas o solo con clientes del exterior?",
    a: "Con ambas. Atiendo a empresas en Panamá y a clientes en Estados Unidos, Canadá y el resto de Latinoamérica, en español o en inglés.",
  },
  {
    q: "¿Cómo puedo contratar a un ingeniero de IA en Panamá?",
    a: "Escríbeme desde la página de contacto y cuéntame qué quieres construir. Estoy disponible para roles de CTO, Head of AI e ingeniería sénior de IA, y también para asesoría y consultoría.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      name: "Osvaldo Restrepo — Ingeniería de IA",
      description:
        "Servicios de ingeniería de inteligencia artificial desde Panamá. LLMs en producción, sistemas RAG, agentes de IA, IA de voz y automatización inteligente para empresas en Latinoamérica y el resto del mundo.",
      url: "https://www.osvaldorestrepo.dev/es/ai-engineer-panama",
      image: "https://www.osvaldorestrepo.dev/og.png",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Ciudad de Panamá",
        addressRegion: "Panamá",
        addressCountry: "PA",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 8.9824,
        longitude: -79.5199,
      },
      areaServed: [
        { "@type": "Country", name: "Panamá" },
        { "@type": "Country", name: "Estados Unidos" },
        { "@type": "Country", name: "Canadá" },
        { "@type": "Country", name: "Colombia" },
        { "@type": "Country", name: "México" },
        { "@type": "Country", name: "Costa Rica" },
        { "@type": "Continent", name: "América Latina" },
      ],
      founder: { "@id": "https://www.osvaldorestrepo.dev/#person" },
      priceRange: "$$",
      inLanguage: "es",
    },
    {
      "@type": "FAQPage",
      inLanguage: "es",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

const services = [
  {
    icon: Brain,
    title: "LLMs y sistemas RAG",
    description:
      "Pipelines de generación aumentada por recuperación (RAG) en producción, ingeniería de prompts, fine-tuning y marcos de evaluación para aplicaciones de IA empresarial.",
    tech: ["LangChain", "OpenAI", "Claude", "Pinecone", "ChromaDB"],
  },
  {
    icon: MessageSquare,
    title: "Agentes de IA y automatización",
    description:
      "Agentes autónomos con uso de herramientas, memoria, razonamiento en varios pasos y traspaso a personas, que de verdad funcionan en producción.",
    tech: ["CrewAI", "Function Calling", "MCP", "n8n"],
  },
  {
    icon: Cpu,
    title: "Sistemas de IA de voz",
    description:
      "Agentes de voz de extremo a extremo para sistemas telefónicos: reconocimiento y síntesis de voz, conversación en tiempo real y reemplazo de IVR.",
    tech: ["Twilio", "Whisper", "ElevenLabs", "WebRTC"],
  },
  {
    icon: Zap,
    title: "Aplicaciones full-stack con IA",
    description:
      "Aplicaciones web completas impulsadas por IA, del frontend al backend y de la base de datos al despliegue, con frameworks modernos.",
    tech: ["Next.js", "TypeScript", "Python", "PostgreSQL", "Redis"],
  },
];

const stats = [
  { value: "10+", label: "Años de ingeniería" },
  { value: "20+", label: "Productos de IA lanzados" },
  { value: "10+", label: "Países atendidos" },
  { value: "PhD", label: "Candidato a doctorado en IA (2027)" },
];

const clients = [
  "Salud (IA que cumple con HIPAA)",
  "Servicios financieros (detección de fraude, automatización)",
  "Plataformas SaaS (funciones con IA)",
  "Pequeñas empresas (agentes de voz, automatización de flujos)",
  "Grandes empresas (evaluación estratégica, inteligencia de negocio)",
];

export default function AIEngineerPanamaES() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="min-h-screen">
        {/* Hero */}
        <section className="relative py-20 px-4 overflow-hidden">

          <div className="relative max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 dark:bg-accent/15 text-accent dark:text-accent-soft text-sm font-medium mb-6">
              <MapPin className="w-4 h-4" />
              Con sede en Ciudad de Panamá, Panamá
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Ingeniero de IA en{" "}
              <span className="bg-gradient-to-r from-accent via-accent-soft to-accent-soft bg-clip-text text-transparent">
                Panamá
              </span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto">
              Soy Osvaldo Restrepo, ingeniero de inteligencia artificial y CTO de TheGreyMatter.ai. Soy uno de los
              pocos ingenieros de IA en Panamá que construyen LLMs, sistemas RAG, agentes autónomos e IA de voz en
              producción para empresas de Latinoamérica y Estados Unidos.
            </p>

            <div className="mt-4 flex items-center justify-center gap-2 text-zinc-600 dark:text-zinc-400">
              <Globe className="w-4 h-4" />
              <span className="text-sm">
                Atiendo a clientes en Panamá, EE. UU., Canadá, Colombia, México, Costa Rica y el resto de Latinoamérica
              </span>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/es/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-accent to-accent-soft text-accent-fg font-medium hover:from-accent-soft hover:to-accent-soft transition-all shadow-lg"
              >
                Trabajemos juntos
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/es/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-white font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                Ver proyectos
              </Link>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12 px-4 bg-zinc-50/50 dark:bg-zinc-900/30">
          <Reveal staggerMs={60} className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center p-4">
                <div className="text-3xl font-bold bg-gradient-to-r from-accent to-accent-soft bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </Reveal>
        </section>

        {/* Services */}
        <section className="py-20 px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white">
                Servicios de ingeniería de IA
              </h2>
              <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
                Sistemas de inteligencia artificial en producción, no demos ni pruebas de concepto: sistemas que
                funcionan 24/7 con tráfico real.
              </p>
            </div>

            <Reveal staggerMs={60} className="grid sm:grid-cols-2 gap-6">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="p-6 rounded-2xl bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm border border-zinc-200 dark:border-zinc-800"
                >
                  <div className="inline-flex p-3 rounded-xl bg-gradient-to-br from-accent to-accent-soft mb-4">
                    <service.icon className="w-6 h-6 text-accent-fg" />
                  </div>
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {service.tech.map((t) => (
                      <span key={t} className="px-2 py-0.5 text-xs font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 rounded-md">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* Why Panama */}
        <section className="py-20 px-4 bg-zinc-50/50 dark:bg-zinc-900/30">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white text-center">
              ¿Por qué un ingeniero de IA en Panamá?
            </h2>
            <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400 text-center max-w-3xl mx-auto">
              Panamá está en el cruce de las Américas: comparte zona horaria con la costa este de EE. UU., es bilingüe
              (inglés y español) y es un hub tecnológico en crecimiento. Ofrezco ingeniería de IA al nivel de Silicon
              Valley, con conocimiento de la cultura y los mercados latinoamericanos.
            </p>

            <Reveal staggerMs={80} className="mt-12 grid sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-white dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-800">
                <h3 className="font-semibold text-zinc-900 dark:text-white mb-3">
                  Para empresas de EE. UU. y Canadá
                </h3>
                <ul className="space-y-2">
                  {[
                    "Misma zona horaria (EST/CST)",
                    "Inglés y español a nivel nativo",
                    "Más de 10 años trabajando en remoto con equipos estadounidenses",
                    "Costos competitivos sin sacrificar calidad",
                    "Experiencia en cumplimiento de HIPAA y GDPR",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                      <CheckCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-800">
                <h3 className="font-semibold text-zinc-900 dark:text-white mb-3">
                  Para empresas latinoamericanas
                </h3>
                <ul className="space-y-2">
                  {[
                    "Español nativo y conocimiento de los mercados de LATAM",
                    "Experiencia en IA poco común en la región",
                    "Puente entre la tecnología de EE. UU. y las necesidades locales",
                    "Metodología de investigación de mi doctorado en curso",
                    "Trayectoria comprobada con clientes de LATAM",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                      <CheckCircle className="w-4 h-4 text-zinc-600 dark:text-zinc-400 mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Industries */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white">
              Sectores con los que he trabajado
            </h2>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {clients.map((client) => (
                <span
                  key={client}
                  className="px-4 py-2 rounded-full bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-700 dark:text-zinc-300"
                >
                  {client}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Blog CTA */}
        <section className="py-16 px-4 bg-zinc-50/50 dark:bg-zinc-900/30">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">
              Lee más sobre ingeniería de IA desde Panamá
            </h2>
            <p className="mt-4 text-zinc-600 dark:text-zinc-400">
              Escribo sobre cómo construir sistemas de IA en producción, buenas prácticas de ingeniería y el estado de
              la inteligencia artificial en Latinoamérica.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Link
                href="/es/blog/ai-engineering-panama"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent/10 dark:bg-accent/15 text-accent dark:text-accent-soft font-medium hover:bg-accent/20 dark:hover:bg-accent/25 transition-colors text-sm"
              >
                Ingeniería de IA en Panamá
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/es/blog/building-ai-agents-production"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-900/30 text-zinc-600 dark:text-zinc-400 font-medium hover:bg-zinc-200 dark:hover:bg-zinc-900/50 transition-colors text-sm"
              >
                Agentes de IA en producción
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/es/blog"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors text-sm"
              >
                Todos los artículos
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white text-center">
              Preguntas frecuentes
            </h2>
            <Reveal staggerMs={70} className="mt-10 space-y-4">
              {faqs.map((f) => (
                <div
                  key={f.q}
                  className="p-6 rounded-2xl bg-white dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-800"
                >
                  <h3 className="font-semibold text-zinc-900 dark:text-white">{f.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{f.a}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 px-4 bg-zinc-50/50 dark:bg-zinc-900/30">
          <Reveal className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white">
              Construyamos algo juntos
            </h2>
            <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
              ¿Buscas un ingeniero de IA que lleve sistemas a producción? Estés en Panamá, en Latinoamérica o en
              cualquier parte del mundo, hablemos.
            </p>
            <div className="mt-8">
              <Link
                href="/es/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-accent to-accent-soft text-accent-fg font-medium text-lg hover:from-accent-soft hover:to-accent-soft transition-all shadow-lg"
              >
                Contáctame
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </Reveal>
        </section>
      </main>
    </>
  );
}
