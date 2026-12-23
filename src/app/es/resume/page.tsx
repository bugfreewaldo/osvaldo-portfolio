import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Download, MapPin, Mail, Github, Linkedin } from "lucide-react";
import Reveal from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Currículum",
  description:
    "Currículum de Osvaldo Restrepo, CTO e ingeniero de IA. Más de 10 años construyendo LLMs en producción, sistemas RAG, agentes de IA e IA de voz. Radicado en Panamá, trabajando con clientes de todo el mundo.",
  keywords: [
    "Osvaldo Restrepo currículum",
    "currículum ingeniero de IA",
    "CV ingeniero de IA Panamá",
    "currículum desarrollador full stack",
    "CV ingeniero de software",
  ],
  openGraph: {
    images: ["/og.png"],
    title: "Currículum | Osvaldo Restrepo",
    description:
      "CTO e ingeniero de IA. Más de 10 años construyendo LLMs, RAG, agentes de IA e IA de voz en producción.",
    url: "/es/resume",
    locale: "es_PA",
  },
  alternates: {
    canonical: "/es/resume",
    languages: { en: "/resume", es: "/es/resume", "x-default": "/resume" },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: { "@id": "https://www.osvaldorestrepo.dev/#person" },
  url: "https://www.osvaldorestrepo.dev/es/resume",
  name: "Currículum | Osvaldo Restrepo",
  inLanguage: "es",
};

const experience = [
  {
    company: "TheGreyMatter.ai",
    role: "Chief Technology Officer (CTO) · antes Ingeniero de IA (nov 2025 - mar 2026)",
    period: "mar 2026 - presente",
    location: "Orlando, FL (remoto)",
    bullets: [
      "Lidero la tecnología de The Grey Matter, una plataforma de decisiones ejecutivas que les da a los modelos de IA de frontera lo que la empresa sabe: cada documento, pregunta y decisión se archiva según el marco patentado 9Vectors (patente de EE. UU. n.º 9,489,419: 9 vectores, 37 subvectores, 571 temas)",
      "Creé la capa de modelos propios de TGM, cada uno con una sola tarea: TGM Nano 5.0 (modelos pequeños que clasifican documentos, etiquetan los 9 Vectores y encuentran la evidencia), TGM Keel 5.0 (el modelo conversacional de TGM, sobre una base de pesos abiertos) y LoLM 5.0 (Local Language Model: un modelo privado por empresa que aprende de su propio trabajo aprobado)",
      "Medí TGM Nano 5.0 contra modelos de frontera en su tarea central, ubicar una afirmación de negocio en el vector correcto de los 9 Vectores: 93.3% de aciertos en 45 casos reservados (septiembre de 2026), frente a 73.3% del mejor modelo de frontera en la misma corrida",
      "Construí TGM Keel 5.0 de punta a punta: ajuste fino con QLoRA sobre una base abierta con licencia Apache-2.0, un ciclo nocturno de entrenamiento y evaluación comparado con Claude en conjuntos reservados fijos y nuevos, cuantización a GGUF y servicio en CPU con llama.cpp",
      "Opero la plataforma en producción: 20 aplicaciones y 32 agentes (septiembre de 2026) sobre un backend en Python/FastAPI y un frontend en React + TypeScript en Azure Container Apps, con multi-tenencia por organización, recuperación filtrada por permisos y fuentes citadas",
      "Llevo The Grey Matter a donde trabajan los clientes: un conector MCP con OAuth para Claude, una instalación de una sola plantilla en la suscripción de Azure del propio cliente, conectores (Salesforce, HubSpot, QuickBooks, SharePoint, OneDrive) y apps nativas (Windows ya disponible; Apple y Android en camino)",
      "Construí una flota autónoma de ingeniería: agentes de código que construyen y corrigen la plataforma contra compuertas de release deterministas (The Fleet), más The Fixer, un agente de diagnóstico y reparación entre repositorios",
      "Aplico RBAC, registro de auditoría en cada mutación, cifrado por sobre AES-256-GCM y cifrado de PII a nivel de campo (Azure Key Vault) en toda la plataforma",
    ],
    skills: ["Python", "FastAPI", "TypeScript", "React", "Azure Container Apps", "Cosmos DB", "Claude", "MCP", "QLoRA", "llama.cpp", "Docker", "Swift", "Kotlin"],
  },
  {
    company: "Shining Image Of Texas, Inc.",
    role: "Ingeniero de Inteligencia Artificial",
    period: "nov 2021 - nov 2025",
    location: "Austin, TX (remoto)",
    bullets: [
      "Construí asistentes de voz con IA para atención de llamadas en tiempo real con Twilio, Whisper, GPT-4 y ElevenLabs",
      "Entregué sistemas RAG end-to-end con LangChain, Pinecone y Weaviate para uso en producción",
      "Desarrollé agentes de llamadas multi-intención (agendamiento, captación de leads, preguntas y respuestas, recuperación ante fallos)",
      "Automaticé flujos de clientes y procesos de backend con APIs escalables impulsadas por LLM",
    ],
    skills: ["Python", "Node.js", "React", "LangChain", "Twilio", "Whisper", "GPT-4", "Pinecone", "Weaviate"],
  },
  {
    company: "Shining Image Of Texas, Inc.",
    role: "Ingeniero de Software Full Stack",
    period: "ene 2017 - nov 2021",
    location: "Austin, TX (remoto)",
    bullets: [
      "Construí y mantuve apps full-stack con Node.js/Express y React/Next.js",
      "Integré QuickBooks, Stripe y Twilio: automaticé más del 70% del trabajo contable",
      "Desplegué en AWS y Vercel con pipelines de CI/CD y monitoreo",
      "Implementé capas de autenticación, validación y seguridad siguiendo las buenas prácticas de OWASP",
    ],
    skills: ["TypeScript", "Node.js", "React", "Next.js", "Stripe", "QuickBooks API", "AWS", "Vercel"],
  },
  {
    company: "Hyperware Solutions",
    role: "Ejecutivo de Soporte Técnico",
    period: "ene 2015 - dic 2016",
    location: "Chiriquí, Panamá",
    bullets: [
      "Realicé diagnósticos, eliminación de malware y recuperación de datos en hardware y software",
      "Instalé y configuré sistemas LAN, Wi-Fi y VoIP",
      "Apoyé despliegues de TI, incluidas migraciones de servidores y gestión del ciclo de vida de equipos",
    ],
    skills: ["Redes", "Diagnóstico de hardware", "VoIP", "Soporte técnico"],
  },
];

const education = [
  { degree: "Doctorado en IA / Investigación médica (en curso)", school: "University of the Cumberlands", period: "2024 - 2027" },
  { degree: "Maestría en Inteligencia Artificial (en curso)", school: "Tecnológico de Monterrey", period: "2025 - 2027" },
  { degree: "Maestría en Ingeniería de Software", school: "Universidad Tecnológica de Panamá", period: "2023 - 2025" },
  { degree: "Maestría en Educación Superior", school: "Universidad Latina de Panamá", period: "2022 - 2024" },
  { degree: "Licenciatura en Ciencias de la Computación", school: "University of the People", period: "2019 - 2024" },
  { degree: "Licenciatura en Ciencias de la Computación", school: "Universidad Latina de Panamá", period: "2015 - 2020" },
];

const coreSkills = {
  "IA y ML": ["LLMs (Claude, GPT-4)", "LangChain", "RAG / Pinecone / Weaviate", "IA de voz (Whisper, ElevenLabs)", "Agentes de IA / MCP", "Prompt engineering"],
  "Backend": ["Python", "FastAPI", "Node.js", "Express", "PostgreSQL", "Redis", "Cosmos DB"],
  "Frontend": ["TypeScript", "React", "Next.js", "Tailwind CSS", "Framer Motion"],
  "Cloud y DevOps": ["Azure", "AWS", "Docker", "GitHub Actions", "Vercel", "CI/CD"],
  "Integraciones": ["Stripe", "QuickBooks", "Twilio", "Zapier", "n8n", "REST / GraphQL"],
};

export default function ResumePageEs() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="min-h-screen py-12 px-4 print:min-h-0 print:py-0 print:px-0">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <Reveal className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8 pb-8 print:mb-5 print:pb-4 border-b border-zinc-200 dark:border-zinc-800">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white">
                Osvaldo Restrepo
              </h1>
              <p className="text-lg text-accent dark:text-accent-soft font-medium mt-1">
                CTO e ingeniero de IA
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  Ciudad de Panamá, Panamá
                </span>
                <span className="flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5" />
                  me@osvaldorestrepo.dev
                </span>
                <a href="https://github.com/bugfreewaldo" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-zinc-900 dark:hover:text-white transition-colors">
                  <Github className="w-3.5 h-3.5" />
                  bugfreewaldo
                </a>
                <a href="https://linkedin.com/in/osvaldorestrepo" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-zinc-900 dark:hover:text-white transition-colors">
                  <Linkedin className="w-3.5 h-3.5" />
                  osvaldorestrepo
                </a>
                <span className="hidden print:flex items-center gap-1">www.osvaldorestrepo.dev/es</span>
              </div>
            </div>
            <a
              href="/Osvaldo_Restrepo_Resume_ES.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="print:hidden inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent/10 dark:bg-accent/15 text-accent dark:text-accent-soft text-sm font-medium hover:bg-accent/20 dark:hover:bg-accent/25 transition-colors flex-shrink-0"
            >
              <Download className="w-4 h-4" />
              Descargar PDF
            </a>
          </Reveal>

          {/* Summary */}
          <section className="mb-10">
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
              CTO e ingeniero de IA hands-on, con más de 10 años construyendo software en producción y más de 4 enfocado en IA aplicada. Actualmente CTO de TheGreyMatter.ai, una plataforma de decisiones ejecutivas construida sobre el marco patentado 9Vectors: lidero la plataforma (20 aplicaciones y 32 agentes en producción) y creé su capa de modelos propios, TGM Nano, TGM Keel y el LoLM (Local Language Model). Construyo LLMs, pipelines RAG, agentes de IA y sistemas de voz que funcionan en producción, no demos. Más de 20 productos de IA entregados en salud, fintech, SaaS y empresas. Candidato a doctor en IA con enfoque en investigación médica. Radicado en Panamá, con clientes en EE. UU., Canadá, Europa y Latinoamérica.
            </p>
          </section>

          {/* Skills */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">
              Habilidades técnicas
            </h2>
            <div className="space-y-3">
              {Object.entries(coreSkills).map(([category, items]) => (
                <div key={category} className="flex items-baseline gap-x-2">
                  <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 w-32 flex-shrink-0">
                    {category}:
                  </span>
                  <span className="flex-1 text-sm text-zinc-600 dark:text-zinc-400">
                    {items.join(" · ")}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-6">
              Experiencia
            </h2>
            <Reveal staggerMs={80} className="space-y-8">
              {experience.map((exp) => (
                <div key={exp.company + exp.role} className="break-inside-avoid relative pl-4 border-l-2 border-accent/30 dark:border-accent/30">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-1">
                    <div>
                      <h3 className="font-semibold text-zinc-900 dark:text-white">
                        {exp.role}
                      </h3>
                      <p className="text-accent dark:text-accent-soft text-sm font-medium">
                        {exp.company}
                      </p>
                    </div>
                    <div className="text-sm text-zinc-600 dark:text-zinc-400 text-right">
                      <div>{exp.period}</div>
                      <div>{exp.location}</div>
                    </div>
                  </div>
                  <ul className="mt-2 space-y-1">
                    {exp.bullets.map((bullet, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                        <span className="text-zinc-600 dark:text-zinc-400 mt-0.5">•</span>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {exp.skills.map((skill) => (
                      <span key={skill} className="px-2 py-0.5 text-xs font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 rounded">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </Reveal>
          </section>

          {/* Education */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">
              Educación
            </h2>
            <div className="space-y-3">
              {education.map((edu) => (
                <div key={edu.degree + edu.school} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <div>
                    <span className="font-medium text-zinc-900 dark:text-white text-sm">{edu.degree}</span>
                    <span className="text-zinc-600 dark:text-zinc-400 text-sm ml-2">· {edu.school}</span>
                  </div>
                  <span className="text-sm text-zinc-600 dark:text-zinc-400">{edu.period}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Certifications */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">
              Certificaciones
            </h2>
            <div className="text-sm text-zinc-600 dark:text-zinc-400">
              Professional Certificate in Python for Data Science and Machine Learning: <span className="text-zinc-900 dark:text-white font-medium">Harvard University</span>
            </div>
          </section>

          {/* Languages */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">
              Idiomas
            </h2>
            <div className="text-sm text-zinc-600 dark:text-zinc-400">
              Español (nativo/bilingüe) · Inglés (nativo/bilingüe)
            </div>
          </section>

          {/* CTA */}
          <Reveal className="print:hidden pt-8 border-t border-zinc-200 dark:border-zinc-800 text-center">
            <p className="text-zinc-600 dark:text-zinc-400 mb-4">
              ¿Te interesa trabajar juntos?
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/es/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-accent to-accent-soft text-accent-fg font-medium hover:from-accent-soft hover:to-accent-soft transition-all shadow-lg"
              >
                Escríbeme
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/es/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-white font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                Ver proyectos
              </Link>
            </div>
          </Reveal>
        </div>
      </main>
    </>
  );
}
