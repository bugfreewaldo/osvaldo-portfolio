import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Download, MapPin, Mail, Github, Linkedin } from "lucide-react";
import Reveal from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume of Osvaldo Restrepo, CTO & AI Engineer. 10+ years of experience building production LLMs, RAG systems, AI agents, and voice AI. Based in Panama, working globally.",
  keywords: [
    "Osvaldo Restrepo resume",
    "AI Engineer resume",
    "Full Stack Developer resume",
    "AI Engineer Panama resume",
    "Software Engineer CV",
  ],
  alternates: {
    canonical: "/resume",
    languages: { en: "/resume", es: "/es/resume", "x-default": "/resume" },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: { "@id": "https://www.osvaldorestrepo.dev/#person" },
  url: "https://www.osvaldorestrepo.dev/resume",
  name: "Resume | Osvaldo Restrepo",
};

const experience = [
  {
    company: "TheGreyMatter.ai",
    role: "Chief Technology Officer (CTO) · previously AI Engineer (Nov 2025 - Mar 2026)",
    period: "Mar 2026 - Present",
    location: "Orlando, FL (Remote)",
    bullets: [
      "Lead technology for The Grey Matter, an executive decision platform that gives frontier AI models what a company knows: every document, question and decision is filed against the patented 9Vectors framework (U.S. Patent No. 9,489,419: 9 vectors, 37 sub-vectors, 571 themes)",
      "Created TGM's own model layer, each model with one job: TGM Nano 5.0 (small models that sort documents, tag the 9 Vectors and find evidence), TGM Keel 5.0 (TGM's conversational model, on an open-weights base) and LoLM 5.0 (Local Language Model: a private model per company that learns from its own approved work)",
      "Benchmarked TGM Nano 5.0 against frontier models on its core task, placing a business statement in the right one of the 9 Vectors: 93.3% correct on 45 held-out items (September 2026), against 73.3% for the best frontier model in the same run",
      "Built TGM Keel 5.0 end to end: QLoRA fine-tuning on an Apache-2.0 open base, a nightly training and evaluation loop scored against Claude on frozen and fresh held-out sets, GGUF quantization and CPU serving with llama.cpp",
      "Run the platform in production: 20 applications and 32 agents (September 2026) on a Python/FastAPI backend and a React + TypeScript frontend on Azure Container Apps, with org-scoped multi-tenancy, permission-filtered retrieval and cited sources",
      "Ship The Grey Matter where customers work: an MCP connector with OAuth for Claude, a one-template install into a customer's own Azure subscription, connectors (Salesforce, HubSpot, QuickBooks, SharePoint, OneDrive) and native apps (Windows live; Apple and Android on the way)",
      "Built an autonomous engineering fleet: coding agents that build and fix the platform against deterministic release gates (The Fleet), plus The Fixer, a cross-repo diagnostic and repair agent",
      "Enforce RBAC, audit logging on every mutation, AES-256-GCM envelope encryption and field-level PII encryption (Azure Key Vault) across the platform",
    ],
    skills: ["Python", "FastAPI", "TypeScript", "React", "Azure Container Apps", "Cosmos DB", "Claude", "MCP", "QLoRA", "llama.cpp", "Docker", "Swift", "Kotlin"],
  },
  {
    company: "Shining Image Of Texas, Inc.",
    role: "Artificial Intelligence Engineer",
    period: "Nov 2021 - Nov 2025",
    location: "Austin, TX (Remote)",
    bullets: [
      "Built AI-powered voice assistants for real-time call handling using Twilio, Whisper, GPT-4, ElevenLabs",
      "Delivered end-to-end RAG systems with LangChain, Pinecone, and Weaviate for production use",
      "Engineered multi-intent call agents (scheduling, lead capture, Q&A, fallback recovery)",
      "Automated customer workflows and backend processes using scalable LLM-powered APIs",
    ],
    skills: ["Python", "Node.js", "React", "LangChain", "Twilio", "Whisper", "GPT-4", "Pinecone", "Weaviate"],
  },
  {
    company: "Shining Image Of Texas, Inc.",
    role: "Full Stack Software Engineer",
    period: "Jan 2017 - Nov 2021",
    location: "Austin, TX (Remote)",
    bullets: [
      "Built and maintained full-stack apps with Node.js/Express and React/Next.js",
      "Integrated QuickBooks, Stripe, and Twilio: automated accounting work by 70%+",
      "Deployed on AWS and Vercel with CI/CD pipelines and monitoring",
      "Implemented auth, validation, and security layers following OWASP best practices",
    ],
    skills: ["TypeScript", "Node.js", "React", "Next.js", "Stripe", "QuickBooks API", "AWS", "Vercel"],
  },
  {
    company: "Hyperware Solutions",
    role: "Technical Support Executive",
    period: "Jan 2015 - Dec 2016",
    location: "Chiriquí, Panama",
    bullets: [
      "Performed diagnostics, malware removal, and data recovery across hardware and software",
      "Installed and configured LAN, Wi-Fi, and VoIP systems",
      "Supported IT rollouts including server migrations and device lifecycle management",
    ],
    skills: ["Networking", "Hardware Diagnostics", "VoIP", "Technical Support"],
  },
];

const education = [
  { degree: "Ph.D. in AI / Medical Research (in progress)", school: "University of the Cumberlands", period: "2024 - 2027" },
  { degree: "M.S. in Artificial Intelligence (in progress)", school: "Tecnológico de Monterrey", period: "2025 - 2027" },
  { degree: "M.S. in Computer Software Engineering", school: "Technological University of Panama", period: "2023 - 2025" },
  { degree: "M.S. in Higher Education", school: "Latin University of Panama", period: "2022 - 2024" },
  { degree: "B.S. in Computer Science", school: "University of the People", period: "2019 - 2024" },
  { degree: "B.S. in Computer Science", school: "Latin University of Panama", period: "2015 - 2020" },
];

const coreSkills = {
  "AI & ML": ["LLMs (Claude, GPT-4)", "LangChain", "RAG / Pinecone / Weaviate", "Voice AI (Whisper, ElevenLabs)", "AI Agents / MCP", "Prompt Engineering"],
  "Backend": ["Python", "FastAPI", "Node.js", "Express", "PostgreSQL", "Redis", "Cosmos DB"],
  "Frontend": ["TypeScript", "React", "Next.js", "Tailwind CSS", "Framer Motion"],
  "Cloud & DevOps": ["Azure", "AWS", "Docker", "GitHub Actions", "Vercel", "CI/CD"],
  "Integrations": ["Stripe", "QuickBooks", "Twilio", "Zapier", "n8n", "REST / GraphQL"],
};

export default function ResumePage() {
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
                CTO & AI Engineer
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  Panama City, Panama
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
                <span className="hidden print:flex items-center gap-1">www.osvaldorestrepo.dev</span>
              </div>
            </div>
            <a
              href="/Osvaldo_Restrepo_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="print:hidden inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent/10 dark:bg-accent/15 text-accent dark:text-accent-soft text-sm font-medium hover:bg-accent/20 dark:hover:bg-accent/25 transition-colors flex-shrink-0"
            >
              <Download className="w-4 h-4" />
              Download PDF
            </a>
          </Reveal>

          {/* Summary */}
          <section className="mb-10">
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
              CTO and hands-on AI engineer with 10+ years building production software and 4+ years focused on applied AI. Currently CTO of TheGreyMatter.ai, an executive decision platform built on the patented 9Vectors framework: I lead the platform (20 applications and 32 agents in production) and created its own model layer, TGM Nano, TGM Keel and the LoLM (Local Language Model). I build LLMs, RAG pipelines, AI agents, and voice systems that run in production, not demos. 20+ AI products shipped across healthcare, fintech, SaaS, and enterprise. PhD candidate in AI with medical research focus. Based in Panama, serving clients in the US, Canada, Europe, and Latin America.
            </p>
          </section>

          {/* Skills */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">
              Technical Skills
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
              Experience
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
              Education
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
              Certifications
            </h2>
            <div className="text-sm text-zinc-600 dark:text-zinc-400">
              Professional Certificate in Python for Data Science and Machine Learning: <span className="text-zinc-900 dark:text-white font-medium">Harvard University</span>
            </div>
          </section>

          {/* Languages */}
          <section className="mb-10">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">
              Languages
            </h2>
            <div className="text-sm text-zinc-600 dark:text-zinc-400">
              English (Native/Bilingual) · Spanish (Native/Bilingual)
            </div>
          </section>

          {/* CTA */}
          <Reveal className="print:hidden pt-8 border-t border-zinc-200 dark:border-zinc-800 text-center">
            <p className="text-zinc-600 dark:text-zinc-400 mb-4">
              Interested in working together?
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-accent to-accent-soft text-accent-fg font-medium hover:from-accent-soft hover:to-accent-soft transition-all shadow-lg"
              >
                Get in Touch
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-white font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                View Projects
              </Link>
            </div>
          </Reveal>
        </div>
      </main>
    </>
  );
}
