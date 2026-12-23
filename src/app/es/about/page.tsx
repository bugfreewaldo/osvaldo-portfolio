"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Briefcase, GraduationCap, ChevronDown, MapPin, Calendar, Bot, Code, Mic, Wrench, Globe, Star, Award, Zap } from "lucide-react";
import Testimonials from "@/app/components/Testimonials";
import Reveal from "@/components/motion/Reveal";
import OrgLogo from "../../components/OrgLogo";

// ---------- Experiencia ----------
const experience = [
  {
    company: "TheGreyMatter.ai",
    logo: "thegreymatter",
    role: "Chief Technology Officer (CTO)",
    period: "mar 2026 - presente",
    location: "Orlando, FL (remoto)",
    type: "current",
    description: "Lidero la tecnología de The Grey Matter, una plataforma de decisiones ejecutivas: el cerebro de negocio que les da a los modelos de IA de frontera lo que la empresa sabe. Construida sobre el marco patentado 9Vectors, con su propia capa de modelos (TGM Nano, TGM Keel y el LoLM).",
    highlights: [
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
    company: "TheGreyMatter.ai",
    logo: "thegreymatter",
    role: "Ingeniero de Inteligencia Artificial",
    period: "nov 2025 - mar 2026",
    location: "Orlando, FL (remoto)",
    description: "Me uní para diseñar GreyMatter 3.0, la columna vertebral detrás del ecosistema SaaS de IA, antes de asumir el rol de CTO.",
    highlights: [
      "Diseñé el núcleo de la plataforma: federación OAuth 2.0 + JWT, servicios compartidos de identidad y archivos, y orquestación de agentes con Claude",
      "Colaboré con el CTO y el liderazgo de producto en arquitectura, modelos de datos y escalabilidad",
    ],
    skills: ["TypeScript", "React", "Azure Functions", "Cosmos DB", "Claude", "MCP"],
  },
  {
    company: "Shining Image Of Texas, Inc.",
    logo: "shining-image",
    role: "Ingeniero de Inteligencia Artificial",
    period: "nov 2021 - nov 2025",
    location: "Austin, TX (remoto)",
    description: "Diseño e implementación de soluciones con IA enfocadas en aplicaciones reales de LLM, agentes de voz y flujos de trabajo con IA.",
    highlights: [
      "Construí asistentes de voz con IA para atención de llamadas en tiempo real y asíncrona usando Twilio, Whisper, GPT-4, ElevenLabs y pipelines de LLM a la medida",
      "Entregué sistemas end-to-end con LangChain, Python, Node.js y React; integré Pinecone/Weaviate para Retrieval-Augmented Generation (RAG)",
      "Desarrollé agentes de llamadas multi-intención (agendamiento, captación de leads, preguntas y respuestas, recuperación ante fallos) siguiendo buenas prácticas de producción",
      "Automaticé flujos de clientes y procesos de backend con APIs seguras y escalables impulsadas por LLM",
      "Prototipado e iteración rápidos para mejorar la UX y reducir la latencia en interacciones con IA",
    ],
    skills: ["Python", "Node.js", "React", "LangChain", "Twilio", "Whisper", "GPT-4", "ElevenLabs", "Pinecone", "Weaviate"],
  },
  {
    company: "Shining Image Of Texas, Inc.",
    logo: "shining-image",
    role: "Ingeniero de Software Full Stack",
    period: "ene 2017 - nov 2021",
    location: "Austin, TX (remoto)",
    description: "Diseñé y mantuve aplicaciones web end-to-end; integré herramientas de pagos, contabilidad y comunicaciones.",
    highlights: [
      "Construí y mantuve apps full-stack con Node.js/Express y React/Next.js, con énfasis en escalabilidad y rendimiento",
      "Integré QuickBooks, Stripe y Twilio para automatizar facturación, seguimiento de pagos y comunicaciones",
      "Desarrollé componentes de front-end reutilizables con Redux y TypeScript para mejorar la mantenibilidad",
      "Desplegué en AWS y Vercel con CI/CD y monitoreo; administré múltiples entornos",
      "Implementé capas de autenticación, validación y seguridad siguiendo las buenas prácticas de OWASP",
      "Automaticé flujos entre Fieldd, QuickBooks y Stripe, reduciendo el trabajo contable manual en más de 70%",
      "Hice code reviews y optimización de rendimiento; prototipé herramientas internas de IA y chatbots",
    ],
    skills: ["TypeScript", "Node.js", "Express", "React", "Next.js", "Redux", "Stripe", "QuickBooks API", "AWS", "Vercel", "Twilio"],
  },
  {
    company: "Hyperware Solutions",
    role: "Ejecutivo de Soporte Técnico",
    period: "ene 2015 - dic 2016",
    location: "Chiriquí, Panamá",
    description: "Brindé soporte integral en hardware, software y redes.",
    highlights: [
      "Realicé diagnósticos, eliminación de malware y recuperación de datos para minimizar el tiempo de inactividad",
      "Instalé y configuré sistemas LAN, Wi-Fi y VoIP para mejorar la conectividad",
      "Di soporte remoto y presencial, y elaboré documentación e informes de escalamiento",
      "Apoyé despliegues de TI, incluidas migraciones de servidores y gestión del ciclo de vida de equipos",
    ],
    skills: ["Soporte técnico", "Redes", "Diagnóstico de hardware", "VoIP", "Documentación"],
  },
];

// ---------- Educación ----------
interface Education {
  school: string;
  logo?: string;
  degree: string;
  period: string;
  location: string;
  notes: string[];
  highlight?: string;
}

const education: Education[] = [
  {
    school: "University of the Cumberlands",
    logo: "university-of-the-cumberlands",
    degree: "Doctorado en Inteligencia Artificial con enfoque en investigación médica (en curso)",
    period: "2024 - previsto 2027",
    location: "Williamsburg, Kentucky, EE. UU. (en línea)",
    notes: [
      "Línea de investigación: aplicaciones de IA en diagnóstico médico y salud",
      "Desarrollo de marcos de IA para sistemas de apoyo a la decisión clínica",
    ],
  },
  {
    school: "Tecnológico de Monterrey",
    logo: "tecnologico-de-monterrey",
    degree: "Maestría en Inteligencia Artificial (en curso)",
    period: "2025 - previsto 2027",
    location: "Monterrey, México (en línea)",
    notes: [
      "Programa integral de IA: machine learning, deep learning, NLP y visión por computadora",
      "Proyectos aplicados en sistemas de ML en producción y despliegue de modelos",
    ],
  },
  {
    school: "Universidad Tecnológica de Panamá",
    logo: "universidad-tecnologica-de-panama",
    degree: "Maestría en Ingeniería de Software",
    period: "2023 - 2025",
    location: "Ciudad de Panamá, Panamá",
    notes: [
      "Enfoque: arquitectura de software, ingeniería de requisitos y prácticas DevOps",
      "Cursos avanzados en calidad de software y diseño de sistemas",
    ],
  },
  {
    school: "Universidad Latina de Panamá",
    logo: "universidad-latina-de-panama",
    degree: "Maestría en Educación Superior",
    period: "2022 - 2024",
    location: "Ciudad de Panamá, Panamá",
    notes: [
      "Formación especializada en docencia universitaria y diseño curricular",
      "Enfoque: diseño instruccional para temas técnicos y metodologías de evaluación",
    ],
  },
  {
    school: "University of the People",
    logo: "university-of-the-people",
    degree: "Licenciatura en Ciencias de la Computación",
    period: "2019 - 2024",
    location: "Pasadena, CA (en línea)",
    notes: [
      "Formación troncal en computación: algoritmos, estructuras de datos e ingeniería de software",
      "Enfoque en sistemas distribuidos y recuperación de información",
    ],
  },
  {
    school: "Instituto de Educación Superior en Formación Técnica Avanzada",
    degree: "Técnico Superior en IA con enfoque en investigación científica",
    period: "2020 - 2021",
    location: "Ciudad de Panamá, Panamá",
    notes: [
      "Metodología de la investigación: diseño experimental y análisis estadístico",
      "Fundamentos de IA y protocolos de investigación científica",
    ],
  },
  {
    school: "Instituto de Educación Superior en Formación Técnica Avanzada",
    degree: "Técnico Superior en Pedagogía",
    period: "2020 - 2021",
    location: "Ciudad de Panamá, Panamá",
    notes: [
      "Teoría educativa y metodologías de enseñanza",
      "Base para la enseñanza técnica y el diseño curricular",
    ],
  },
  {
    school: "Universidad Latina de Panamá",
    logo: "universidad-latina-de-panama",
    degree: "Licenciatura en Ciencias de la Computación",
    period: "2015 - 2020",
    location: "Ciudad de Panamá, Panamá",
    notes: [
      "Fundamentos de computación: estructuras de datos, sistemas operativos, redes y bases de datos",
      "Proyecto final: aplicación full-stack con autenticación y pruebas automatizadas",
    ],
  },
];

const skills = [
  { icon: Bot, label: "LLM y agentes", items: ["Claude", "GPT-4", "LangChain", "MCP", "IA agéntica", "Guardrails"] },
  { icon: Code, label: "Full-Stack", items: ["TypeScript", "React", "Next.js", "Python", "FastAPI", "Node.js / Express"] },
  { icon: Mic, label: "Voz y móvil", items: ["Whisper", "ElevenLabs", "Twilio", "Swift / SwiftUI", "Kotlin"] },
  { icon: Wrench, label: "Cloud-Native", items: ["Azure", "AWS", "Docker", "Cosmos DB", "PostgreSQL", "Redis"] },
];

// ---------- Certificaciones ----------
const certifications = [
  {
    name: "Professional Certificate in Python for Data Science and Machine Learning",
    issuer: "Harvard University",
    logo: "harvard-university",
  },
];

// ---------- Herramientas de IA ----------
const aiTools = [
  { name: "Claude Code", description: "CLI con IA para tareas de programación autónomas" },
  { name: "Cursor", description: "Editor de código AI-first que entiende a fondo el codebase" },
  { name: "GitHub Copilot", description: "Programador en pareja con IA para sugerencias en línea" },
  { name: "ChatGPT / Codex", description: "Modelos de OpenAI para generar código y resolver problemas" },
  { name: "v0 by Vercel", description: "Generación de interfaces con IA a partir de prompts" },
  { name: "Ollama", description: "Inferencia local de LLM para flujos de IA privados y sin conexión" },
  { name: "Aider", description: "Programación en pareja con IA desde la terminal" },
  { name: "Continue", description: "Asistente de código con IA, open source, para cualquier IDE" },
];

// ---------- Idiomas ----------
const languages = [
  { name: "Inglés", level: "Nativo o bilingüe" },
  { name: "Español", level: "Nativo o bilingüe" },
];

// ---------- Logros ----------
const highlights = [
  "Creé la capa de modelos propios de The Grey Matter: TGM Nano 5.0, TGM Keel 5.0 y el LoLM (Local Language Model), un modelo privado por empresa",
  "TGM Nano 5.0 ubicó afirmaciones de negocio en el vector correcto de los 9 Vectores el 93.3% de las veces en 45 casos reservados, frente a 73.3% del mejor modelo de frontera evaluado (septiembre de 2026)",
  "Construí asistentes de voz con IA que atienden llamadas en tiempo real con Twilio, Whisper, GPT-4 y ElevenLabs",
  "Automaticé flujos que redujeron el trabajo contable manual en más de 70% mediante la integración de QuickBooks/Stripe",
];

// Fondo animado
function GridBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
    </div>
  );
}

// Tarjeta de educación expandible
function EducationCard({ edu, index }: { edu: Education; index: number }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group"
    >
      <motion.div
        className={`p-5 rounded-2xl bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm border border-zinc-200 dark:border-zinc-800 cursor-pointer transition-all duration-300 ${
          isExpanded ? "border-accent/50 shadow-lg" : "hover:border-accent/30"
        }`}
        onClick={() => setIsExpanded(!isExpanded)}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
      >
        <div className="flex items-start justify-between gap-4">
          <OrgLogo logo={edu.logo} kind="school" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-semibold text-zinc-900 dark:text-white group-hover:text-accent dark:group-hover:text-accent-soft transition-colors">
                {edu.degree}
              </h3>
              {edu.highlight && (
                <span className="px-2 py-0.5 text-xs font-medium bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 rounded-full">
                  {edu.highlight}
                </span>
              )}
            </div>
            <p className="text-zinc-600 dark:text-zinc-400 mt-1">{edu.school}</p>
            <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {edu.period}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {edu.location}
              </span>
            </div>
          </div>
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800"
          >
            <ChevronDown className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
          </motion.div>
        </div>

        <motion.div
          initial={false}
          animate={{ height: isExpanded ? "auto" : 0, opacity: isExpanded ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          {edu.notes?.length > 0 && (
            <ul className="mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-700 space-y-2">
              {edu.notes.map((note, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: isExpanded ? 1 : 0, x: isExpanded ? 0 : -10 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                  {note}
                </motion.li>
              ))}
            </ul>
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

// Tarjeta de experiencia expandible
function ExperienceCard({ exp, index }: { exp: typeof experience[0]; index: number }) {
  const [isExpanded, setIsExpanded] = useState(index < 2); // Las dos primeras abiertas por defecto

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="relative"
    >
      <motion.div
        className={`p-6 rounded-2xl backdrop-blur-sm cursor-pointer transition-all duration-300 ${
          "type" in exp && exp.type === "current"
            ? "bg-gradient-to-br from-accent/5 to-accent-soft/5 border border-accent/20"
            : "bg-white/50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 hover:border-accent/30"
        } ${isExpanded ? "shadow-lg" : ""}`}
        onClick={() => setIsExpanded(!isExpanded)}
        whileHover={{ scale: 1.005 }}
        whileTap={{ scale: 0.995 }}
      >
        <div className="flex flex-wrap items-start justify-between gap-4 mb-2">
          <div className="flex min-w-0 items-start gap-4">
            <OrgLogo logo={exp.logo} kind="company" />
            <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white">{exp.role}</h3>
              {"type" in exp && exp.type === "current" && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 text-xs font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  Actual
                </span>
              )}
            </div>
            <p className="text-accent dark:text-accent-soft font-medium">{exp.company}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end gap-1 text-sm text-zinc-600 dark:text-zinc-400">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {exp.period}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {exp.location}
              </span>
            </div>
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
              className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800"
            >
              <ChevronDown className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={false}
          animate={{ height: isExpanded ? "auto" : 0, opacity: isExpanded ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <p className="text-zinc-600 dark:text-zinc-400 mb-4">{exp.description}</p>

          <ul className="space-y-2 mb-4">
            {exp.highlights.map((highlight, j) => (
              <motion.li
                key={j}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: isExpanded ? 1 : 0, x: isExpanded ? 0 : -10 }}
                transition={{ delay: j * 0.05 }}
                className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                {highlight}
              </motion.li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2 pt-4 border-t border-zinc-200 dark:border-zinc-700">
            {exp.skills.map((skill) => (
              <span
                key={skill}
                className="px-2.5 py-1 text-xs font-medium bg-accent/10 dark:bg-accent/15 text-accent dark:text-accent-soft rounded-full"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function AboutPageEs() {
  return (
    <main className="relative min-h-screen">
      <GridBackground />

      {/* Hero */}
      <section className="relative pt-12 pb-8 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl sm:text-5xl font-bold">
              <span className="text-zinc-900 dark:text-white">Sobre </span>
              <span className="bg-gradient-to-r from-accent via-accent-soft to-accent-soft bg-clip-text text-transparent">
                mí
              </span>
            </h1>
            <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl">
              Ingeniero de IA full stack especializado en sistemas LLM en producción, agentes autónomos y plataformas cloud-native.
              Actualmente soy CTO de TheGreyMatter.ai (desde marzo de 2026), donde lidero la tecnología detrás de una plataforma de decisiones ejecutivas construida sobre el marco patentado 9Vectors:
              20 aplicaciones y 32 agentes en producción, un conector MCP para Claude y los modelos propios de TGM (TGM Nano, TGM Keel y el LoLM).
              Más de 10 años construyendo software, más de 4 enfocado en IA aplicada, con clientes en EE. UU., Canadá, Europa y Latinoamérica.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Skills Overview */}
      <section className="relative py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <Reveal staggerMs={60} className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            {skills.map((skill) => (
              <div
                key={skill.label}
                className="p-4 rounded-xl bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm border border-zinc-200 dark:border-zinc-800 hover:border-accent/30 transition-colors"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-accent to-accent-soft">
                    <skill.icon className="w-4 h-4 text-accent-fg" />
                  </div>
                  <h3 className="font-semibold text-zinc-900 dark:text-white text-sm">{skill.label}</h3>
                </div>
                <div className="flex flex-wrap gap-1">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="px-2 py-0.5 text-xs bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 rounded"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Selected Highlights */}
      <section className="relative py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-6 rounded-2xl bg-gradient-to-br from-accent/5 to-accent-soft/5 border border-yellow-500/20 backdrop-blur-sm"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-xl bg-gradient-to-br from-accent to-accent-soft">
                <Star className="w-5 h-5 text-accent-fg" />
              </div>
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Logros destacados</h2>
            </div>
            <ul className="space-y-3">
              {highlights.map((highlight, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-3 text-zinc-600 dark:text-zinc-400"
                >
                  <span className="w-2 h-2 rounded-full bg-yellow-500 mt-2 flex-shrink-0" />
                  {highlight}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* AI Tools & Leverage */}
      <section className="relative py-8 px-4 bg-zinc-50/50 dark:bg-zinc-900/30">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-xl bg-gradient-to-br from-accent to-accent-soft">
                <Zap className="w-5 h-5 text-accent-fg" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">Desarrollo potenciado con IA</h2>
            </div>
            <p className="text-zinc-600 dark:text-zinc-400 mt-2">
              Uso herramientas de IA de punta para acelerar el desarrollo, mejorar la calidad del código y entregar más rápido. Son multiplicadores de fuerza que me permiten concentrarme en la arquitectura y en resolver problemas.
            </p>
          </motion.div>

          <Reveal staggerMs={60} className="grid sm:grid-cols-2 gap-3">
            {aiTools.map((tool) => (
              <div
                key={tool.name}
                className="p-4 rounded-xl bg-white/70 dark:bg-zinc-800/50 backdrop-blur-sm border border-zinc-200 dark:border-zinc-700 hover:border-zinc-500/30 transition-colors"
              >
                <h3 className="font-semibold text-zinc-900 dark:text-white">{tool.name}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">{tool.description}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Experience */}
      <section className="relative py-10 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="p-2 rounded-xl bg-gradient-to-br from-accent to-accent-soft">
              <Briefcase className="w-5 h-5 text-accent-fg" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">Experiencia</h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">Haz clic para expandir o contraer</p>
            </div>
          </motion.div>

          <div className="space-y-4">
            {experience.map((exp, i) => (
              <ExperienceCard key={exp.company + exp.role + exp.period} exp={exp} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="relative py-10 px-4 bg-zinc-50/50 dark:bg-zinc-900/30">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="p-2 rounded-xl bg-gradient-to-br from-accent to-accent-soft">
              <GraduationCap className="w-5 h-5 text-accent-fg" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">Educación</h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">Haz clic para ver los detalles</p>
            </div>
          </motion.div>

          <div className="space-y-4">
            {education.map((edu, i) => (
              <EducationCard key={edu.school + edu.degree} edu={edu} index={i} />
            ))}
          </div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mt-10 mb-4"
          >
            <div className="p-2 rounded-xl bg-gradient-to-br from-accent to-accent-soft">
              <Award className="w-5 h-5 text-accent-fg" />
            </div>
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Certificaciones</h2>
          </motion.div>

          <div className="space-y-3">
            {certifications.map((cert, i) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="p-4 rounded-xl bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm border border-zinc-200 dark:border-zinc-800"
              >
                <div className="flex items-start gap-4">
                  <OrgLogo logo={cert.logo} kind="school" />
                  <div className="min-w-0">
                    <h3 className="font-semibold text-zinc-900 dark:text-white">{cert.name}</h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">{cert.issuer}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Languages */}
      <section className="relative py-10 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="p-2 rounded-xl bg-gradient-to-br from-accent to-accent-soft">
              <Globe className="w-5 h-5 text-accent-fg" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">Idiomas</h2>
          </motion.div>

          <Reveal staggerMs={80} className="flex flex-wrap gap-4">
            {languages.map((lang) => (
              <div
                key={lang.name}
                className="px-5 py-3 rounded-xl bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm border border-zinc-200 dark:border-zinc-800"
              >
                <span className="font-semibold text-zinc-900 dark:text-white">{lang.name}</span>
                <span className="text-zinc-600 dark:text-zinc-400 ml-2">· {lang.level}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative py-10 px-4 bg-zinc-50/50 dark:bg-zinc-900/30">
        <div className="max-w-4xl mx-auto">
          <Testimonials locale="es" />
        </div>
      </section>
    </main>
  );
}
