import { getPostBySlug, getPostSlugs, getPostTranslation, getAllPosts } from "@/lib/blog";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import { postDate } from "@/lib/dates";
import { es } from "date-fns/locale";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, Tag, Languages } from "lucide-react";
import PostContent from "@/components/blog/PostContent";
import TableOfContents from "@/components/blog/TableOfContents";
import FAQSection from "@/components/blog/FAQSection";
import AuthorCard from "@/components/blog/AuthorCard";
import ReadingProgressBar from "@/components/blog/ReadingProgressBar";
import NewsletterSignup from "@/components/blog/NewsletterSignup";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getPostSlugs("es").map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug, "es");
  if (!post) return {};

  const ogImage = post.frontmatter.image || `/es/blog/${slug}/opengraph-image`;
  const englishPost = getPostTranslation(slug, "es");

  return {
    title: post.frontmatter.title,
    description: post.frontmatter.description,
    authors: [{ name: post.frontmatter.author }],
    keywords: post.frontmatter.tags,
    openGraph: {
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      type: "article",
      publishedTime: post.frontmatter.date,
      modifiedTime: post.frontmatter.updated || post.frontmatter.date,
      authors: [post.frontmatter.author || "Osvaldo Restrepo"],
      tags: post.frontmatter.tags,
      images: [ogImage],
      url: `/es/blog/${slug}`,
      locale: "es_PA",
    },
    twitter: {
      card: "summary_large_image",
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      images: [ogImage],
    },
    alternates: {
      canonical: `/es/blog/${slug}`,
      languages: englishPost
        ? { en: englishPost.url, es: `/es/blog/${slug}`, "x-default": englishPost.url }
        : { es: `/es/blog/${slug}` },
    },
  };
}

export default async function SpanishBlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug, "es");
  if (!post) notFound();

  // Check if English version exists
  const englishPost = getPostTranslation(slug, "es");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.frontmatter.title,
    description: post.frontmatter.description,
    image:
      post.frontmatter.image ||
      `https://www.osvaldorestrepo.dev/es/blog/${slug}/opengraph-image`,
    datePublished: post.frontmatter.date,
    dateModified: post.frontmatter.updated || post.frontmatter.date,
    author: {
      "@type": "Person",
      name: post.frontmatter.author,
      url: "https://www.osvaldorestrepo.dev",
      "@id": "https://www.osvaldorestrepo.dev/#person",
    },
    publisher: {
      "@type": "Person",
      name: "Osvaldo Restrepo",
      url: "https://www.osvaldorestrepo.dev",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.osvaldorestrepo.dev/es/blog/${slug}`,
    },
    inLanguage: "es",
    keywords: post.frontmatter.tags?.join(", ") || "",
    wordCount: post.content.split(/\s+/).length,
    timeRequired: `PT${post.readingTimeMinutes}M`,
    ...(englishPost
      ? {
          translationOfWork: {
            "@type": "Article",
            url: `https://www.osvaldorestrepo.dev${englishPost.url}`,
            inLanguage: "en",
          },
        }
      : {}),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Inicio",
        item: "https://www.osvaldorestrepo.dev/es",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: "https://www.osvaldorestrepo.dev/es/blog",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.frontmatter.title,
        item: `https://www.osvaldorestrepo.dev/es/blog/${slug}`,
      },
    ],
  };

  const faqJsonLd =
    post.frontmatter.faqs && post.frontmatter.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.frontmatter.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      <ReadingProgressBar />
      <main className="relative min-h-screen">
        {/* Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
        </div>

        <article className="relative max-w-4xl mx-auto px-4 py-12">
          {/* Back link and language switcher */}
          <div className="flex items-center justify-between mb-8">
            <Link
              href="/es/blog"
              className="inline-flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400 hover:text-accent dark:hover:text-accent-soft transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Volver al Blog
            </Link>

            {englishPost && (
              <Link
                href={englishPost.url}
                className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
              >
                <Languages className="w-4 h-4" />
                Read in English
              </Link>
            )}
          </div>

          {/* Header */}
          <header className="mb-8">
            {post.frontmatter.category && (
              <span className="inline-block px-3 py-1 text-sm font-medium bg-accent/10 dark:bg-accent/15 text-accent dark:text-accent-soft rounded-full mb-4">
                {post.frontmatter.category}
              </span>
            )}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-900 dark:text-white leading-tight">
              {post.frontmatter.title}
            </h1>

            {/* TL;DR for AI/quick readers */}
            {post.frontmatter.tldr && (
              <div className="mt-6 p-4 rounded-xl bg-accent/8 dark:bg-accent/12 border border-accent/30 dark:border-accent/30">
                <p className="text-sm font-medium text-accent dark:text-accent-soft mb-1">
                  Resumen
                </p>
                <p className="text-zinc-700 dark:text-zinc-300">
                  {post.frontmatter.tldr}
                </p>
              </div>
            )}

            {/* Meta */}
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-zinc-600 dark:text-zinc-400">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {format(postDate(post.frontmatter.date), "d 'de' MMMM, yyyy", {
                  locale: es,
                })}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {post.readingTimeMinutes} min de lectura
              </span>
            </div>

            {/* Tags */}
            {post.frontmatter.tags && post.frontmatter.tags.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {post.frontmatter.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                  >
                    <Tag className="w-3 h-3" />
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </header>

          {/* Two-column layout for larger screens */}
          <div className="lg:grid lg:grid-cols-[1fr_220px] lg:gap-8">
            {/* Main content */}
            <div className="min-w-0 prose prose-slate dark:prose-invert prose-headings:scroll-mt-20 prose-a:text-accent dark:prose-a:text-accent-soft max-w-none">
              <PostContent source={post.content} locale="es" />
            </div>

            {/* Table of Contents - sticky sidebar */}
            <aside className="hidden lg:block">
              <div className="sticky top-24">
                <TableOfContents locale="es" />
              </div>
            </aside>
          </div>

          {/* FAQ Section */}
          {post.frontmatter.faqs && post.frontmatter.faqs.length > 0 && (
            <FAQSection faqs={post.frontmatter.faqs} locale="es" />
          )}

          {/* Related Posts */}
          {post.frontmatter.relatedPosts && post.frontmatter.relatedPosts.length > 0 && (() => {
            const allPosts = getAllPosts("es");
            const related = post.frontmatter.relatedPosts!
              .map((s) => allPosts.find((p) => p.slug === s))
              .filter(Boolean);
            if (related.length === 0) return null;
            return (
              <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-zinc-800">
                <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6">
                  Artículos Relacionados
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {related.map((rp) => (
                    <Link
                      key={rp!.slug}
                      href={`/es/blog/${rp!.slug}`}
                      className="group p-5 rounded-xl bg-white/50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 hover:border-accent/50 transition-all"
                    >
                      <h3 className="font-semibold text-zinc-900 dark:text-white group-hover:text-accent dark:group-hover:text-accent-soft transition-colors line-clamp-2">
                        {rp!.frontmatter.title}
                      </h3>
                      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2">
                        {rp!.frontmatter.description}
                      </p>
                      {rp!.frontmatter.tags && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {rp!.frontmatter.tags.slice(0, 3).map((tag) => (
                            <span key={tag} className="px-2 py-0.5 text-xs bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 rounded">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })()}

          {/* Newsletter Signup */}
          <NewsletterSignup locale="es" />

          {/* Author Card */}
          <AuthorCard locale="es" />
        </article>
      </main>
    </>
  );
}
