"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Calendar, Clock, ArrowRight, Pin } from "lucide-react";
import type { Post } from "@/lib/blog";
import { postDate } from "@/lib/dates";

interface PostCardProps {
  post: Post;
  index: number;
  locale?: "en" | "es";
}

export default function PostCard({ post, index, locale = "en" }: PostCardProps) {
  const isEs = locale === "es";
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.05 * index }}
    >
      <Link href={post.url} className="group block">
        <div className={`relative p-6 rounded-2xl bg-white dark:bg-zinc-900/50 border transition-all duration-300 hover:shadow-xl ${
            post.frontmatter.pinned
              ? "border-accent-soft dark:border-accent/40 ring-1 ring-accent-soft/20"
              : "border-zinc-200 dark:border-zinc-800 hover:border-accent/50"
          }`}>
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="flex items-center gap-2">
              {post.frontmatter.pinned && (
                <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium bg-accent text-accent-fg rounded">
                  <Pin className="w-3 h-3" />
                  {isEs ? "Destacado" : "Pinned"}
                </span>
              )}
              {post.frontmatter.category && (
                <span className="inline-block px-2 py-1 text-xs font-medium bg-accent/10 dark:bg-accent/15 text-accent dark:text-accent-soft rounded">
                  {post.frontmatter.category}
                </span>
              )}
            </div>
          </div>

          <h2 className="text-xl font-bold text-zinc-900 dark:text-white group-hover:text-accent dark:group-hover:text-accent-soft transition-colors">
            {post.frontmatter.title}
          </h2>

          <p className="mt-2 text-zinc-600 dark:text-zinc-400 line-clamp-2">
            {post.frontmatter.description}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-zinc-600 dark:text-zinc-400">
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {isEs
                ? format(postDate(post.frontmatter.date), "d MMM yyyy", { locale: es })
                : format(postDate(post.frontmatter.date), "MMM d, yyyy")}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {post.readingTimeMinutes} {isEs ? "min de lectura" : "min read"}
            </span>
          </div>

          {post.frontmatter.tags && post.frontmatter.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {post.frontmatter.tags.slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2 py-1 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="mt-4 flex items-center gap-1 text-sm text-accent dark:text-accent-soft opacity-0 group-hover:opacity-100 transition-opacity">
            {isEs ? "Leer artículo" : "Read article"}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
