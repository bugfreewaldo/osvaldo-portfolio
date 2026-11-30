import type { Metadata } from "next";
import Link from "next/link";
import { Quote, Star, ArrowRight } from "lucide-react";
import Reveal from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Testimonios",
  description:
    "Lo que dicen clientes, colegas y colaboradores sobre trabajar con Osvaldo Restrepo — CTO, ingeniero de IA y candidato a PhD en IA, con base en Panamá.",
  openGraph: {
    images: ["/og.png"],
    title: "Testimonios — Osvaldo Restrepo",
    description:
      "Lo que dicen clientes, colegas y colaboradores sobre trabajar con Osvaldo Restrepo.",
    url: "/es/testimonials",
    locale: "es_PA",
  },
  alternates: {
    canonical: "/es/testimonials",
    languages: { en: "/testimonials", es: "/es/testimonials", "x-default": "/testimonials" },
  },
};

type Testimonial = {
  quote: string;
  name: string;
  title: string;
  link?: string;
  highlight?: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Waldo translates vague business needs into shippable AI systems. Latency, cost, and safety are always under control.",
    name: "Russell Diaz",
    title: "Director Ejecutivo (CEO), Shining Image",
    link: "https://www.linkedin.com/in/russell-diaz-38037a150/",
    highlight: "shippable AI systems",
  },
  {
    quote:
      "Our team adopted his voice agent with minimal friction—clean handoffs and clear observability from day one.",
    name: "Emily Strauss",
    title: "Gerente de Ventas, Shining Image",
    link: "https://www.linkedin.com/in/emily-diaz-817370225/",
    highlight: "minimal friction",
  },
  {
    quote:
      "The MILA RAG assistant shipped with proper evals and citations. Clinicians trusted it because the UX was measured.",
    name: "Dr. Jorge NG Chinkee",
    title: "Director Médico, Hospital Materno Infantil José Domingo de Obaldía",
    link: "https://www.linkedin.com/in/jorge-ng-chinkee-a9413a61/",
    highlight: "Clinicians trusted it",
  },
  {
    quote:
      "Osvaldo doesn't just write code — he understands the architecture behind the business problem. He ramped up fast, asked the right questions, and delivered production-grade AI features that our clients actually use. Hard to find that combination.",
    name: "JP Morgenthal",
    title: "Ex Director de Tecnología (CTO), TheGreyMatter.ai",
    link: "https://www.linkedin.com/in/jpmorgenthal/",
    highlight: "production-grade AI features",
  },
  {
    quote:
      "We needed someone who could bridge the gap between what AI can do and what the business actually needs. Osvaldo did exactly that — shipped fast, communicated clearly, and built systems that scaled without drama.",
    name: "Edwin Miller",
    title: "Director Ejecutivo (CEO), TheGreyMatter.ai",
    link: "https://www.linkedin.com/in/edwinmiller/",
    highlight: "bridge the gap",
  },
];

function GridBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
    </div>
  );
}

export default function TestimonialsPageEs() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Testimonios — Osvaldo Restrepo",
    description:
      "Lo que dicen clientes, colegas y colaboradores sobre trabajar con Osvaldo Restrepo.",
    url: "https://www.osvaldorestrepo.dev/es/testimonials",
    inLanguage: "es",
    mainEntity: TESTIMONIALS.map((t) => ({
      "@type": "Review",
      reviewBody: t.quote,
      inLanguage: "en",
      author: {
        "@type": "Person",
        name: t.name,
        jobTitle: t.title,
      },
      itemReviewed: {
        "@type": "Person",
        name: "Osvaldo Restrepo",
        "@id": "https://www.osvaldorestrepo.dev/#person",
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="relative min-h-screen">
        <GridBackground />

        {/* Hero */}
        <section className="relative pt-16 pb-8 px-4">
          <Reveal className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 dark:bg-accent/15 text-accent dark:text-accent-soft text-sm font-medium mb-6">
              <Star className="w-4 h-4" />
              Prueba social
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-zinc-900 dark:text-white">
              Lo que dicen de mí
            </h1>
            <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              Comentarios reales de clientes, colegas y colaboradores con quienes he trabajado en sistemas de IA, productos full-stack y todo lo que hay entre medio.
            </p>
          </Reveal>
        </section>

        {/* Testimonials Grid */}
        <section className="relative py-12 px-4">
          <div className="max-w-4xl mx-auto">
            <Reveal staggerMs={60} className="grid gap-6 md:grid-cols-2">
              {TESTIMONIALS.map((t) => (
                <figure
                  key={t.name}
                  className="relative p-6 rounded-2xl bg-white dark:bg-zinc-900/50 backdrop-blur-sm border border-zinc-200 dark:border-zinc-800 hover:border-accent/30 transition-colors group"
                >
                  <Quote className="absolute top-4 right-4 w-8 h-8 text-zinc-300 dark:text-accent/50" />
                  <blockquote className="relative text-zinc-700 dark:text-zinc-200 leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-5 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-accent-soft flex items-center justify-center text-accent-fg font-bold text-sm">
                      {t.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)}
                    </div>
                    <div>
                      <div className="font-medium text-zinc-900 dark:text-white">
                        {t.link ? (
                          <a
                            href={t.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-accent dark:hover:text-accent-soft transition-colors"
                          >
                            {t.name}
                          </a>
                        ) : (
                          t.name
                        )}
                      </div>
                      <div className="text-sm text-zinc-600 dark:text-zinc-400">
                        {t.title}
                      </div>
                    </div>
                  </figcaption>
                </figure>
              ))}

              {/* Placeholder for more testimonials */}
              <figure className="relative p-6 rounded-2xl border-2 border-dashed border-zinc-300 dark:border-zinc-700 flex flex-col items-center justify-center text-center min-h-[200px]">
                <p className="text-zinc-600 dark:text-zinc-400 text-sm">
                  Pronto habrá más testimonios.
                </p>
                <Link
                  href="/es/contact"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent dark:text-accent-soft hover:text-accent transition-colors"
                >
                  ¿Trabajaste conmigo? Cuéntamelo
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </figure>
            </Reveal>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-12 px-4">
          <Reveal className="max-w-2xl mx-auto text-center">
            <div className="p-8 rounded-2xl bg-gradient-to-br from-accent/10 to-accent-soft/10 dark:from-accent/12 dark:to-accent-soft/10 border border-accent/30 dark:border-accent/30">
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">
                ¿Trabajamos juntos?
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400 mb-6">
                Construyo productos impulsados por IA, aplicaciones full-stack y sistemas de ML en producción desde Panamá.
              </p>
              <Link
                href="/es/contact"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium rounded-xl bg-gradient-to-r from-accent to-accent-soft text-accent-fg hover:from-accent-soft hover:to-accent-soft transition-all shadow-md"
              >
                Escríbeme
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </section>
      </main>
    </>
  );
}
