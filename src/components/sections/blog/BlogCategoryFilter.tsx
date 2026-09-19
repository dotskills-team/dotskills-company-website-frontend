"use client";

import { motion } from "framer-motion";

interface BlogCategoryFilterProps {
  categories: string[];
  active: string;
  onChange: (category: string) => void;
}

export default function BlogCategoryFilter({
  categories,
  active,
  onChange,
}: BlogCategoryFilterProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter articles by category"
      className="flex flex-wrap gap-2"
    >
      {categories.map((category) => {
        const isActive = category === active;
        return (
          <button
            key={category}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(category)}
            className="relative rounded-full px-4 py-2 text-sm font-semibold transition-colors"
          >
            {isActive && (
              <motion.span
                layoutId="active-blog-category"
                className="absolute inset-0 rounded-full bg-primary"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <span
              className={`relative z-10 ${
                isActive
                  ? "text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {category}
            </span>
          </button>
        );
      })}
    </div>
  );
}
