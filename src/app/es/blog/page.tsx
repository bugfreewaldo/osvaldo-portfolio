import { getAllPosts } from "@/lib/blog";
import { BookOpen } from "lucide-react";
import BlogPostsList from "@/app/blog/BlogPostsList";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog | Osvaldo Restrepo",
  description:
    "Guías prácticas sobre ingeniería de IA, desde sistemas RAG en producción hasta agentes de voz. Lecciones reales de proyectos reales.",
  openGraph: {
    images: ["/og.png"],
    title: "Blog — Osvaldo Restrepo",
    description:
      "Guías prácticas sobre ingeniería de IA, desde sistemas RAG en producción hasta agentes de voz. Lecciones reales de proyectos reales.",
    url: "/es/blog",
    locale: "es_PA",
  },
  alternates: {
    canonical: "/es/blog",
    languages: {
      en: "/blog",
      es: "/es/blog",
      "x-default": "/blog",
    },
  },
};

export default function SpanishBlogPage() {
  const posts = getAllPosts("es");
  const englishPostCount = getAllPosts("en").length;

  return (
    <main className="relative min-h-screen">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
      </div>

      {/* Header */}
      <section className="relative pt-16 pb-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-gradient-to-br from-accent to-accent-soft">
                <BookOpen className="w-5 h-5 text-accent-fg" />
              </div>
              <span className="text-sm font-medium text-accent dark:text-accent-soft">
                Escritura Técnica
              </span>
            </div>
            {/* Language switcher */}
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
            >
              <span className="text-base">🇺🇸</span>
              English
            </Link>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-zinc-900 dark:text-white">
            Blog
          </h1>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl">
            Guías prácticas sobre ingeniería de IA, desde sistemas RAG en
            producción hasta agentes de voz. Lecciones reales de proyectos
            reales.
          </p>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="relative px-4 pb-16">
        <div className="max-w-4xl mx-auto">
          {posts.length > 0 ? (
            <BlogPostsList posts={posts} locale="es" />
          ) : (
            <div className="text-center py-16">
              <p className="text-zinc-600 dark:text-zinc-400 mb-4">
                Aún no hay publicaciones en español.
              </p>
              <p className="text-sm text-zinc-500 dark:text-zinc-500 mb-6">
                Hay {englishPostCount} publicaciones disponibles en inglés.
              </p>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-accent text-accent-fg hover:bg-accent-soft transition-colors"
              >
                Ver blog en inglés
              </Link>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
