import type { CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Activity,
  ArrowRight,
  Brain,
  Cpu,
  Database,
  FileText,
  Github,
  Globe,
  GraduationCap,
  Instagram,
  KeyRound,
  Linkedin,
  Mail,
  MapPin,
  MessageSquare,
  Shield,
  Smartphone,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import TypedLine from "@/components/motion/TypedLine";
import CountUp from "@/components/motion/CountUp";
import LogoMarquee, { COMPANY_LOGOS } from "./LogoMarquee";
import { href as localHref, type Locale } from "@/lib/i18n";
import { PROJECT_META } from "@/lib/projectMeta";

const EMAIL = "me@osvaldorestrepo.dev";

const SOCIALS: { href: string; icon: LucideIcon; en: string; es: string }[] = [
  { href: "https://github.com/bugfreewaldo", icon: Github, en: "GitHub", es: "GitHub" },
  { href: "https://linkedin.com/in/osvaldorestrepo", icon: Linkedin, en: "LinkedIn", es: "LinkedIn" },
  { href: `mailto:${EMAIL}`, icon: Mail, en: "Email", es: "Correo" },
  { href: "https://www.instagram.com/waldos.code.lab/", icon: Instagram, en: "Instagram", es: "Instagram" },
];

// Same Simple Icons set the /uses page loads.
const STACK = [
  { slug: "anthropic", name: "Claude" },
  { slug: "openai", name: "OpenAI" },
  { slug: "langchain", name: "LangChain" },
  { slug: "huggingface", name: "Hugging Face" },
  { slug: "python", name: "Python" },
  { slug: "typescript", name: "TypeScript" },
  { slug: "nextdotjs", name: "Next.js" },
  { slug: "react", name: "React" },
  { slug: "postgresql", name: "PostgreSQL" },
  { slug: "microsoftazure", name: "Azure" },
  { slug: "docker", name: "Docker" },
  { slug: "twilio", name: "Twilio" },
];

const CAPABILITY_ICONS: LucideIcon[] = [
  Brain,
  MessageSquare,
  Cpu,
  Zap,
  Globe,
  Database,
  Shield,
  Workflow,
  Smartphone,
  Activity,
  FileText,
  KeyRound,
];

// Icon badges that float around the hero photo (same four as the old hero).
const FLOATING: { icon: LucideIcon; pos: string; delay: string; speed: string }[] = [
  { icon: Brain, pos: "-right-3 -top-3", delay: "0.9s", speed: "5s" },
  { icon: Cpu, pos: "-bottom-3 -left-3", delay: "1.05s", speed: "6s" },
  { icon: Zap, pos: "-right-4 top-1/2", delay: "1.2s", speed: "5.5s" },
  { icon: MessageSquare, pos: "-left-4 top-1/3", delay: "1.35s", speed: "6.5s" },
];

const PRESS_URL = "https://usanews.com/newsroom/how-the-mila-ai-platform-began-with-one-family-s-story";

const COPY = {
  en: {
    available: "Available for new work",
    headline: [
      ["CTO", "and", "hands‑on"],
      ["AI", "engineer."],
    ],
    phrases: [
      "I build AI that works in the real world.",
      "I turn complex ML into production systems.",
      "I make LLMs actually useful for business.",
      "I ship agents that solve real problems.",
      "I build voice AI that sounds human.",
      "I automate workflows with intelligence.",
    ],
    introBefore:
      "I’m Osvaldo “Waldo” Restrepo, CTO of TheGreyMatter.ai, specializing in LLMs, autonomous agents, and voice systems. ",
    introLink: "Based in Panama",
    introAfter: ", building globally.",
    contact: "Get in touch",
    viewProjects: "View projects",
    location: "Panama City · UTC−5",
    phd: "PhD candidate in AI, expected 2027",
    stats: [
      { value: "10+", label: "years building production software" },
      { value: "4+", label: "years focused on applied AI" },
      { value: "20+", label: "AI products shipped" },
      { value: "20", label: "applications in production at TheGreyMatter.ai" },
    ],
    featured: "Featured work",
    allProjects: (n: number) => `All ${n} projects`,
    projects: [
      {
        slug: "mila-neonatal-llm",
        title: "MILA",
        subtitle: "Neonatal LLM Assistant",
        metric: "p95 ~820ms",
        description:
          "RAG system over hospital policies with role-based access and audit-friendly logging for healthcare compliance.",
      },
      {
        slug: "ai-voice-agent",
        title: "Voice Agent",
        subtitle: "Shining Image",
        metric: "68% containment",
        description: "Autonomous phone agent handling inbound calls, booking jobs, and seamlessly handing off to humans.",
      },
      {
        slug: "stripe-qb-reconcile",
        title: "Reconciler",
        subtitle: "Stripe → QuickBooks",
        metric: "$0 variance",
        description: "Automated financial reconciliation aggregating fees per payout for clean accounting.",
      },
    ],
    pressLabel: "Featured in USA News · Feature article",
    pressCta: "Read the article",
    experience: "Experience",
    fullResume: "Full resume",
    roles: [
      { role: "Chief Technology Officer", company: "TheGreyMatter.ai", period: "Mar 2026 - Present" },
      { role: "Artificial Intelligence Engineer", company: "TheGreyMatter.ai", period: "Nov 2025 - Mar 2026" },
      { role: "Artificial Intelligence Engineer", company: "Shining Image of Texas, Inc.", period: "Nov 2021 - Nov 2025" },
      { role: "Full Stack Software Engineer", company: "Shining Image of Texas, Inc.", period: "Jan 2017 - Nov 2021" },
      { role: "Technical Support Executive", company: "Hyperware Solutions", period: "Jan 2015 - Dec 2016" },
    ],
    build: "What I build",
    buildSub: "End-to-end AI systems that integrate with real operations, from prototype to production.",
    capabilities: [
      ["LLMs & RAG", "Retrieval-augmented generation, prompt engineering, prompt caching, and eval pipelines for production LLM apps"],
      ["AI Agents", "Autonomous agents with tool-calling, memory, bounded loops, and human-in-the-loop handoffs"],
      ["Voice AI", "End-to-end voice systems: STT, TTS, real-time conversation, phone agents, and IVR replacement"],
      ["Automation", "Intelligent workflow automation connecting AI to CRMs, ERPs, billing, and business operations"],
      ["Full-Stack Apps", "Production web apps with modern frameworks, real-time features, auth, payments, and deployment"],
      ["Data & ML Pipelines", "ETL pipelines, vector stores, embedding workflows, and event-driven data infrastructure for AI-first products"],
      ["AI Safety & Evals", "Guardrails, calibration, hallucination detection, and evaluation suites tied to release gates"],
      ["API & Integrations", "RESTful APIs, webhooks, MCP servers, and microservice architectures that scale"],
      ["Mobile Apps", "Native iOS and Android clients that federate against the same identity and APIs as the web product"],
      ["Observability", "Vendor-neutral tracing, metrics, and logs across services, so you can debug what actually happened"],
      ["Document Generation", "Programmatic PDF, PowerPoint, Word, and Excel exports: board packs, reports, and audit trails"],
      ["Identity & Policy", "OIDC SSO, JWT federation, role-based access, and policy-as-code for decisions business logic shouldn’t own"],
    ],
    stack: "Stack",
    allTools: "Everything I use",
    ctaTitle: "Let’s build something",
    ctaBody: "I’m open to CTO, Head of AI, and senior AI engineering roles, plus advisory and consulting.",
    city: "Panama City",
    panamaLink: "AI engineer in Panama",
    logosTitle: "Companies I’ve worked with",
  },
  es: {
    available: "Disponible para nuevos proyectos",
    headline: [["CTO", "e", "ingeniero", "de", "IA", "con", "las", "manos", "en", "el", "código."]],
    phrases: [
      "Construyo IA que funciona en el mundo real.",
      "Convierto ML complejo en sistemas de producción.",
      "Hago que los LLMs sean realmente útiles para el negocio.",
      "Lanzo agentes que resuelven problemas reales.",
      "Creo IA de voz que suena humana.",
      "Automatizo flujos de trabajo con inteligencia.",
    ],
    introBefore:
      "Soy Osvaldo «Waldo» Restrepo, CTO de TheGreyMatter.ai, especializado en LLMs, agentes autónomos y sistemas de voz. ",
    introLink: "Desde Panamá",
    introAfter: ", construyendo para el mundo.",
    contact: "Escríbeme",
    viewProjects: "Ver proyectos",
    location: "Ciudad de Panamá · UTC−5",
    phd: "Candidato a doctorado en IA, previsto para 2027",
    stats: [
      { value: "10+", label: "años construyendo software en producción" },
      { value: "4+", label: "años enfocado en IA aplicada" },
      { value: "20+", label: "productos de IA lanzados" },
      { value: "20", label: "aplicaciones en producción en TheGreyMatter.ai" },
    ],
    featured: "Trabajo destacado",
    allProjects: (n: number) => `Los ${n} proyectos`,
    projects: [
      {
        slug: "mila-neonatal-llm",
        title: "MILA",
        subtitle: "Asistente LLM neonatal",
        metric: "p95 ~820ms",
        description:
          "Sistema RAG sobre las políticas del hospital, con acceso por roles y registros auditables para cumplimiento en salud.",
      },
      {
        slug: "ai-voice-agent",
        title: "Voice Agent",
        subtitle: "Shining Image",
        metric: "68% de contención",
        description:
          "Agente telefónico autónomo que atiende llamadas entrantes, agenda trabajos y transfiere a humanos sin fricción.",
      },
      {
        slug: "stripe-qb-reconcile",
        title: "Reconciler",
        subtitle: "Stripe → QuickBooks",
        metric: "$0 de diferencia",
        description: "Conciliación financiera automatizada que agrupa comisiones por payout para una contabilidad limpia.",
      },
    ],
    pressLabel: "En USA News · Artículo destacado",
    pressCta: "Leer el artículo",
    experience: "Experiencia",
    fullResume: "Currículum completo",
    roles: [
      { role: "Chief Technology Officer (CTO)", company: "TheGreyMatter.ai", period: "mar 2026 - presente" },
      { role: "Ingeniero de Inteligencia Artificial", company: "TheGreyMatter.ai", period: "nov 2025 - mar 2026" },
      { role: "Ingeniero de Inteligencia Artificial", company: "Shining Image of Texas, Inc.", period: "nov 2021 - nov 2025" },
      { role: "Ingeniero de Software Full Stack", company: "Shining Image of Texas, Inc.", period: "ene 2017 - nov 2021" },
      { role: "Ejecutivo de Soporte Técnico", company: "Hyperware Solutions", period: "ene 2015 - dic 2016" },
    ],
    build: "Lo que construyo",
    buildSub: "Sistemas de IA de punta a punta que se integran con operaciones reales, del prototipo a producción.",
    capabilities: [
      ["LLMs y RAG", "Generación aumentada por recuperación (RAG), prompt engineering, prompt caching y pipelines de evaluación para apps LLM en producción"],
      ["Agentes de IA", "Agentes autónomos con tool-calling, memoria, bucles acotados y traspasos con humano en el circuito (human-in-the-loop)"],
      ["IA de voz", "Sistemas de voz de punta a punta: STT, TTS, conversación en tiempo real, agentes telefónicos y reemplazo de IVR"],
      ["Automatización", "Automatización inteligente de flujos que conecta la IA con CRMs, ERPs, facturación y operaciones del negocio"],
      ["Apps full-stack", "Apps web en producción con frameworks modernos, funciones en tiempo real, autenticación, pagos y despliegue"],
      ["Pipelines de datos y ML", "Pipelines ETL, vector stores, flujos de embeddings e infraestructura de datos orientada a eventos para productos AI-first"],
      ["Seguridad de IA y evals", "Guardrails, calibración, detección de alucinaciones y suites de evaluación ligadas a los criterios de release"],
      ["APIs e integraciones", "APIs REST, webhooks, servidores MCP y arquitecturas de microservicios que escalan"],
      ["Apps móviles", "Clientes nativos de iOS y Android que comparten la misma identidad y APIs que el producto web"],
      ["Observabilidad", "Trazas, métricas y logs agnósticos al proveedor entre servicios, para depurar lo que realmente pasó"],
      ["Generación de documentos", "Exportación programática a PDF, PowerPoint, Word y Excel: paquetes para junta directiva, reportes y pistas de auditoría"],
      ["Identidad y políticas", "SSO con OIDC, federación JWT, acceso basado en roles y policy-as-code para decisiones que no le corresponden a la lógica de negocio"],
    ],
    stack: "Stack",
    allTools: "Todo lo que uso",
    ctaTitle: "Construyamos algo",
    ctaBody: "Estoy abierto a roles de CTO, Head of AI e ingeniería de IA senior, además de asesoría y consultoría.",
    city: "Ciudad de Panamá",
    panamaLink: "Ingeniero de IA en Panamá",
    logosTitle: "Empresas con las que he trabajado",
  },
};

const btn =
  "inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg text-[15px] font-medium transition duration-150 active:scale-[0.97]";
const btnPrimary = `${btn} bg-accent text-accent-fg hover:bg-accent-soft`;
const btnOutline = `${btn} border border-line bg-background text-foreground hover:bg-surface-2`;
const card = "rounded-xl border border-line bg-surface shadow-[0_1px_2px_rgba(9,9,11,0.04)]";
const cardLink = `${card} transition duration-300 ease-out hover:-translate-y-1 hover:border-zinc-400 hover:shadow-lg dark:hover:border-zinc-600`;
const h2 = "text-2xl font-semibold tracking-tight text-foreground";
const more = "group inline-flex items-center gap-1.5 py-2.5 text-sm font-medium text-zinc-600 hover:text-foreground dark:text-zinc-400 transition-colors";
const arrow = "transition-transform duration-200 group-hover:translate-x-0.5";

export default function Home({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const es = locale === "es";
  const to = (path: string) => localHref(path, locale);
  const projectCount = Object.keys(PROJECT_META).length;

  return (
    <>
      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero */}
        <section className="grid items-center gap-x-16 gap-y-12 pt-14 pb-14 sm:pt-20 sm:pb-18 md:grid-cols-[minmax(0,1fr)_minmax(0,340px)]">
          <div className="hero-in flex min-w-0 flex-col items-start gap-5">
            <Link
              href={to("/contact")}
              className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 py-1 pl-2.5 pr-3 text-[13px] font-medium text-green-700 transition-colors hover:bg-green-100 dark:border-green-500/30 dark:bg-green-500/10 dark:text-green-400 dark:hover:bg-green-500/15"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75 motion-safe:animate-ping" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-600 dark:bg-green-400" />
              </span>
              {t.available}
            </Link>

            <h1 className="text-balance text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.035em] text-foreground sm:text-5xl lg:text-6xl">
              {t.headline.map((line, li) => (
                <span key={li}>
                  {li > 0 && <br />}
                  {line.map((word, wi) => {
                    const n = t.headline.slice(0, li).reduce((sum, l) => sum + l.length, 0) + wi;
                    return (
                      <span key={wi}>
                        <span className="word" style={{ animationDelay: `${90 + n * 70}ms` }}>
                          {word}
                        </span>{" "}
                      </span>
                    );
                  })}
                </span>
              ))}
            </h1>

            <TypedLine
              phrases={t.phrases}
              className="min-h-[3em] font-mono text-xs leading-normal text-zinc-600 dark:text-zinc-400 sm:min-h-0 sm:text-sm"
            />

            <p className="max-w-[560px] text-pretty text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              {t.introBefore}
              <Link
                href={to("/ai-engineer-panama")}
                className="underline decoration-zinc-300 underline-offset-4 transition-colors hover:decoration-zinc-900 dark:decoration-zinc-600 dark:hover:decoration-zinc-100"
              >
                {t.introLink}
              </Link>
              {t.introAfter}
            </p>

            <div className="mt-1 flex flex-wrap items-center gap-3">
              <Link href={to("/contact")} className={btnPrimary}>
                {t.contact}
              </Link>
              <Link href={to("/projects")} className={`group ${btnOutline}`}>
                {t.viewProjects}
                <ArrowRight className={`h-[15px] w-[15px] ${arrow}`} />
              </Link>
              <span aria-hidden="true" className="mx-1 hidden h-6 w-px bg-line sm:block" />
              <div className="flex w-full gap-3 sm:w-auto">
                {SOCIALS.map((s) => (
                <a
                  key={s.en}
                  href={s.href}
                  target={s.href.startsWith("mailto") ? undefined : "_blank"}
                  rel={s.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  aria-label={es ? s.es : s.en}
                  className="grid h-11 w-11 place-items-center rounded-lg border border-line text-zinc-700 transition duration-200 hover:-translate-y-0.5 hover:bg-surface-2 hover:text-foreground dark:text-zinc-300"
                >
                  <s.icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                </a>
              ))}
              </div>
            </div>

            <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-[15px] w-[15px]" />
                {t.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="h-[15px] w-[15px]" />
                {t.phd}
              </span>
            </div>
          </div>

          <div className="floaty relative mx-auto w-full max-w-[340px]">
            <div className="photo-in aspect-square overflow-hidden rounded-2xl border border-line bg-surface-2">
              <Image
                src="/images/osvaldo-restrepo.webp"
                alt="Osvaldo Restrepo"
                width={752}
                height={752}
                sizes="(min-width: 768px) 340px, 90vw"
                className="h-full w-full object-cover"
                priority
              />
            </div>
            {FLOATING.map(({ icon: Icon, pos, delay, speed }) => (
              <span
                key={pos}
                aria-hidden="true"
                className={`badge absolute grid h-10 w-10 place-items-center rounded-xl border border-line bg-background text-foreground shadow-md ${pos}`}
                style={{ "--badge-delay": delay, "--badge-speed": speed } as CSSProperties}
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
              </span>
            ))}
          </div>
        </section>

        {/* At a glance */}
        <section aria-label={es ? "En resumen" : "At a glance"} className="border-y border-line py-7">
          <Reveal staggerMs={110} className="grid grid-cols-2 gap-x-8 gap-y-6 md:grid-cols-4">
            {t.stats.map((stat) => (
              <div key={stat.label}>
                <CountUp
                  value={stat.value}
                  className="block text-[28px] font-semibold leading-tight tracking-tight tabular-nums text-foreground"
                />
                <div className="text-sm text-muted">{stat.label}</div>
              </div>
            ))}
          </Reveal>
        </section>

        {/* Companies */}
        <section className="pt-18">
          <Reveal>
            <h2 className={`mb-6 ${h2}`}>{t.logosTitle}</h2>
          </Reveal>
          <Reveal>
            <LogoMarquee logos={COMPANY_LOGOS} label={t.logosTitle} seconds={48} />
          </Reveal>
        </section>

        {/* Featured work */}
        <section className="pt-18">
          <Reveal className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h2 className={h2}>{t.featured}</h2>
            <Link href={to("/projects")} className={more}>
              {t.allProjects(projectCount)}
              <ArrowRight className={`h-3.5 w-3.5 ${arrow}`} />
            </Link>
          </Reveal>

          <Reveal staggerMs={120} className="grid gap-5 md:grid-cols-3">
            {t.projects.map((p) => (
              <Link key={p.slug} href={to(`/projects/${p.slug}`)} className={`flex flex-col gap-2.5 p-6 ${cardLink}`}>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold tracking-tight text-foreground">{p.title}</h3>
                  <span className="whitespace-nowrap rounded-md bg-surface-2 px-2 py-0.5 font-mono text-xs font-medium tabular-nums text-zinc-700 dark:text-zinc-300">
                    {p.metric}
                  </span>
                </div>
                <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">{p.subtitle}</p>
                <p className="text-sm leading-relaxed text-muted">{p.description}</p>
              </Link>
            ))}
          </Reveal>

          <Reveal className="mt-5">
            <a
              href={PRESS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex flex-wrap items-center gap-x-6 gap-y-4 px-6 py-5 ${cardLink}`}
            >
              <Image
                src="/images/usanews-logo.jpg"
                alt="USA News"
                width={132}
                height={50}
                className="h-[50px] w-[132px] rounded-lg object-cover"
              />
              <div className="min-w-0 flex-[1_1_320px]">
                <p className="mb-0.5 text-[13px] font-medium text-muted">{t.pressLabel}</p>
                <h3 className="font-semibold tracking-tight text-foreground">
                  How the MILA AI Platform Began with One Family&apos;s Story
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 dark:text-zinc-400">
                {t.pressCta}
                <ArrowRight className={`h-3.5 w-3.5 ${arrow}`} />
              </span>
            </a>
          </Reveal>
        </section>

        {/* Experience */}
        <section className="pt-18">
          <Reveal className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h2 className={h2}>{t.experience}</h2>
            <Link href={to("/resume")} className={more}>
              {t.fullResume}
              <ArrowRight className={`h-3.5 w-3.5 ${arrow}`} />
            </Link>
          </Reveal>
          <Reveal staggerMs={90} y={16} className="divide-y divide-line overflow-hidden rounded-xl border border-line">
              {t.roles.map((r) => (
                <div
                  key={r.role + r.period}
                  className="grid items-baseline gap-x-6 gap-y-1 px-5 py-4 text-[15px] transition-colors hover:bg-surface-2/60 md:grid-cols-3"
                >
                  <span className="font-medium text-foreground">{r.role}</span>
                  <span className="text-zinc-600 dark:text-zinc-400">{r.company}</span>
                  <span className="text-sm tabular-nums text-muted">{r.period}</span>
                </div>
            ))}
          </Reveal>
        </section>

        {/* What I build */}
        <section className="pt-18">
          <Reveal>
            <h2 className={`mb-1.5 ${h2}`}>{t.build}</h2>
            <p className="mb-6 max-w-[640px] text-[15px] text-muted">{t.buildSub}</p>
          </Reveal>
          <Reveal staggerMs={90} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {t.capabilities.map(([title, description], i) => {
              const Icon = CAPABILITY_ICONS[i];
              return (
                <div
                  key={title}
                  className="group flex flex-col gap-3.5 rounded-xl border border-line bg-surface p-5 transition-colors hover:border-zinc-400 dark:hover:border-zinc-600"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface-2 text-foreground transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-fg">
                    <Icon className="h-[18px] w-[18px] transition-transform duration-300 ease-out group-hover:scale-110" strokeWidth={1.75} />
                  </span>
                  <div>
                    <h3 className="mb-1 text-[15px] font-semibold text-foreground">{title}</h3>
                    <p className="text-sm leading-relaxed text-muted">{description}</p>
                  </div>
                </div>
              );
            })}
          </Reveal>
        </section>

        {/* Stack */}
        <section className="pt-18">
          <Reveal className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h2 className={h2}>{t.stack}</h2>
            <Link href={to("/uses")} className={more}>
              {t.allTools}
              <ArrowRight className={`h-3.5 w-3.5 ${arrow}`} />
            </Link>
          </Reveal>
          <Reveal staggerMs={45} y={14} className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {STACK.map((tool) => (
                <div
                  key={tool.slug}
                  className="flex items-center gap-2.5 rounded-[10px] border border-line px-3.5 py-3 text-sm font-medium text-zinc-700 dark:text-zinc-300"
                >
                  <Image
                    src={`https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/${tool.slug}.svg`}
                    alt=""
                    width={18}
                    height={18}
                    className="h-[18px] w-[18px] dark:invert"
                    unoptimized
                  />
                  {tool.name}
                </div>
              ))}
          </Reveal>
        </section>

        {/* CTA */}
        <Reveal className="mt-20">
          <section className="flex flex-wrap items-center justify-between gap-x-12 gap-y-6 rounded-2xl border border-line bg-surface-2/50 px-6 py-10 sm:px-8 sm:py-12">
            <div className="min-w-0 flex-[1_1_420px]">
              <h2 className="mb-2 text-[26px] font-semibold leading-tight tracking-tight text-foreground">{t.ctaTitle}</h2>
              <p className="max-w-[560px] text-pretty leading-relaxed text-zinc-600 dark:text-zinc-400">{t.ctaBody}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href={to("/contact")} className={btnPrimary}>
                {t.contact}
              </Link>
              <a href={`mailto:${EMAIL}`} className={btnOutline}>
                <Mail className="h-4 w-4" />
                {EMAIL}
              </a>
            </div>
          </section>
        </Reveal>
      </main>

      <footer className="mx-auto mt-16 max-w-6xl px-4 pb-8 sm:px-6">
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-3 border-t border-line pt-6 text-sm text-muted">
          <span>
            © {new Date().getFullYear()} Osvaldo Restrepo ·{" "}
            <Link href={to("/ai-engineer-panama")} className="transition-colors hover:text-foreground">
              {t.panamaLink}
            </Link>
          </span>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {SOCIALS.map((s) => (
              <a
                key={s.en}
                href={s.href}
                target={s.href.startsWith("mailto") ? undefined : "_blank"}
                rel={s.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
              >
                <s.icon className="h-[15px] w-[15px]" />
                {es ? s.es : s.en}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
