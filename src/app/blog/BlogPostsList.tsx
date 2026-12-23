"use client";

import { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUpDown, ChevronDown, ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import PostCard from "@/components/blog/PostCard";
import CategoryFilter, {
  type SortOption,
} from "@/components/blog/CategoryFilter";
import type { Post } from "@/lib/blog";

const POSTS_PER_PAGE = 10;

interface BlogPostsListProps {
  posts: Post[];
  locale?: "en" | "es";
}

export default function BlogPostsList({
  posts,
  locale = "en",
}: BlogPostsListProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>("recent");
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");

  // Categories with their post counts, largest first
  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    posts.forEach((post) => {
      const category = post.frontmatter.category;
      if (category) counts.set(category, (counts.get(category) ?? 0) + 1);
    });
    return Array.from(counts, ([name, count]) => ({ name, count })).sort(
      (a, b) => b.count - a.count || a.name.localeCompare(b.name, locale)
    );
  }, [posts, locale]);

  const sortOptions: { value: SortOption; label: string }[] =
    locale === "es"
      ? [
          { value: "recent", label: "Más reciente" },
          { value: "oldest", label: "Más antiguo" },
          { value: "title", label: "Título (A-Z)" },
        ]
      : [
          { value: "recent", label: "Most recent" },
          { value: "oldest", label: "Oldest first" },
          { value: "title", label: "Title (A-Z)" },
        ];

  // Filter and sort posts
  const filteredAndSortedPosts = useMemo(() => {
    let result = posts;

    // Filter by search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (post) =>
          post.frontmatter.title.toLowerCase().includes(q) ||
          post.frontmatter.description.toLowerCase().includes(q) ||
          post.frontmatter.tags?.some((tag) => tag.toLowerCase().includes(q)) ||
          post.frontmatter.category?.toLowerCase().includes(q)
      );
    }

    // Filter by category
    if (selectedCategory) {
      result = result.filter((post) => post.frontmatter.category === selectedCategory);
    }

    // Then sort (keeping pinned posts at top)
    result = [...result].sort((a, b) => {
      // Pinned posts always come first
      if (a.frontmatter.pinned && !b.frontmatter.pinned) return -1;
      if (!a.frontmatter.pinned && b.frontmatter.pinned) return 1;

      // Then sort by selected criteria
      switch (sortBy) {
        case "recent":
          return (
            new Date(b.frontmatter.date).getTime() -
            new Date(a.frontmatter.date).getTime()
          );
        case "oldest":
          return (
            new Date(a.frontmatter.date).getTime() -
            new Date(b.frontmatter.date).getTime()
          );
        case "title":
          return a.frontmatter.title.localeCompare(b.frontmatter.title);
        default:
          return 0;
      }
    });

    return result;
  }, [posts, selectedCategory, sortBy, searchQuery]);

  // Calculate pagination
  const totalPages = Math.ceil(filteredAndSortedPosts.length / POSTS_PER_PAGE);
  const paginatedPosts = useMemo(() => {
    const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
    return filteredAndSortedPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);
  }, [filteredAndSortedPosts, currentPage]);

  // Reset to page 1 when filters, sorting, or search change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, sortBy, searchQuery]);

  if (posts.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-16"
      >
        <p className="text-zinc-600 dark:text-zinc-400">
          {locale === "es"
            ? "Aún no hay publicaciones. ¡Vuelve pronto!"
            : "No posts yet. Check back soon!"}
        </p>
      </motion.div>
    );
  }

  return (
    <div>
      {/* Search and sort */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 dark:text-zinc-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={locale === "es" ? "Buscar artículos..." : "Search articles..."}
            aria-label={locale === "es" ? "Buscar artículos" : "Search articles"}
            className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all text-sm [&::-webkit-search-cancel-button]:appearance-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label={locale === "es" ? "Borrar búsqueda" : "Clear search"}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded-md text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="relative sm:w-48">
          <ArrowUpDown className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 dark:text-zinc-400" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label={locale === "es" ? "Ordenar por" : "Sort by"}
            className="w-full appearance-none pl-10 pr-9 py-2.5 rounded-xl bg-white dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all text-sm cursor-pointer dark:[color-scheme:dark]"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 dark:text-zinc-400" />
        </div>
      </div>

      {categories.length > 0 && (
        <CategoryFilter
          categories={categories}
          totalPosts={posts.length}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          locale={locale}
        />
      )}

      {filteredAndSortedPosts.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <p className="text-zinc-600 dark:text-zinc-400">
            {searchQuery
              ? locale === "es"
                ? `No se encontraron artículos para "${searchQuery}".`
                : `No articles found for "${searchQuery}".`
              : locale === "es"
                ? "No hay publicaciones en esta categoría."
                : "No posts in this category."}
          </p>
        </motion.div>
      ) : (
        <>
          <div className="space-y-6">
            {paginatedPosts.map((post, i) => (
              <PostCard key={post.slug} post={post} index={i} locale={locale} />
            ))}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center justify-center gap-2 mt-12"
            >
              {/* Previous Button */}
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg
                  bg-zinc-100 dark:bg-zinc-800
                  text-zinc-700 dark:text-zinc-300
                  hover:bg-zinc-200 dark:hover:bg-zinc-700
                  disabled:opacity-50 disabled:cursor-not-allowed
                  transition-colors"
                aria-label={locale === "es" ? "Página anterior" : "Previous page"}
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden sm:inline">
                  {locale === "es" ? "Anterior" : "Previous"}
                </span>
              </button>

              {/* Page Numbers */}
              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                  // Show first page, last page, current page, and pages adjacent to current
                  const showPage =
                    page === 1 ||
                    page === totalPages ||
                    Math.abs(page - currentPage) <= 1;

                  // Show ellipsis
                  const showEllipsisBefore =
                    page === currentPage - 2 && currentPage > 3;
                  const showEllipsisAfter =
                    page === currentPage + 2 && currentPage < totalPages - 2;

                  if (showEllipsisBefore || showEllipsisAfter) {
                    return (
                      <span
                        key={`ellipsis-${page}`}
                        className="px-2 text-zinc-600 dark:text-zinc-400"
                      >
                        ...
                      </span>
                    );
                  }

                  if (!showPage) return null;

                  return (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`w-10 h-10 text-sm font-medium rounded-lg transition-colors
                        ${
                          currentPage === page
                            ? "bg-accent text-accent-fg"
                            : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                        }`}
                      aria-label={
                        locale === "es" ? `Página ${page}` : `Page ${page}`
                      }
                      aria-current={currentPage === page ? "page" : undefined}
                    >
                      {page}
                    </button>
                  );
                })}
              </div>

              {/* Next Button */}
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg
                  bg-zinc-100 dark:bg-zinc-800
                  text-zinc-700 dark:text-zinc-300
                  hover:bg-zinc-200 dark:hover:bg-zinc-700
                  disabled:opacity-50 disabled:cursor-not-allowed
                  transition-colors"
                aria-label={locale === "es" ? "Página siguiente" : "Next page"}
              >
                <span className="hidden sm:inline">
                  {locale === "es" ? "Siguiente" : "Next"}
                </span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </motion.div>
          )}

          {/* Post Count Info */}
          {totalPages > 1 && (
            <p className="text-center text-sm text-zinc-600 dark:text-zinc-400 mt-4">
              {locale === "es"
                ? `Mostrando ${(currentPage - 1) * POSTS_PER_PAGE + 1}-${Math.min(
                    currentPage * POSTS_PER_PAGE,
                    filteredAndSortedPosts.length
                  )} de ${filteredAndSortedPosts.length} artículos`
                : `Showing ${(currentPage - 1) * POSTS_PER_PAGE + 1}-${Math.min(
                    currentPage * POSTS_PER_PAGE,
                    filteredAndSortedPosts.length
                  )} of ${filteredAndSortedPosts.length} articles`}
            </p>
          )}
        </>
      )}
    </div>
  );
}
