"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import {
  Target, Shield, TrendingUp, ArrowRight,
  CheckCircle, XCircle, Zap, MessageSquare, Clock,
  Search, Code, BarChart3, Settings, Bot, Brain
} from "lucide-react";

// Animated background
function GridBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
    </div>
  );
}

// What you get promises
const promises = [
  {
    icon: Zap,
    title: "Speed Without Shortcuts",
    description: "I ship fast, but I don't cut corners. You get working software, not demos that fall apart.",
  },
  {
    icon: MessageSquare,
    title: "Straight Talk",
    description: "If something won't work, I'll tell you before we waste time and money. No sugarcoating.",
  },
  {
    icon: Shield,
    title: "Production-Ready",
    description: "Everything I build is designed for real users, real load, and real edge cases from day one.",
  },
  {
    icon: TrendingUp,
    title: "Measurable Results",
    description: "We define success upfront. If we can't measure it, we're not building it.",
  },
];

// What I don't do
const noBs = [
  "Overpromise and underdeliver",
  "Build AI for the sake of AI",
  "Disappear for weeks without updates",
  "Ship and ghost — I stick around",
  "Charge for research you don't need",
  "Hide behind jargon when things go wrong",
];

// What you actually get
const deliverables = [
  "Weekly progress updates (async or sync, your call)",
  "Working demos you can actually test",
  "Clean handoff docs when we're done",
  "On-call support for critical launches",
  "Honest timeline estimates (padded for reality)",
  "Direct access — no account managers in between",
];

// Process phases - simplified and friendly
const phases = [
  {
    icon: Search,
    step: "01",
    title: "We Figure Out What You Actually Need",
    description: "Not what's trendy. Not what sounds cool. What will actually move the needle for your business.",
    details: [
      "1-2 hour discovery call to understand your pain points",
      "I'll tell you if AI is even the right solution",
      "Clear scope with success metrics we both agree on",
    ],
    gradient: "from-accent to-accent-soft",
  },
  {
    icon: Code,
    step: "02",
    title: "Build Something Real, Fast",
    description: "Within 1-2 weeks, you'll have something working to test. Not a PowerPoint — actual software.",
    details: [
      "Minimum viable version of the core feature",
      "You can click it, test it, break it",
      "Early feedback before we invest more time",
    ],
    gradient: "from-accent to-accent-soft",
  },
  {
    icon: BarChart3,
    step: "03",
    title: "Make Sure It Actually Works",
    description: "Real testing with real scenarios. We catch the edge cases before your users do.",
    details: [
      "Test against your actual use cases",
      "Find and fix the weird stuff",
      "Make sure it's safe and reliable",
    ],
    gradient: "from-accent to-accent-soft",
  },
  {
    icon: Settings,
    step: "04",
    title: "Ship It, Support It",
    description: "Launch is just the beginning. I make sure it keeps working and gets better.",
    details: [
      "Smooth rollout to your users",
      "Monitoring so we catch issues fast",
      "Iterate based on real usage data",
    ],
    gradient: "from-accent to-accent-soft",
  },
];

export default function ProcessPage() {
  return (
    <main className="relative min-h-screen">
      <GridBackground />

      {/* Hero */}
      <section className="relative pt-16 pb-12 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-4"
          >
            <div className="p-2 rounded-xl bg-gradient-to-br from-accent to-accent-soft">
              <Target className="w-5 h-5 text-accent-fg" />
            </div>
            <span className="text-sm font-medium text-accent dark:text-accent-soft">
              How I Work
            </span>
          </motion.div>

          <motion.h1
            className="text-4xl sm:text-5xl font-bold"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="text-zinc-900 dark:text-white">No Fluff. </span>
            <span className="bg-gradient-to-r from-accent via-accent-soft to-accent-soft bg-clip-text text-transparent">
              Just Results.
            </span>
          </motion.h1>

          <motion.p
            className="mt-4 text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Here&apos;s what working with me actually looks like.
            No corporate process theater. No death by meetings.
            Just building things that work.
          </motion.p>
        </div>
      </section>

      {/* What You Get */}
      <section className="relative py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            What You Get When I&apos;m Your AI Partner
          </motion.h2>

          <Reveal staggerMs={80} className="grid sm:grid-cols-2 gap-6">
            {promises.map((promise) => (
              <div
                key={promise.title}
                className="p-6 rounded-2xl bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm border border-zinc-200 dark:border-zinc-800 hover:border-accent/30 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-accent to-accent-soft">
                    <promise.icon className="w-6 h-6 text-accent-fg" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-zinc-900 dark:text-white text-lg">
                      {promise.title}
                    </h3>
                    <p className="text-zinc-600 dark:text-zinc-400 mt-1">
                      {promise.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* No BS Section */}
      <section className="relative py-12 px-4 bg-zinc-50/50 dark:bg-zinc-900/30">
        <div className="max-w-4xl mx-auto">
          <Reveal staggerMs={120} className="grid md:grid-cols-2 gap-8">
            {/* What I Don't Do */}
            <div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-4 flex items-center gap-2">
                <XCircle className="w-6 h-6 text-red-500" />
                What I Don&apos;t Do
              </h3>
              <ul className="space-y-3">
                {noBs.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-zinc-600 dark:text-zinc-400"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* What You Get */}
            <div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-4 flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-green-500" />
                What You Actually Get
              </h3>
              <ul className="space-y-3">
                {deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-zinc-600 dark:text-zinc-400"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Process Steps */}
      <section className="relative py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">
              The Process (Keep It Simple)
            </h2>
            <p className="mt-3 text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
              Four phases. Clear goals. No mystery. You always know where we are and what&apos;s next.
            </p>
          </motion.div>

          <Reveal staggerMs={80} className="space-y-6">
            {phases.map((phase) => (
              <div key={phase.step} className="group">
                <div className="p-6 sm:p-8 rounded-2xl bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm border border-zinc-200 dark:border-zinc-800 hover:border-accent/30 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row gap-6">
                    {/* Step Number */}
                    <div className="flex-shrink-0">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${phase.gradient} flex items-center justify-center`}>
                        <phase.icon className="w-8 h-8 text-accent-fg" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-sm font-mono text-accent dark:text-accent-soft">
                          {phase.step}
                        </span>
                        <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                          {phase.title}
                        </h3>
                      </div>
                      <p className="text-zinc-600 dark:text-zinc-400 mb-4">
                        {phase.description}
                      </p>
                      <ul className="space-y-2">
                        {phase.details.map((detail, j) => (
                          <li
                            key={j}
                            className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400"
                          >
                            <CheckCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Timeline Expectation */}
      <section className="relative py-12 px-4 bg-gradient-to-br from-accent/5 to-accent-soft/5">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 rounded-2xl bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm border border-accent/20"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-accent to-accent-soft">
                <Clock className="w-6 h-6 text-accent-fg" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                  Typical Timeline
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 mt-2">
                  <strong>First working demo:</strong> 1-2 weeks. <strong>Production-ready:</strong> 4-8 weeks,
                  depending on complexity. I&apos;ll give you an honest estimate upfront, and I&apos;ll tell you immediately
                  if anything changes.
                </p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-3">
                  Every project is different. Sometimes it&apos;s faster. Sometimes we discover complexity.
                  Either way, you&apos;ll never be surprised.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Yes, I Use AI */}
      <section className="relative py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 rounded-2xl bg-gradient-to-br from-accent/10 to-accent-soft/10 border border-zinc-500/20"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-accent to-accent-soft">
                <Bot className="w-6 h-6 text-accent-fg" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                  Yes, I Use AI to Build. And So Should You.
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 mt-3">
                  Let&apos;s be real: I&apos;m an AI engineer. Of course I use AI in my workflow.
                  Copilot, Claude, GPT — they&apos;re in my toolkit every day. It would be absurd not to.
                </p>
                <p className="text-zinc-600 dark:text-zinc-400 mt-3">
                  <strong className="text-zinc-900 dark:text-white">What this means for you:</strong> You get someone who actually knows how to leverage these tools
                  to move faster without sacrificing quality. I don&apos;t blindly copy-paste AI output —
                  I review, test, and take full responsibility for every line of code that ships.
                </p>
                <div className="mt-6 grid sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <Brain className="w-5 h-5 text-zinc-600 dark:text-zinc-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-zinc-900 dark:text-white text-sm">AI-Assisted, Human-Verified</p>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">Every output is reviewed, tested, and owned by me.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Zap className="w-5 h-5 text-zinc-600 dark:text-zinc-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-zinc-900 dark:text-white text-sm">Faster Iteration</p>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">More prototypes, more options, less wasted time.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Shield className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-zinc-900 dark:text-white text-sm">Responsible Use</p>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">No sensitive data in prompts. No blind trust in outputs.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-zinc-900 dark:text-white text-sm">Full Accountability</p>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">AI wrote it? Doesn&apos;t matter. I ship it, I own it.</p>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-6 pt-4 border-t border-zinc-200 dark:border-zinc-700">
                  If you want someone who pretends AI doesn&apos;t exist, I&apos;m not your guy.
                  But if you want someone who knows how to use it <em>properly</em> to get you results faster — let&apos;s talk.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-16 px-4">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">
            Ready to Build Something Real?
          </h2>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400">
            Let&apos;s talk about what you&apos;re trying to solve. No commitment, no pitch deck required.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-accent to-accent-soft text-accent-fg font-medium hover:from-accent-soft hover:to-accent-soft transition-all shadow-lg"
            >
              Let&apos;s Talk
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-white font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              See Past Work
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
