"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export type SortOption = "recent" | "oldest" | "title";

export interface CategoryCount {
  name: string;
  count: number;
}

/** How many categories show before the rest fold behind "more". */
const VISIBLE_CATEGORIES = 6;

interface CategoryFilterProps {
  /** Categories with their post counts, largest first. */
  categories: CategoryCount[];
  totalPosts: number;
  selectedCategory: string | null;
  onCategoryChange: (category: string | null) => void;
  locale?: "en" | "es";
}

const chipBase =
  "inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent";
const chipOn = "bg-accent text-accent-fg";
const chipOff =
  "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700";

export default function CategoryFilter({
  categories,
  totalPosts,
  selectedCategory,
  onCategoryChange,
  locale = "en",
}: CategoryFilterProps) {
  const [expanded, setExpanded] = useState(false);
  const isEs = locale === "es";

  const hiddenCount = Math.max(0, categories.length - VISIBLE_CATEGORIES);
  const visible = expanded
    ? categories
    : categories.filter(
        (c, i) => i < VISIBLE_CATEGORIES || c.name === selectedCategory
      );

  const chips: { key: string; label: string; count: number; value: string | null }[] = [
    { key: "__all", label: isEs ? "Todos" : "All", count: totalPosts, value: null },
    ...visible.map((c) => ({ key: c.name, label: c.name, count: c.count, value: c.name })),
  ];

  return (
    <div
      role="group"
      aria-label={isEs ? "Filtrar por categoría" : "Filter by category"}
      className="mb-8 flex flex-wrap items-center gap-2"
    >
      {chips.map((chip) => {
        const active = selectedCategory === chip.value;
        return (
          <motion.button
            key={chip.key}
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => onCategoryChange(chip.value)}
            aria-pressed={active}
            className={`${chipBase} ${active ? chipOn : chipOff}`}
          >
            {chip.label}
            <span className="text-xs tabular-nums opacity-60">{chip.count}</span>
          </motion.button>
        );
      })}

      {hiddenCount > 0 && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="inline-flex items-center gap-1 px-2 py-1.5 text-sm font-medium rounded-lg text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          {expanded
            ? isEs
              ? "Ver menos"
              : "Show less"
            : isEs
              ? `${hiddenCount} más`
              : `${hiddenCount} more`}
          <ChevronDown
            className={`w-4 h-4 transition-transform ${expanded ? "rotate-180" : ""}`}
          />
        </button>
      )}
    </div>
  );
}
