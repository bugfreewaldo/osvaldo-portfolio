import { getAllPosts } from "@/lib/blog";
import { BookOpen } from "lucide-react";
import BlogPostsList from "./BlogPostsList";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "/blog",
    languages: {
      en: "/blog",
      es: "/es/blog",
      "x-default": "/blog",
    },
  },
};

export default function BlogPage() {
  const posts = getAllPosts();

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
                Technical Writing
              </span>
            </div>
            {/* Language switcher */}
            <Link
              href="/es/blog"
              className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
            >
              <span className="text-base">🇪🇸</span>
              Español
            </Link>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-zinc-900 dark:text-white">
            Blog
          </h1>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl">
            Practical guides on AI engineering, from production RAG systems to
            voice agents. Real lessons from real projects.
          </p>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="relative px-4 pb-16">
        <div className="max-w-4xl mx-auto">
          <BlogPostsList posts={posts} />
        </div>
      </section>
    </main>
  );
}
