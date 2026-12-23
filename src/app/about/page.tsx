"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Briefcase, GraduationCap, ChevronDown, MapPin, Calendar, Bot, Code, Mic, Wrench, Globe, Star, Award, Zap } from "lucide-react";
import Testimonials from "../components/Testimonials";
import Reveal from "@/components/motion/Reveal";
import OrgLogo from "../components/OrgLogo";

// ---------- Experience ----------
const experience = [
  {
    company: "TheGreyMatter.ai",
    logo: "thegreymatter",
    role: "Chief Technology Officer (CTO)",
    period: "Mar 2026 - Present",
    location: "Orlando, FL (Remote)",
    type: "current",
    description: "Lead technology for The Grey Matter, an executive decision platform: the business brain that gives frontier AI models what a company knows. Built on the patented 9Vectors framework, with its own model layer (TGM Nano, TGM Keel and the LoLM).",
    highlights: [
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
    company: "TheGreyMatter.ai",
    logo: "thegreymatter",
    role: "Artificial Intelligence Engineer",
    period: "Nov 2025 - Mar 2026",
    location: "Orlando, FL (Remote)",
    description: "Joined to architect GreyMatter 3.0, the platform backbone behind the AI SaaS ecosystem, before stepping into the CTO role.",
    highlights: [
      "Designed the core platform backbone: OAuth 2.0 + JWT federation, shared identity and file services, and Claude-powered agent orchestration",
      "Collaborated with the CTO and product leadership on architecture, data models, and scalability",
    ],
    skills: ["TypeScript", "React", "Azure Functions", "Cosmos DB", "Claude", "MCP"],
  },
  {
    company: "Shining Image Of Texas, Inc.",
    logo: "shining-image",
    role: "Artificial Intelligence Engineer",
    period: "Nov 2021 - Nov 2025",
    location: "Austin, TX (Remote)",
    description: "Design and implement AI-driven solutions focused on real-world LLM applications, voice agents, and AI workflows.",
    highlights: [
      "Built AI-powered voice assistants for real-time and async call handling using Twilio, Whisper, GPT-4, ElevenLabs, and custom LLM pipelines",
      "Delivered end-to-end systems with LangChain, Python, Node.js, and React; integrated Pinecone/Weaviate for Retrieval-Augmented Generation (RAG)",
      "Engineered multi-intent call agents (scheduling, lead capture, Q&A, fallback recovery) aligned with production best practices",
      "Automated customer workflows and backend processes using secure, scalable LLM-powered APIs",
      "Rapid prototyping + iteration to improve UX and reduce latency in AI-driven interactions",
    ],
    skills: ["Python", "Node.js", "React", "LangChain", "Twilio", "Whisper", "GPT-4", "ElevenLabs", "Pinecone", "Weaviate"],
  },
  {
    company: "Shining Image Of Texas, Inc.",
    logo: "shining-image",
    role: "Full Stack Software Engineer",
    period: "Jan 2017 - Nov 2021",
    location: "Austin, TX (Remote)",
    description: "Designed and maintained end-to-end web applications; integrated payments, accounting, and communications tooling.",
    highlights: [
      "Built and maintained full-stack apps with Node.js/Express and React/Next.js with an emphasis on scalability and performance",
      "Integrated QuickBooks, Stripe, and Twilio to automate invoicing, payment tracking, and communications",
      "Developed reusable front-end components with Redux and TypeScript to improve maintainability",
      "Deployed on AWS and Vercel with CI/CD and monitoring; managed multiple environments",
      "Implemented authentication, validation, and security layers following OWASP best practices",
      "Automated workflows between Fieldd, QuickBooks, and Stripe, reducing manual accounting work by 70%+",
      "Conducted code reviews and performance tuning; prototyped internal AI tools and chatbots",
    ],
    skills: ["TypeScript", "Node.js", "Express", "React", "Next.js", "Redux", "Stripe", "QuickBooks API", "AWS", "Vercel", "Twilio"],
  },
  {
    company: "Hyperware Solutions",
    role: "Technical Support Executive",
    period: "Jan 2015 - Dec 2016",
    location: "Chiriquí, Panama",
    description: "Provided end-to-end support across hardware, software, and networking systems.",
    highlights: [
      "Performed diagnostics, malware removal, and data recovery to minimize downtime",
      "Installed and configured LAN, Wi-Fi, and VoIP systems to improve connectivity",
      "Delivered remote/on-site support and produced documentation + escalation reports",
      "Supported IT rollouts including server migrations and device lifecycle management",
    ],
    skills: ["Technical Support", "Networking", "Hardware Diagnostics", "VoIP", "Documentation"],
  },
];

// ---------- Education ----------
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
    degree: "Ph.D. in Artificial Intelligence with focus on Medical Research (in progress)",
    period: "2024 - Expected 2027",
    location: "Williamsburg, Kentucky, USA (online)",
    notes: [
      "Research focus: AI applications in medical diagnostics and healthcare",
      "Developing AI frameworks for clinical decision support systems",
    ],
  },
  {
    school: "Technological University of Monterrey",
    logo: "tecnologico-de-monterrey",
    degree: "Master's in Artificial Intelligence (in progress)",
    period: "2025 - Expected 2027",
    location: "Monterrey, Mexico (Online)",
    notes: [
      "Comprehensive AI curriculum: machine learning, deep learning, NLP, and computer vision",
      "Applied projects in production ML systems and model deployment",
    ],
  },
  {
    school: "Technological University of Panama",
    logo: "universidad-tecnologica-de-panama",
    degree: "Master's in Computer Software Engineering",
    period: "2023 - 2025",
    location: "Panama City, Panama",
    notes: [
      "Focus: software architecture, requirements engineering, and DevOps practices",
      "Advanced coursework in software quality and system design",
    ],
  },
  {
    school: "Latin University of Panama",
    logo: "universidad-latina-de-panama",
    degree: "Master's in Higher Education",
    period: "2022 - 2024",
    location: "Panama City, Panama",
    notes: [
      "Specialized training for university-level teaching and curriculum development",
      "Focus: instructional design for technical topics and assessment methodologies",
    ],
  },
  {
    school: "University of the People",
    logo: "university-of-the-people",
    degree: "Bachelor of Science in Computer Science",
    period: "2019 - 2024",
    location: "Pasadena, CA (Online)",
    notes: [
      "Core CS curriculum: algorithms, data structures, and software engineering",
      "Focus on distributed systems and information retrieval",
    ],
  },
  {
    school: "Institute of Higher Education for Advanced Technical Training",
    degree: "Associate's in AI with focus on Scientific Research",
    period: "2020 - 2021",
    location: "Panama City, Panama",
    notes: [
      "Research methodology: experimental design and statistical analysis",
      "AI fundamentals and scientific investigation protocols",
    ],
  },
  {
    school: "Institute of Higher Education for Advanced Technical Training",
    degree: "Associate's in Pedagogy",
    period: "2020 - 2021",
    location: "Panama City, Panama",
    notes: [
      "Educational theory and instructional methodologies",
      "Foundation for technical teaching and curriculum development",
    ],
  },
  {
    school: "Latin University of Panama",
    logo: "universidad-latina-de-panama",
    degree: "Bachelor of Science in Computer Science",
    period: "2015 - 2020",
    location: "Panama City, Panama",
    notes: [
      "Core CS: data structures, operating systems, networks, and databases",
      "Senior project: full-stack application with authentication and automated tests",
    ],
  },
];

const skills = [
  { icon: Bot, label: "LLM & Agents", items: ["Claude", "GPT-4", "LangChain", "MCP", "Agentic AI", "Guardrails"] },
  { icon: Code, label: "Full-Stack", items: ["TypeScript", "React", "Next.js", "Python", "FastAPI", "Node.js / Express"] },
  { icon: Mic, label: "Voice & Mobile", items: ["Whisper", "ElevenLabs", "Twilio", "Swift / SwiftUI", "Kotlin"] },
  { icon: Wrench, label: "Cloud-Native", items: ["Azure", "AWS", "Docker", "Cosmos DB", "PostgreSQL", "Redis"] },
];

// ---------- Certifications ----------
const certifications = [
  {
    name: "Professional Certificate in Python for Data Science and Machine Learning",
    issuer: "Harvard University",
    logo: "harvard-university",
  },
];

// ---------- AI Tools & Leverage ----------
const aiTools = [
  { name: "Claude Code", description: "AI-powered CLI for autonomous coding tasks" },
  { name: "Cursor", description: "AI-first code editor with deep codebase understanding" },
  { name: "GitHub Copilot", description: "AI pair programmer for inline suggestions" },
  { name: "ChatGPT / Codex", description: "OpenAI models for code generation & problem-solving" },
  { name: "v0 by Vercel", description: "AI-powered UI generation from prompts" },
  { name: "Ollama", description: "Local LLM inference for private, offline AI workflows" },
  { name: "Aider", description: "Terminal-based AI pair programming" },
  { name: "Continue", description: "Open-source AI coding assistant for any IDE" },
];

// ---------- Languages ----------
const languages = [
  { name: "English", level: "Native or Bilingual" },
  { name: "Spanish", level: "Native or Bilingual" },
];

// ---------- Highlights ----------
const highlights = [
  "Created The Grey Matter's own model layer: TGM Nano 5.0, TGM Keel 5.0 and the LoLM (Local Language Model), a private model per company",
  "TGM Nano 5.0 placed business statements in the right one of the 9 Vectors 93.3% of the time on 45 held-out items, against 73.3% for the best frontier model tested (September 2026)",
  "Built AI-powered voice assistants handling real-time calls with Twilio, Whisper, GPT-4, and ElevenLabs",
  "Automated workflows reducing manual accounting work by 70%+ through QuickBooks/Stripe integration",
];

// Animated background
function GridBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
    </div>
  );
}

// Expandable education card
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

// Expandable experience card
function ExperienceCard({ exp, index }: { exp: typeof experience[0]; index: number }) {
  const [isExpanded, setIsExpanded] = useState(index < 2); // First two expanded by default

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
                  Current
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

export default function AboutPage() {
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
              <span className="text-zinc-900 dark:text-white">About </span>
              <span className="bg-gradient-to-r from-accent via-accent-soft to-accent-soft bg-clip-text text-transparent">
                Me
              </span>
            </h1>
            <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl">
              Full Stack AI Engineer specializing in production LLM systems, autonomous agents, and cloud-native platforms.
              Currently CTO of TheGreyMatter.ai (since March 2026), where I lead the technology behind an executive decision platform built on the patented 9Vectors framework:
              20 applications and 32 agents in production, an MCP connector for Claude, and TGM&apos;s own models (TGM Nano, TGM Keel and the LoLM).
              10+ years shipping software, 4+ focused on applied AI, serving clients across the US, Canada, Europe, and Latin America.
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
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Selected Highlights</h2>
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
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">AI-Powered Development</h2>
            </div>
            <p className="text-zinc-600 dark:text-zinc-400 mt-2">
              I leverage cutting-edge AI tools to accelerate development, improve code quality, and ship faster. These tools are force multipliers that let me focus on architecture and problem-solving.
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
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">Experience</h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">Click to expand/collapse</p>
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
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">Education</h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">Click to expand details</p>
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
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Certifications</h2>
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
            <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">Languages</h2>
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
          <Testimonials />
        </div>
      </section>
    </main>
  );
}
